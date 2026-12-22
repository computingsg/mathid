# Independent check of P3 Unit 13 answers (the rings of Borobudur).
ok = True
def chk(name, got, want):
    global ok
    good = got == want
    ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
rings = [32, 24, 16]
chk('explore', sum(rings), 72)
chk('a', rings[1] + rings[2], 40)
chk('b', [n / 8 for n in rings], [4, 3, 2])
chk('c', rings[0] + (rings[0] - rings[1]), 40)
chk('d', ['=' if a == b else '<' if a < b else '>' for a, b in [(3 * 24, sum(rings)), (32 + 16, 2 * 24), (8 * 8, 32 + 24), (32 - 16, 24)]], ['=', '=', '>', '<'])
chk('e', len(range(0, 24, 3)), 8)
chk('f', sum(n * n for n in (5, 4, 3, 2)), 54)
chk('g', [s for s in (5, 6, 8, 12) if all(n % s == 0 for n in rings)], [8])
chk('h', sum(40 - 8 * k for k in range(5)), 120)
chk('i', [(r, p) for r, n in enumerate(rings) for p in range(1, n + 1)][60 - 1], (2, 4))
print('ALL OK' if ok else 'PROBLEMS')
