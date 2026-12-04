"""Atomic publication tests for the planning-only toolbox registry builder."""
import importlib.util
import json
import os
import stat
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[1]
BUILDER = ROOT / "scripts" / "build_toolbox_registry.py"


def load_builder():
    original_argv = sys.argv
    try:
        sys.argv = [str(BUILDER)]
        spec = importlib.util.spec_from_file_location("toolbox_registry_builder_test", BUILDER)
        module = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(module)
        return module
    finally:
        sys.argv = original_argv


BUILDER_MODULE = load_builder()


class AtomicToolboxRegistryWriteTests(unittest.TestCase):
    def test_write_preserves_mode_and_identical_content_is_a_noop(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            target = root / "registry.json"
            target.write_text("old\n", encoding="utf-8")
            target.chmod(0o640)

            self.assertTrue(BUILDER_MODULE.write_atomic(target, "new\n"))
            self.assertEqual(target.read_text(encoding="utf-8"), "new\n")
            self.assertEqual(stat.S_IMODE(target.stat().st_mode), 0o640)
            timestamp = target.stat().st_mtime_ns

            self.assertFalse(BUILDER_MODULE.write_atomic(target, "new\n"))
            self.assertEqual(target.stat().st_mtime_ns, timestamp)
            self.assertEqual(list(root.glob(".registry.json-*.tmp")), [])

    def test_replace_failure_keeps_original_and_cleans_staged_file(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            target = root / "registry.json"
            target.write_text("original\n", encoding="utf-8")

            with patch.object(BUILDER_MODULE.os, "replace",
                              side_effect=OSError("injected replace failure")):
                with self.assertRaisesRegex(OSError, "injected replace failure"):
                    BUILDER_MODULE.write_atomic(target, "replacement\n")

            self.assertEqual(target.read_text(encoding="utf-8"), "original\n")
            self.assertEqual(list(root.glob(".registry.json-*.tmp")), [])

    def test_concurrent_registry_edit_is_not_overwritten(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            target = root / "registry.json"
            target.write_text("original\n", encoding="utf-8")
            real_fsync = os.fsync

            def edit_after_staging(file_descriptor):
                real_fsync(file_descriptor)
                target.write_text("external edit\n", encoding="utf-8")

            with patch.object(BUILDER_MODULE.os, "fsync", side_effect=edit_after_staging):
                with self.assertRaisesRegex(RuntimeError, "changed during write"):
                    BUILDER_MODULE.write_atomic(target, "replacement\n")

            self.assertEqual(target.read_text(encoding="utf-8"), "external edit\n")
            self.assertEqual(list(root.glob(".registry.json-*.tmp")), [])

    def test_symlinked_registry_target_is_refused(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            external = root / "external.json"
            external.write_text("keep\n", encoding="utf-8")
            target = root / "registry.json"
            target.symlink_to(external)

            with self.assertRaisesRegex(ValueError, "symlinked toolbox registry"):
                BUILDER_MODULE.write_atomic(target, "replacement\n")

            self.assertTrue(target.is_symlink())
            self.assertEqual(external.read_text(encoding="utf-8"), "keep\n")

    def test_symlinked_ancestor_is_refused_when_immediate_parent_is_not(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            external = root / "external"
            nested = external / "nested"
            nested.mkdir(parents=True)
            alias = root / "alias"
            alias.symlink_to(external, target_is_directory=True)
            target = alias / "nested" / "registry.json"

            # The final parent itself is a directory; only an ancestor is a symlink.
            self.assertFalse(target.parent.is_symlink())
            with self.assertRaisesRegex(ValueError, "symlinked toolbox registry"):
                BUILDER_MODULE.write_atomic(target, "replacement\\n")

            self.assertFalse((nested / "registry.json").exists())
            self.assertEqual(list(nested.glob(".registry.json-*.tmp")), [])

    def test_check_refuses_symlinked_registry_target_and_ancestor(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            registry = {"schemaVersion": 1, "status": "catalog-import-planning-only"}
            encoded = json.dumps(registry, indent=2, ensure_ascii=False) + "\n"

            direct_external = root / "direct-external.json"
            direct_external.write_text(encoded, encoding="utf-8")
            direct_link = root / "direct-registry.json"
            direct_link.symlink_to(direct_external)

            nested = root / "external" / "nested"
            nested.mkdir(parents=True)
            ancestor_external = nested / "registry.json"
            ancestor_external.write_text(encoded, encoding="utf-8")
            alias = root / "alias"
            alias.symlink_to(nested.parent, target_is_directory=True)
            ancestor_link = alias / "nested" / "registry.json"

            for target in (direct_link, ancestor_link):
                with self.subTest(target=target):
                    with (
                        patch.object(BUILDER_MODULE, "OUTPUT", target),
                        patch.object(BUILDER_MODULE, "build", return_value=registry),
                        patch.object(sys, "argv", [str(BUILDER), "--check"]),
                        patch.object(
                            BUILDER_MODULE.argparse.ArgumentParser, "error",
                            autospec=True, side_effect=SystemExit(2),
                        ) as parser_error,
                    ):
                        with self.assertRaises(SystemExit) as caught:
                            BUILDER_MODULE.main()

                    self.assertEqual(caught.exception.code, 2)
                    self.assertIn(
                        "Refusing to read symlinked toolbox registry path",
                        parser_error.call_args.args[1],
                    )
                    self.assertEqual(direct_external.read_text(encoding="utf-8"), encoded)
                    self.assertEqual(ancestor_external.read_text(encoding="utf-8"), encoded)

    @unittest.skipUnless(hasattr(os, "mkfifo"), "FIFO creation is unavailable")
    def test_write_atomic_rejects_fifo_target_without_blocking(self):
        with tempfile.TemporaryDirectory() as folder:
            target = Path(folder) / "registry.json"
            os.mkfifo(target)

            with self.assertRaisesRegex(
                ValueError, "Refusing to read non-regular toolbox registry path"
            ):
                BUILDER_MODULE.write_atomic(target, "replacement\\n")

            self.assertTrue(stat.S_ISFIFO(target.lstat().st_mode))
            self.assertEqual(list(target.parent.glob(".registry.json-*.tmp")), [])

    @unittest.skipUnless(hasattr(os, "mkfifo"), "FIFO creation is unavailable")
    def test_check_rejects_fifo_registry_without_blocking(self):
        with tempfile.TemporaryDirectory() as folder:
            target = Path(folder) / "registry.json"
            os.mkfifo(target)
            registry = {"schemaVersion": 1, "status": "catalog-import-planning-only"}

            with (
                patch.object(BUILDER_MODULE, "OUTPUT", target),
                patch.object(BUILDER_MODULE, "build", return_value=registry),
                patch.object(sys, "argv", [str(BUILDER), "--check"]),
                patch.object(
                    BUILDER_MODULE.argparse.ArgumentParser, "error",
                    autospec=True, side_effect=SystemExit(2),
                ) as parser_error,
            ):
                with self.assertRaises(SystemExit) as caught:
                    BUILDER_MODULE.main()

            self.assertEqual(caught.exception.code, 2)
            self.assertIn("non-regular toolbox registry path", parser_error.call_args.args[1])
            self.assertTrue(stat.S_ISFIFO(target.lstat().st_mode))

    @unittest.skipUnless(hasattr(os, "symlink"), "symlink creation is unavailable")
    def test_read_rejects_file_symlink_swap_when_nofollow_is_unavailable(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            target = root / "catalog.md"
            external = root / "outside.md"
            target.write_text("inside\\n", encoding="utf-8")
            external.write_text("external\\n", encoding="utf-8")
            real_open = BUILDER_MODULE.os.open

            def swap_before_open(candidate, flags, *args, **kwargs):
                if Path(candidate) == target:
                    target.unlink()
                    target.symlink_to(external)
                return real_open(candidate, flags, *args, **kwargs)

            with patch.object(BUILDER_MODULE.os, "O_NOFOLLOW", 0, create=True):
                with patch.object(BUILDER_MODULE.os, "open", side_effect=swap_before_open):
                    with self.assertRaisesRegex(
                        ValueError, "Refusing to read symlinked toolbox catalog path"
                    ):
                        BUILDER_MODULE.read_regular_text(target, purpose="toolbox catalog")

            self.assertTrue(target.is_symlink())
            self.assertEqual(external.read_text(encoding="utf-8"), "external\\n")

    @unittest.skipUnless(hasattr(os, "symlink"), "symlink creation is unavailable")
    def test_read_rejects_ancestor_symlink_swap_when_nofollow_is_unavailable(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            alias = root / "alias"
            alias.mkdir()
            target = alias / "catalog.md"
            target.write_text("inside\\n", encoding="utf-8")
            external_dir = root / "outside"
            external_dir.mkdir()
            external = external_dir / "catalog.md"
            external.write_text("external\\n", encoding="utf-8")
            real_open = BUILDER_MODULE.os.open

            def swap_before_open(candidate, flags, *args, **kwargs):
                if Path(candidate) == target:
                    target.unlink()
                    alias.rmdir()
                    alias.symlink_to(external_dir, target_is_directory=True)
                return real_open(candidate, flags, *args, **kwargs)

            with patch.object(BUILDER_MODULE.os, "O_NOFOLLOW", 0, create=True):
                with patch.object(BUILDER_MODULE.os, "open", side_effect=swap_before_open):
                    with self.assertRaisesRegex(
                        ValueError, "Refusing to read symlinked toolbox catalog path"
                    ):
                        BUILDER_MODULE.read_regular_text(target, purpose="toolbox catalog")

            self.assertTrue(alias.is_symlink())
            self.assertEqual(external.read_text(encoding="utf-8"), "external\\n")

    def test_generator_uses_atomic_writer_instead_of_direct_write(self):
        source = BUILDER.read_text(encoding="utf-8")
        self.assertIn("write_atomic(OUTPUT, encoded)", source)
        self.assertNotIn("OUTPUT.write_text(encoded", source)


if __name__ == "__main__":
    unittest.main()
