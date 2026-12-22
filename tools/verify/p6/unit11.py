# Independent check of the Grade 6 Core answers (p6K1 to p6K7).
from fractions import Fraction as F
from itertools import permutations, product
from datetime import datetime
ok = True
def chk(name, got, want):
    global ok
    good = got == want
    ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
# K1 big numbers
chk('K1 explore', 384050 - 348500, 35550)
chk('K1 a', 7 * 10 ** (len('472615') - 1 - '472615'.index('7')), 70000)
chk('K1 b', 605 * 1000 + 40, 605040)
chk('K1 c', (398999 < 401000, 250050 > 250005, 1000000 > 999999), (True,) * 3)
chk('K1 d', (746380 + 5000) // 10000 * 10000, 750000)
chk('K1 e', 100000 - (45750 + 28600), 25650)
chk('K1 f', 1250 * 48, 60000)
chk('K1 g', 18900 / 45 / 70, 6)
six = sorted((abs(n - 600000), n) for n in (int(''.join(p)) for p in permutations('025689')) if n >= 100000)
chk('K1 h', (six[0][1], six[0][0] < six[1][0]), (598620, True))
# K2 fractions
chk('K2 explore', (5 * F(3, 4), F(1, 2) / 4), (3 + F(3, 4), F(1, 8)))
chk('K2 a', F(2, 3) + F(1, 4), F(11, 12))
chk('K2 b', 6 * F(3, 8), 2 + F(1, 4))
o = [F(2, 3), F(3, 5), F(7, 10), F(1, 2)]
chk('K2 c', o.index(max(o)), 2)
chk('K2 d', 2 + F(1, 2) - F(3, 4), 1 + F(3, 4))
chk('K2 e', F(4, 5) / 2, F(2, 5))
chk('K2 f', F(3, 4) / 5, F(3, 20))
chk('K2 g', 5 - (1 + F(3, 4)) - (2 + F(1, 2)), F(3, 4))
chk('K2 h', (5 - 4 * F(2, 3)) / 7, F(1, 3))
# K3 decimals (in tenths)
chk('K3 explore', max(('Rina', 31), ('Made', 34), ('Sari', 35), ('Hendra', F(18, 5) * 10), key=lambda t: t[1])[0], 'Hendra')
chk('K3 c', (F(7, 10), 4 + F(1, 2)), (F('0.7'), F('4.5')))
t = [98, 102, 95, 101]
chk('K3 d', t.index(min(t)), 2)
chk('K3 f', len([n for n in range(100) if 26 < n < 32]), 5)
ls = [['1.2', '7/5', '1.5', '17/10'], ['1.2', '1.5', '7/5', '17/10'], ['7/5', '1.2', '1.5', '17/10'], ['1.2', '7/5', '17/10', '1.5']]
chk('K3 g', [i for i, l in enumerate(ls) if [F(x) for x in l] == sorted(F(x) for x in l)], [0])
chk('K3 h', [n for n in range(100) if 35 < n < 40 and n % 2 == 0 and F(n, 10) != F(18, 5)], [38])
# K4 ratio
chk('K4 explore', F(2, 5) == F(6, 15), True)
chk('K4 a', F(12, 18), F(2, 3))
chk('K4 b', (84000 / 3, 84000 / 3 * 5), (28000, 140000))
chk('K4 c', (600 / 24, 35 * 12), (25, 420))
chk('K4 d', F(4, 6) * 15, 10)
chk('K4 e', (24 * 2, 24 * 4), (48, 96))
chk('K4 f', 40 * F(5, 8), 25)
m = [F(2, 5), F(3, 6), F(1, 4), F(4, 12)]
chk('K4 g', m.index(max(m)), 1)
chk('K4 h', F(9000 * 100, 250) - F(13600 * 100, 400), 200)
# K5 area, by counting squares, and perimeter from the corner points
def cells(w, h, a, b): return sum(1 for x, y in product(range(w), range(h)) if not (x >= w - a and y >= h - b))
def around(w, h, a, b):
    p = [(0, 0), (w, 0), (w, h - b), (w - a, h - b), (w - a, h), (0, h)]
    return sum(abs(x1 - x2) + abs(y1 - y2) for (x1, y1), (x2, y2) in zip(p, p[1:] + p[:1]))
chk('K5 explore', (cells(10, 8, 4, 3), around(10, 8, 4, 3)), (68, 36))
chk('K5 a', (2 * (12 + 7), 12 * 7), (38, 84))
chk('K5 b', cells(9, 6, 4, 2), 46)
chk('K5 d', 8 * 4 + 8 * 3 / 2, 44)
chk('K5 e', 90 + 35, 125)
work = (datetime(2027, 1, 4, 11, 20) - datetime(2027, 1, 4, 7, 45)).seconds // 60 - 25
chk('K5 f', divmod(work, 60), (3, 10))
chk('K5 g', (48 // 4) ** 2 - 5 * 4, 124)
chk('K5 h', (600 // 40) * (400 // 40), 150)
# K6 stacks (rows: back, front) and map
A, B = [[3, 2, 1], [1, 1, 0]], [[2, 2, 1], [1, 0, 0]]
front = lambda s: [max(c) for c in zip(*s)]
chk('K6 explore', (sum(map(sum, A)), front(A), [max(r) for r in A[::-1]]), (8, [3, 2, 1], [1, 3]))
chk('K6 a', sum(map(sum, B)), 6)
chk('K6 c', [(c, 1 - r) for r in range(2) for c in range(3) if B[r][c]], [(0, 1), (1, 1), (2, 1), (0, 0)])
chk('K6 d', sum(front(B)), 5)
P = {'Market': (2, 2), 'Lighthouse': (3, 5), 'Pier': (5, 4), 'School': (6, 1), 'Mosque': (1, 6)}
chk('K6 e', (P['Market'][0] + 4, P['Market'][1] - 1), P['School'])
chk('K6 f', 3 * 2 * 2 - 6, 6)
chk('K6 g', 100 * sum(abs(a - b) for a, b in zip(P['Market'], P['Pier'])), 500)
chk('K6 h', min(sum(s) for s in product([1, 2], repeat=6) if all(max(s[i], s[i + 3]) == 2 for i in range(3))), 9)
# K7 data and chance
W = [8, 10, 7, 5]
chk('K7 explore', (sum(W), W[0] + W[1]), (30, 18))
chk('K7 a', W[2] + W[3], 12)
chk('K7 d', 35 - (6 + 9 + 4 + 8), 8)
chk('K7 e', F(W[3], sum(W)), F(1, 6))
chk('K7 f', 6 - 4, 2)
b = [F(2, 4), F(3, 8), F(3, 5), F(4, 10)]
chk('K7 g', b.index(max(b)), 2)
print('ALL OK' if ok else 'PROBLEMS')
