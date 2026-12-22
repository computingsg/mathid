# Independent check of P5 Unit 14 answers (time zones). Uses real time zones, not the +1/+2 rule.
from datetime import datetime, timedelta as D
from zoneinfo import ZoneInfo
WIB, WITA, WIT = ZoneInfo('Asia/Jakarta'), ZoneInfo('Asia/Makassar'), ZoneInfo('Asia/Jayapura')
ok = True
def chk(name, got, want):
    global ok
    good = got == want
    ok &= good
    print(f"{'OK ' if good else 'BAD'} {name}: computed {got}, stored {want}")
at = lambda h, m, z, d=1: datetime(2026, 7, d, h, m, tzinfo=z)
show = lambda t, z: t.astimezone(z).strftime('%H:%M')
chk('explore', show(at(7, 15, WIB) + D(hours=5, minutes=20), WIT), '14:35')
chk('a', show(at(10, 0, WIB), WIT), '12:00')
chk('b', show(at(15, 20, WITA), WIB), '14:20')
chk('c', [show(at(9, 0, WIB), z) for z in (WIB, WITA, WIT)].index('11:00'), 2)
chk('d', at(12, 0, WITA) - at(9, 10, WIB), D(hours=1, minutes=50))
chk('e', show(at(13, 45, WITA) + D(hours=3, minutes=30), WIT), '18:15')
chk('f', show(datetime(2027, 1, 1, tzinfo=WIT), WIB), '22:00')
chk('g', min(at(18, 0, WIB), at(19, 30, WIT)) - max(at(16, 0, WIB), at(16, 30, WIT)), D(minutes=90))
chk('h', show(at(23, 30, WIB) + D(hours=5, minutes=15), WIT), '06:45')
chk('i', show(at(9, 0, WIT, 2) + (at(15, 20, WIT) - at(8, 0, WIB)), WIB), '12:20')
print('ALL OK' if ok else 'PROBLEMS')
