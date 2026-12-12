#!/usr/bin/env python3
"""Read-only external audit of a separately obtained quad-retopology checkout.
No upstream code bundled. Run after original selftest; reports findings, not a certification.
"""
import argparse
import itertools
import json
import sys
from collections import Counter
from pathlib import Path

import numpy as np


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("checkout", type=Path)
    args = parser.parse_args()
    sys.path.insert(0, str(args.checkout.resolve() / "scripts"))
    import quad_patch as qp

    spoke_results = []
    for n in (3, 4, 5, 6, 8):
        possible = {
            tuple(s[(i - 1) % n] + s[(i + 1) % n] for i in range(n)): s
            for s in itertools.product(range(1, 4), repeat=n)
        }
        rejected = [(c, s) for c, s in possible.items() if qp.ngon_spokes(c) is None]
        spoke_results.append(dict(n=n, feasible=len(possible), rejected=len(rejected),
                                  example=rejected[:1]))
    invalid_inputs = {}
    for c in ([0, 2, 0, 2], [-1, 2, -1, 2], [2.9, 2, 2.9, 2]):
        try:
            invalid_inputs[str(c)] = qp.check_patch(c)
        except Exception as exc:
            invalid_inputs[str(c)] = {"exception": repr(exc)}
    stats = Counter()
    worst = (float("inf"), None)
    for mt in range(1, 17):
        for k in range(1, (mt + 1) // 2 + 1):
            mb = mt + 2 * k
            for rows in range(1, 7):
                V, F, _ = qp.transition_patch_uv(mb, mt, rows)
                edges = Counter(tuple(sorted((a, b))) for f in F
                                for a, b in zip(f, f[1:] + f[:1]))
                assert max(edges.values()) <= 2
                assert len(V) - len(edges) + len(F) == 1
                assert sum(v == 1 for v in edges.values()) == mb + mt + 2 * rows
                P = V[np.asarray(F, dtype=int)]
                en = np.roll(P, -1, axis=1) - P
                ep = np.roll(P, 1, axis=1) - P
                cross = en[..., 0] * ep[..., 1] - en[..., 1] * ep[..., 0]
                sj = cross / np.maximum(np.linalg.norm(en, axis=2) *
                                        np.linalg.norm(ep, axis=2), 1e-30)
                val = float(sj.min())
                stats["cases"] += 1
                stats["nonpositive"] += int(val <= 1e-9)
                stats["below_0.3"] += int(val < 0.3)
                stats["below_0.3_rows_ge_2"] += int(val < 0.3 and rows >= 2)
                if val < worst[0]:
                    worst = (val, (mb, mt, rows))
    print(json.dumps(dict(numpy=np.__version__, module=qp.__file__,
                          spoke_results=spoke_results, invalid_inputs=invalid_inputs,
                          transition=dict(stats), worst=worst), indent=2))


if __name__ == "__main__":
    main()
