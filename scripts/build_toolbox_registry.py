#!/usr/bin/env python3
"""Build a deterministic *planning-only* cross-toolbox feature registry.

Run: python scripts/build_toolbox_registry.py
Check: python scripts/build_toolbox_registry.py --check

Never equate title matches with mathematical equivalence; alias candidates are
for manual review. The audit and catalog status must remain separate.
"""
import argparse
import hashlib
import json
import os
import re
import stat
import tempfile
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
OUTPUT = DOCS / "toolbox-feature-registry.json"
CATALOGS = {
    "physics-mechanical-electrical-electronics-fluids-aerospace": "ENGINEERING_TOOLBOX_FEATURE_CATALOG.md",
    "control": "toolboxes/CONTROL_THEORY_TOOLBOX_FEATURE_LIST.md",
    "gnss": "toolboxes/GNSS_POSITIONING_OBSERVATION_TOOLBOX_FEATURE_LIST.md",
    "signals": "toolboxes/SIGNAL_ENGINEERING_TOOLBOX_FEATURE_LIST.md",
    "cryptography": "toolboxes/CRYPTOGRAPHY_SECURITY_TOOLBOX_FEATURE_LIST.md",
    "electromagnetics": "toolboxes/ELECTROMAGNETICS_TOOLBOX_FEATURE_LIST.md",
    "statistics": "toolboxes/STATISTICS_ENGINEERING_TOOLBOX_FEATURE_LIST.md",
    "data-science": "toolboxes/DATA_SCIENCE_TOOLBOX_FEATURE_LIST.md",
    "materials": "toolboxes/MATERIALS_METALLURGY_ALLOYS_TOOLBOX_FEATURE_LIST.md",
    "structures": "toolboxes/STRUCTURAL_ENGINEERING_TOOLBOX_FEATURE_LIST.md",
    "ai": "toolboxes/AI_MACHINE_LEARNING_TOOLBOX_FEATURE_LIST.md",
}

def has_symlink_component(path: Path) -> bool:
    """Return whether a path or any existing ancestor is a symbolic link."""
    candidate = Path(os.path.abspath(path))
    current = Path(candidate.anchor)
    for part in candidate.parts[1:]:
        current = current / part
        try:
            if stat.S_ISLNK(current.lstat().st_mode):
                return True
        except FileNotFoundError:
            continue
    return False


def read_regular_text(path: Path, *, purpose: str, newline=None):
    """Read regular files without blocking on FIFOs or racing symlink components."""
    flags = (
        os.O_RDONLY
        | getattr(os, "O_NONBLOCK", 0)
        | getattr(os, "O_NOFOLLOW", 0)
        | getattr(os, "O_CLOEXEC", 0)
    )
    fd = os.open(path, flags)
    try:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode):
            raise ValueError(f"Refusing to read non-regular {purpose} path")
        # O_NOFOLLOW is unavailable on some platforms. Re-check every path
        # component after open, then prove the final path still names this FD.
        if has_symlink_component(path):
            raise ValueError(f"Refusing to read symlinked {purpose} path")
        try:
            path_info = os.lstat(path)
        except FileNotFoundError as exc:
            raise ValueError(
                f"Refusing to read {purpose} path changed while opening"
            ) from exc
        if (
            not stat.S_ISREG(path_info.st_mode)
            or (path_info.st_dev, path_info.st_ino) != (info.st_dev, info.st_ino)
        ):
            raise ValueError(f"Refusing to read {purpose} path changed while opening")
        stream = os.fdopen(fd, "r", encoding="utf-8", newline=newline)
        fd = None
        with stream:
            return stream.read(), stat.S_IMODE(info.st_mode)
    finally:
        if fd is not None:
            os.close(fd)


def write_atomic(path: Path, content: str) -> bool:
    """Atomically publish generated text without clobbering concurrent edits."""
    if has_symlink_component(path):
        raise ValueError("Refusing to write symlinked toolbox registry path")
    try:
        original, mode = read_regular_text(
            path, purpose="toolbox registry", newline=""
        )
    except FileNotFoundError:
        original = None
        mode = 0o644
    if original == content:
        return False
    staged = None
    try:
        with tempfile.NamedTemporaryFile(
            mode="w", encoding="utf-8", newline="\n",
            prefix=f".{path.name}-", suffix=".tmp",
            dir=path.parent, delete=False,
        ) as output:
            staged = Path(output.name)
            output.write(content)
            output.flush()
            os.fsync(output.fileno())
        staged.chmod(mode)
        if has_symlink_component(path):
            raise RuntimeError("Toolbox registry path changed during write; retry")
        try:
            current, _ = read_regular_text(
                path, purpose="toolbox registry", newline=""
            )
        except FileNotFoundError:
            current = None
        if current != original:
            raise RuntimeError("Toolbox registry changed during write; retry")
        os.replace(staged, path)
        return True
    finally:
        if staged is not None:
            staged.unlink(missing_ok=True)



def normalized_title(value):
    value = re.sub(r"[*`]", "", value).strip().lower()
    return re.sub(r"[^a-z0-9]+", " ", value).strip()


def feature_id(catalog, title):
    slug = re.sub(r"[^a-z0-9]+", "-", normalized_title(title)).strip("-")[:55]
    digest = hashlib.sha256((catalog + "\0" + title).encode("utf-8")).hexdigest()[:10]
    return "catalog:" + catalog + ":" + slug + "-" + digest


def parse_catalog(key, filename):
    path = DOCS / filename
    if has_symlink_component(path):
        raise ValueError(f"Refusing to read symlinked toolbox catalog path: {filename}")
    docs_root = DOCS.resolve(strict=True)
    resolved_path = path.resolve(strict=False)
    try:
        resolved_path.relative_to(docs_root)
    except ValueError as exc:
        raise ValueError(
            f"Refusing to read toolbox catalog outside docs root: {filename}"
        ) from exc
    catalog_text, _ = read_regular_text(
        resolved_path, purpose="toolbox catalog"
    )
    lines = catalog_text.splitlines()
    section = ""
    results = []
    seen = set()
    for line in lines:
        if line.startswith("## "):
            section = line[3:].strip()
        if not line.startswith("|") or line.startswith("|---"):
            continue
        cells = [re.sub(r"\\([|\\])", r"\1", cell.strip()) for cell in re.split(r"(?<!\\)\|", line.strip().strip("|"))]
        if len(cells) < 2:
            continue
        # Ignore Markdown alignment rows, including :--- and ---: variants.
        if all(re.fullmatch(r":?-{3,}:?", cell) for cell in cells):
            continue
        title, description = cells[:2]
        if normalized_title(title) in {"feature", "tool", "capability", "name", "category", "area", "discipline", "toolbox"}:
            continue
        if not title or not description or all(c in ":- " for c in title):
            continue
        # Reject summary/navigation tables and count/priority metadata.
        if re.fullmatch(r"[\d,]+", description) or description.startswith("[") and "](" in description:
            continue
        # Summary rows are metadata, not implementable engineering tools.
        if normalized_title(title) in {"total", "subtotal", "grand total", "count", "total features", "number of features"}:
            continue
        fid = feature_id(key, title)
        if fid in seen:
            continue
        seen.add(fid)
        results.append({
            "id": fid, "catalog": key, "title": title,
            "description": description, "section": section,
            "source": "docs/" + filename, "status": "planned-unverified",
        })
    return results


def build():
    entries = []
    for key, filename in CATALOGS.items():
        entries.extend(parse_catalog(key, filename))
    by_name = defaultdict(list)
    for item in entries:
        by_name[normalized_title(item["title"])].append(item["id"])
    alias_candidates = [
        {"normalizedTitle": name, "ids": sorted(ids)}
        for name, ids in sorted(by_name.items())
        if name and len(ids) > 1
    ]
    return {
        "schemaVersion": 1,
        "status": "catalog-import-planning-only",
        "warning": "Title matches are review candidates, NOT deduplicated algorithms or verified implementations. Broad original-six catalog also includes navigation tables.",
        "auditLedger": "docs/feature-ledger-audit-20261026.json",
        "catalogCount": len(CATALOGS),
        "entryCount": len(entries),
        "candidateAliasGroupCount": len(alias_candidates),
        "entries": entries,
        "aliasCandidates": alias_candidates,
    }



def alias_review_rows(registry):
    """Return cross-catalog title matches for human review, never solver aliases."""
    by_id = {item["id"]: item for item in registry["entries"]}
    rows = []
    for candidate in registry["aliasCandidates"]:
        matches = [by_id[fid] for fid in candidate["ids"]]
        catalogs = sorted({item["catalog"] for item in matches})
        if len(catalogs) < 2:
            continue
        rows.append({
            "normalizedTitle": candidate["normalizedTitle"],
            "catalogs": catalogs,
            "featureIds": candidate["ids"],
            "reviewStatus": "manual-review-required",
        })
    return rows


def alias_review_markdown(registry):
    """Deterministic, readable review queue for overlapping discipline catalogs."""
    rows = alias_review_rows(registry)
    lines = [
        "# Engineering toolbox title overlaps — manual review",
        "",
        "Matching titles are not evidence of equivalent numerical algorithms.",
        "No solver IDs or runtime aliases are created by this report.",
        "",
        f"Cross-catalog review groups: {len(rows)}",
        "",
    ]
    for row in rows:
        lines.append(f"## {row['normalizedTitle']}")
        lines.append("")
        lines.append("Catalogs: " + ", ".join(row["catalogs"]))
        lines.append("Review status: manual-review-required")
        lines.extend("- `" + fid + "`" for fid in row["featureIds"])
        lines.append("")
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--alias-review", action="store_true", help="Print cross-catalog title matches for manual review")
    parser.add_argument("--alias-review-json", action="store_true", help="Print machine-readable cross-catalog manual review queue")
    args = parser.parse_args()
    registry = build()
    if args.alias_review and args.alias_review_json:
        parser.error("Choose only one alias review output format")
    if args.alias_review_json:
        print(json.dumps({"status": "manual-review-required", "groups": alias_review_rows(registry)}, indent=2, ensure_ascii=False))
        return
    if args.alias_review:
        print(alias_review_markdown(registry))
        return
    encoded = json.dumps(registry, indent=2, ensure_ascii=False) + "\n"
    if args.check:
        if has_symlink_component(OUTPUT):
            parser.error("Refusing to read symlinked toolbox registry path")
        try:
            current, _ = read_regular_text(
                OUTPUT, purpose="toolbox registry"
            )
        except FileNotFoundError:
            current = None
        except ValueError as exc:
            parser.error(str(exc))
        if current != encoded:
            parser.error("Toolbox registry is stale; run python scripts/build_toolbox_registry.py")
    else:
        write_atomic(OUTPUT, encoded)
    print(f"Registry {'verified' if args.check else 'generated'}: "
          f"{registry['entryCount']} planning entries; "
          f"{registry['candidateAliasGroupCount']} possible title-alias groups")


if __name__ == "__main__":
    main()
