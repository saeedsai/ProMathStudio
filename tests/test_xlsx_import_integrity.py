"""Guard XLSX ZIP local-header metadata validation and standalone parity."""
from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
SOURCE = (ROOT / "src/xlsx-import.js").read_text(encoding="utf-8")
HTML = (ROOT / "index.html").read_text(encoding="utf-8")
SMOKE = (ROOT / "tests/smoke_xlsx_import.py").read_text(encoding="utf-8")
WORKFLOW = (ROOT / ".github/workflows/quality.yml").read_text(encoding="utf-8")


class XlsxImportIntegrityTests(unittest.TestCase):
    def test_local_headers_and_data_descriptors_match_central_directory(self):
        self.assertIn(
            "const localCrc=u32(view,local+14),localCompressed=u32(view,local+18),localPlain=u32(view,local+22);",
            SOURCE,
        )
        self.assertIn("(localCrc!==0&&localCrc!==crc)", SOURCE)
        self.assertIn("ZIP data descriptor mismatch.", SOURCE)
        self.assertIn("ranges.push([local,rangeEnd]);", SOURCE)
        for mutation in (
            "local_crc[local + 14] ^= 1",
            "local_compressed_size[local + 18] ^= 1",
            "local_uncompressed_size[local + 22] ^= 1",
            "bad_descriptor_crc[descriptor + 4] ^= 1",
            "bad_descriptor_compressed[descriptor + 8] ^= 1",
            "bad_descriptor_plain[descriptor + 12] ^= 1",
            "bad_stream_local_crc[stream_local + 14] = 1",
        ):
            self.assertIn(mutation, SMOKE)
        self.assertIn("repack_streaming(data)", SMOKE)
        self.assertIn("python tests/smoke_xlsx_import.py", WORKFLOW)

    def test_central_directory_entries_must_be_on_disk_zero(self):
        self.assertIn("disk=u16(view,p+34)", SOURCE)
        self.assertIn("if(disk!==0)fail('Multi-disk ZIP entries are unsupported.')", SOURCE)
        self.assertIn("multi_disk_entry[central_entry + 34:central_entry + 36]", SMOKE)
        self.assertIn("multi_disk_entry.find(b'PK\\\\x01\\\\x02')", SMOKE)
        self.assertIn("bytes(multi_disk_entry)", SMOKE)

    def test_formula_references_are_bounded_to_supported_data_columns(self):
        self.assertIn("const absoluteColumn=col.charCodeAt(0)===36;", SOURCE)
        self.assertIn("(absoluteColumn?col.slice(1):col).toUpperCase()", SOURCE)
        self.assertIn("String.fromCharCode(36)", SOURCE)
        self.assertIn("colIndex(column)", SOURCE)
        self.assertIn("fromExcel('AF2')", SMOKE)
        self.assertIn("for reference in ('AG2', 'XFD2'):", SMOKE)
        token_smoke = (ROOT / "tests/smoke_xlsx_formula_tokens.py").read_text(encoding="utf-8")
        self.assertIn("'a2': 'A1'", token_smoke)
        self.assertIn("'$b$3': '$B$2'", token_smoke)
        self.assertIn("for reference in ('$ag2', '$XFD2'):", token_smoke)
        self.assertIn("MathStudio.xlsxImport.fromExcel(reference)", token_smoke)
        self.assertIn("out_of_grid_ref", SMOKE)

    def test_source_has_one_terminal_module_closure(self):
        self.assertTrue(SOURCE.rstrip().endswith("})();"))
        self.assertEqual(SOURCE.count("\n})();"), 1)

    def test_standalone_import_module_matches_source(self):
        marker = '<script id="promath-xlsx-import">\n'
        start = HTML.index(marker) + len(marker)
        end = HTML.index("</script>", start)
        self.assertEqual(HTML[start:end].rstrip("\n"), SOURCE.rstrip("\n"))


if __name__ == "__main__":
    unittest.main()
