#!/usr/bin/env python3
"""Read-only legacy JSON face-index audit. Not a mesh validity checker."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "references"

def walk(obj, path="", inherited=None):
    if isinstance(obj, list):
        for i, item in enumerate(obj):
            yield from walk(item, f"{path}/{i}", inherited)
    elif isinstance(obj, dict):
        own = obj.get("faces")
        faces = own if isinstance(own, list) else inherited
        verts = obj.get("vertices")
        if isinstance(verts, list) and isinstance(faces, list):
            invalid = duplicate = 0
            for face in faces:
                if (not isinstance(face, list) or len(face) < 3
                    or any(type(i) is not int or not 0 <= i < len(verts) for i in face)):
                    invalid += 1
                elif len(set(face)) != len(face):
                    duplicate += 1
            yield {"path": path, "vertices": len(verts), "faces": len(faces),
                   "invalid": invalid, "duplicate": duplicate}
        for k, v in obj.items():
            if k not in ("vertices", "faces"):
                yield from walk(v, f"{path}/{k}", faces)

def main():
    files = sorted(ROOT.glob("*.json"))
    if not files:
        raise SystemExit("No reference JSON files found")
    totals = {"files": len(files), "records": 0, "invalid": 0, "duplicate": 0,
              "parse_errors": 0, "unrecognized_files": 0}
    for file in files:
        try:
            records = list(walk(json.loads(file.read_text(encoding="utf-8"))))
        except (OSError, UnicodeError, ValueError) as exc:
            totals["parse_errors"] += 1
            print(file.name, str(exc))
            continue
        totals["records"] += len(records)
        totals["unrecognized_files"] += int(not records)
        for record in records:
            for key in ("invalid", "duplicate"):
                totals[key] += record[key]
            if record["invalid"] or record["duplicate"]:
                print(file.name, record)
        print(file.name, "records:", len(records))
    print(json.dumps(totals, ensure_ascii=False))
    return int(any(totals[k] for k in ("invalid", "duplicate", "parse_errors", "unrecognized_files")))

if __name__ == "__main__":
    raise SystemExit(main())
