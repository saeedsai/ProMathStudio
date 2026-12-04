"""Regression tests for deterministic, planning-only toolbox catalog registry."""
import importlib.util
import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "build_toolbox_registry.py"
SPEC = importlib.util.spec_from_file_location("build_toolbox_registry", SCRIPT)
registry = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(registry)


class ToolboxRegistryTests(unittest.TestCase):
    def test_stable_catalog_scoped_ids(self):
        a = registry.feature_id("control", "Step response")
        self.assertEqual(a, registry.feature_id("control", "Step response"))
        self.assertNotEqual(a, registry.feature_id("signals", "Step response"))
        self.assertTrue(a.startswith("catalog:control:step-response-"))

    def test_normalized_titles(self):
        self.assertEqual(registry.normalized_title(" **Root-Locus** "), "root locus")
        self.assertEqual(registry.normalized_title("FFT / Spectrum"), "fft spectrum")

    def test_table_parser_ignores_headers_and_counts(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            (folder / "catalog.md").write_text(
                "# Sample\n## Group A\n| Feature | Description |\n"
                "|---|---|\n| FFT | Frequency transform |\n"
                "| FFT | Frequency transform |\n| Total | 10 |\n"
                "## Group B\n| Feature | Description |\n"
                "| Matrix solver | Linear systems |\n", encoding="utf-8"
            )
            with patch.object(registry, "DOCS", folder):
                result = registry.parse_catalog("sample", "catalog.md")
        self.assertEqual([item["title"] for item in result], ["FFT", "Matrix solver"])
        self.assertEqual(result[0]["section"], "Group A")
        self.assertEqual(result[1]["section"], "Group B")
        self.assertTrue(all(item["status"] == "planned-unverified" for item in result))

    def test_escaped_markdown_pipe_preserves_description(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            (folder / "catalog.md").write_text(
                "| Feature | Description |\n|---|---|\n"
                "| Filter | Accept A \\| B without splitting the cell |\n",
                encoding="utf-8",
            )
            with patch.object(registry, "DOCS", folder):
                entries = registry.parse_catalog("sample", "catalog.md")
        self.assertEqual(len(entries), 1)
        self.assertEqual(entries[0]["title"], "Filter")
        self.assertEqual(entries[0]["description"], "Accept A | B without splitting the cell")

    def test_alignment_delimiters_are_not_catalog_features(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            (folder / "catalog.md").write_text(
                "| Feature | Description |\n"
                "| :--- | ---: |\n"
                "| :-----: | :------: |\n"
                "| FFT | Transform samples |\n",
                encoding="utf-8",
            )
            with patch.object(registry, "DOCS", folder):
                entries = registry.parse_catalog("sample", "catalog.md")
        self.assertEqual([item["title"] for item in entries], ["FFT"])

    def test_textual_summary_rows_are_not_features(self):
        with tempfile.TemporaryDirectory() as temp:
            folder = Path(temp)
            (folder / "catalog.md").write_text(
                "| Feature | Description |\n"
                "|---|---|\n"
                "| Total | See summary below |\n"
                "| Grand total | Eleven planned areas |\n"
                "| Count | Various disciplines |\n"
                "| FFT | Frequency spectrum analysis |\n",
                encoding="utf-8",
            )
            with patch.object(registry, "DOCS", folder):
                entries = registry.parse_catalog("sample", "catalog.md")
        self.assertEqual([item["title"] for item in entries], ["FFT"])

    def test_alias_review_only_cross_catalog_and_is_deterministic(self):
        entries = [
            {"id": "a1", "catalog": "control", "title": "FFT"},
            {"id": "a2", "catalog": "control", "title": "FFT"},
            {"id": "b1", "catalog": "signals", "title": "FFT"},
            {"id": "c1", "catalog": "signals", "title": "Filter"},
            {"id": "c2", "catalog": "signals", "title": "Filter"},
        ]
        sample = {
            "entries": entries,
            "aliasCandidates": [
                {"normalizedTitle": "fft", "ids": ["a1", "a2", "b1"]},
                {"normalizedTitle": "filter", "ids": ["c1", "c2"]},
            ],
        }
        rows = registry.alias_review_rows(sample)
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["catalogs"], ["control", "signals"])
        self.assertEqual(rows[0]["reviewStatus"], "manual-review-required")
        report = registry.alias_review_markdown(sample)
        self.assertEqual(report, registry.alias_review_markdown(sample))
        self.assertIn("Cross-catalog review groups: 1", report)
        self.assertIn("No solver IDs or runtime aliases are created", report)
        self.assertNotIn("## filter", report)

    def test_alias_review_json_cli_matches_registry_and_is_stable(self):
        command = [sys.executable, str(SCRIPT), "--alias-review-json"]
        first = subprocess.run(command, capture_output=True, text=True, check=True)
        second = subprocess.run(command, capture_output=True, text=True, check=True)
        self.assertEqual(first.stdout, second.stdout)
        payload = json.loads(first.stdout)
        self.assertEqual(payload["status"], "manual-review-required")
        self.assertEqual(payload["groups"], registry.alias_review_rows(registry.build()))
        self.assertTrue(all(group["reviewStatus"] == "manual-review-required"
                            for group in payload["groups"]))

    def test_alias_review_formats_are_mutually_exclusive(self):
        result = subprocess.run(
            [sys.executable, str(SCRIPT), "--alias-review", "--alias-review-json"],
            capture_output=True, text=True,
        )
        self.assertNotEqual(result.returncode, 0)
        self.assertIn("Choose only one alias review output format", result.stderr)

    def test_catalog_file_symlink_is_rejected_before_parsing_external_content(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            docs = root / "docs"
            docs.mkdir()
            external = root / "external.md"
            payload = "| Feature | Description |\\n|---|---|\\n| External | outside content |\\n"
            external.write_text(payload, encoding="utf-8")
            (docs / "catalog.md").symlink_to(external)

            with patch.object(registry, "DOCS", docs):
                with self.assertRaisesRegex(
                    ValueError, "Refusing to read symlinked toolbox catalog path: catalog.md"
                ):
                    registry.parse_catalog("sample", "catalog.md")

            self.assertEqual(external.read_text(encoding="utf-8"), payload)

    def test_catalog_directory_symlink_is_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            real_docs = root / "real-docs"
            real_docs.mkdir()
            external = real_docs / "catalog.md"
            payload = "| Feature | Description |\\n|---|---|\\n| External | outside content |\\n"
            external.write_text(payload, encoding="utf-8")
            docs_alias = root / "docs"
            docs_alias.symlink_to(real_docs, target_is_directory=True)

            with patch.object(registry, "DOCS", docs_alias):
                with self.assertRaisesRegex(
                    ValueError, "Refusing to read symlinked toolbox catalog path: catalog.md"
                ):
                    registry.parse_catalog("sample", "catalog.md")

            self.assertEqual(external.read_text(encoding="utf-8"), payload)

    def test_catalog_path_traversal_and_absolute_paths_are_rejected(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            docs = root / "docs"
            docs.mkdir()
            external = root / "outside.md"
            payload = "| Feature | Description |\\n|---|---|\\n| External | outside docs |\\n"
            external.write_text(payload, encoding="utf-8")

            with patch.object(registry, "DOCS", docs):
                for filename in ("../outside.md", str(external)):
                    with self.subTest(filename=filename):
                        with self.assertRaisesRegex(
                            ValueError, "Refusing to read toolbox catalog outside docs root"
                        ):
                            registry.parse_catalog("sample", filename)

            self.assertEqual(external.read_text(encoding="utf-8"), payload)

    @unittest.skipUnless(hasattr(os, "mkfifo"), "FIFO creation is unavailable")
    def test_catalog_fifo_is_rejected_without_blocking(self):
        with tempfile.TemporaryDirectory() as temp:
            docs = Path(temp) / "docs"
            docs.mkdir()
            os.mkfifo(docs / "catalog.md")

            with patch.object(registry, "DOCS", docs):
                with self.assertRaisesRegex(
                    ValueError, "Refusing to read non-regular toolbox catalog path"
                ):
                    registry.parse_catalog("sample", "catalog.md")

    def test_catalogs_are_present_and_registry_deterministic(self):
        for filename in registry.CATALOGS.values():
            self.assertTrue((registry.DOCS / filename).is_file(), filename)
        first = registry.build()
        second = registry.build()
        self.assertEqual(first, second)
        self.assertEqual(first["catalogCount"], len(registry.CATALOGS))
        self.assertEqual(first["entryCount"], len(first["entries"]))
        self.assertEqual(first["candidateAliasGroupCount"], len(first["aliasCandidates"]))
        ids = [item["id"] for item in first["entries"]]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertTrue(all(item["status"] == "planned-unverified" for item in first["entries"]))
        for candidate in first["aliasCandidates"]:
            self.assertGreater(len(candidate["ids"]), 1)
            self.assertEqual(candidate["ids"], sorted(candidate["ids"]))


if __name__ == "__main__":
    unittest.main()
