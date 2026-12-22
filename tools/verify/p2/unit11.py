# Independent check of the Grade 2 Basics answers (p2K1 to p2K5).
from itertools import permutations
ok = True
def chk(name, got, want):
    global ok
    good = got == want
    ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
# K1 tens and ones
chk('K1 a', 3 * 10 + 6, 36)
chk('K1 b', divmod(58, 10), (5, 8))
chk('K1 c', max(39, 93, 63, 36), 93)
chk('K1 d', (45 < 54, 70 == 7 * 10, 81 > 79), (True, True, True))
chk('K1 e', (69 + 1, 80 - 1), (70, 79))
chk('K1 f', 34 + 10, 44)
two = [10 * a + b for a, b in permutations([2, 7, 5], 2)]
chk('K1 g', (max(two), min(two)), (75, 25))
chk('K1 h', [n for n in range(61, 70) if sum(divmod(n, 10)) == 9], [63])
# K2 adding and taking away to 20
chk('K2 explore', (8 + 5, 13 - 5), (13, 8))
chk('K2 a', 9 + 4, 13)
chk('K2 b', 12 - 5, 7)
chk('K2 c', [i for i, v in enumerate([8 + 6, 9 + 6, 7 + 7, 9 + 5]) if v == 15], [1])
chk('K2 d', [x for x in range(21) if 7 + x == 16], [9])
chk('K2 e', 14 - 9, 5)
chk('K2 f', 6 + 5 + 4, 15)
chk('K2 g', [i for i, v in enumerate([13 - 3 - 3, 13 - 10 - 6, 10 - 6, 13 - 6 - 3]) if v == 13 - 6], [0])
chk('K2 h', [s for s in range(21) if s - (20 - s) == 4], [12])
# K3 halves and quarters: A = 1 of 4 equal, B = 1 of 4 (unequal pieces), C = 2 of 4, D = 3 of 4 of the width
chk('K3 a', [i for i, v in enumerate([1 / 4, 1 / 4, 2 / 4, 3 / 4]) if v == 1 / 2], [2])
chk('K3 b', 12 / 2, 6)
chk('K3 c', 1 / 2 > 1 / 4, True)
chk('K3 d', 4 - 1, 3)
chk('K3 e', 8 / 4, 2)
chk('K3 f', 2 ** 2, 4)
chk('K3 h', 7 * 2, 14)
# K4 measuring
chk('K4 c', 9 - 7, 2)
chk('K4 e', 12 - 7, 5)
chk('K4 h', 6 * 3, 18)
# K5 picture graph
G = dict(mango=5, banana=7, papaya=2, rambutan=4)
chk('K5 b', min(G, key=G.get), 'papaya')
chk('K5 c', 5 + 5 + 3, 13)
chk('K5 d', G['banana'] - G['rambutan'], 3)
chk('K5 e', G['mango'] + G['papaya'], 7)
chk('K5 f', sum(G.values()), 18)
chk('K5 g', [k for k in G if k != 'papaya' and G[k] == G['papaya'] + 2], ['rambutan'])
chk('K5 h', 16 - (6 + 5 + 2), 3)
print('ALL OK' if ok else 'PROBLEMS')
