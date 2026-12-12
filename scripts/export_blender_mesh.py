"""Read-only Blender mesh export. Run via Blender, not ordinary Python."""
import argparse
import json
import sys
from pathlib import Path
import bpy

def main():
    p = argparse.ArgumentParser()
    p.add_argument("--object", required=True)
    p.add_argument("--output", required=True, type=Path)
    p.add_argument("--stage", choices=("base", "evaluated"), default="base")
    a = p.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])
    obj = bpy.data.objects.get(a.object)
    if obj is None or obj.type != "MESH":
        raise ValueError("Expected existing mesh object: " + a.object)
    owner = obj
    if a.stage == "evaluated":
        owner = obj.evaluated_get(bpy.context.evaluated_depsgraph_get())
        mesh = owner.to_mesh()
    else:
        mesh = obj.data
    try:
        matrix = owner.matrix_world
        data = {"object": obj.name, "stage": a.stage, "coordinate_space": "world",
                "vertices": [list(matrix @ v.co) for v in mesh.vertices],
                "faces": [list(f.vertices) for f in mesh.polygons],
                "edges": [list(e.vertices) for e in mesh.edges]}
        a.output.parent.mkdir(parents=True, exist_ok=True)
        with a.output.open("x", encoding="utf8") as fp:
            json.dump(data, fp, allow_nan=False)
    finally:
        if a.stage == "evaluated":
            owner.to_mesh_clear()
if __name__ == "__main__":
    main()
