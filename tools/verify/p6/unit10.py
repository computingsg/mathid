# Independent check of P6 Unit 10 answers (weton), by stepping through the days one at a time.
from datetime import date, timedelta
from math import lcm
ok = True
def chk(name, got, want):
    global ok
    good = got == want
    ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
D = 'Monday Tuesday Wednesday Thursday Friday Saturday Sunday'.split()
P = 'Legi Pahing Pon Wage Kliwon'.split()
def after(day, pas, n):
    d, p = D.index(day), P.index(pas)
    for _ in range(n): d, p = (d + 1) % 7, (p + 1) % 5
    return f'{D[d]} {P[p]}'
nxt = lambda start, goal: next(n for n in range(1, 999) if after(*start.split(), n) == goal)
chk('explore', nxt('Monday Legi', 'Monday Legi'), 35)
chk('explore 7 days', after('Monday', 'Legi', 7), 'Monday Pon')
chk('explore 100 days', after('Monday', 'Legi', 100), 'Wednesday Legi')
chk('a', after('Tuesday', 'Pon', 10).split()[1], 'Pon')
chk('b', 210 / 35, 6)
chk('c', after('Sunday', 'Legi', 23), 'Tuesday Wage')
chk('d', lcm(4, 5, 6), 60)
chk('e', lcm(5, 6, 7), 210)
chk('f', len([n for n in range(1, 366) if n % 35 == 0]), 10)
g = date(2026, 6, 17)
chk('g', g + timedelta(210), date(2027, 1, 13))
# 17 August 1945 was Friday Legi, so real dates can be checked too: Galungan is Wednesday Kliwon.
n = (g - date(1945, 8, 17)).days
chk('g weton', after('Friday', 'Legi', n), 'Wednesday Kliwon')
chk('h', nxt('Monday Legi', 'Thursday Kliwon'), 24)
chk('i', (lcm(6, 7), lcm(5, 10)), (42, 10))
print('ALL OK' if ok else 'PROBLEMS')
