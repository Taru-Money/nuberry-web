"""Step 1: download CPI (base 2012=100) from MoSPI's eSankhyiki API into data/.
Usage: python3 fetch_mospi.py <work dir> [latest year] [latest month] [--latest-only]   (default 2026 10)
With --latest-only it skips the 2012=100 pulls (that series ended in December 2025) and
fetches only the latest month of the 2024=100 series, for refresh_latest.py.

Writes three monthly CSVs (columns: state,sector,year,month,index,inflation,status), and
for each a *_annual.csv (state,sector,year,months,avg_index) that analyze.py reads:
  data/education_by_state.csv   Education sub-group (6.1.05), 22 states + All India, rural/urban/combined
  data/general_by_state.csv     General index, same states and sectors
  data/education_items.csv      All-India item indices inside Education (state column = item name)
Plus data/education_2024_series_latest.csv: the newer 2024=100 series, Education services
(division 10) by state, and All India by level, for one month (year-on-year change).

The API caps a page at 100 rows and rate-limits bursts; this waits and retries.
Standard library only."""
import csv, json, os, sys, time, urllib.request

API = 'https://api.mospi.gov.in/api/cpi/getCPIData'
YEARS = range(2011, 2026)  # the 2012 series ends in December 2025
# All India (99) and the 22 states MoSPI publishes sub-group indices for.
STATES = '99,28,18,10,22,7,24,6,2,1,20,29,32,23,27,21,3,8,33,36,5,9,19'
ITEMS = '6.1.05.1.1.02.X,6.1.05.1.1.04.X,6.1.05.2.2.01.X,6.1.05.2.2.02.X,6.1.05.2.2.03.0'
MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
          'September', 'October', 'November', 'December']


def get(params):
    url = API + '?' + '&'.join(f'{k}={v}' for k, v in params.items())
    for _ in range(12):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'nuberry-research'}), timeout=60) as r:
                j = json.load(r)
        except Exception:
            time.sleep(5); continue
        if j.get('data'):
            return j['data']
        if j.get('retryAfter'):
            time.sleep(j['retryAfter'] + 3); continue
        return []  # no data for this query
    raise RuntimeError(f'gave up on {url}')


def pull(params):
    rows = []
    for y in YEARS:
        for page in range(1, 50):
            data = get({**params, 'year': y, 'page': page, 'limit': 100})
            rows += data
            if len(data) < 100:
                break
            time.sleep(0.7)
    return rows


def write(path, rows, name_key):
    seen = {}
    for d in rows:
        key = (d[name_key], d.get('sector', ''), d['year'], d['month'])
        seen[key] = d
    with open(path, 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(['state', 'sector', 'year', 'month', 'index', 'inflation', 'status'])
        for (name, sector, y, m), d in sorted(seen.items(), key=lambda kv: (kv[0][0], kv[0][1], kv[0][2], MONTHS.index(kv[0][3]))):
            w.writerow([name, sector, y, MONTHS.index(m) + 1, d['index'], d.get('inflation', ''), d.get('status', '')])
    print(f'{path}: {len(seen)} rows')
    # Calendar-year averages, the input to analyze.py
    acc = {}
    for (name, sector, y, m), d in seen.items():
        if d['index'] not in ('', None):
            acc.setdefault((name, sector, y), []).append(float(d['index']))
    with open(path.replace('.csv', '_annual.csv'), 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(['state', 'sector', 'year', 'months', 'avg_index'])
        for (name, sector, y), v in sorted(acc.items()):
            w.writerow([name, sector, y, len(v), round(sum(v) / len(v), 4)])


def pull_2012_series(W):
    base = {'base_year': 2012, 'level': 'Group', 'series': 'Current', 'state_code': STATES, 'sector_code': '1,2,3'}
    write(f'{W}/data/education_by_state.csv', pull({**base, 'group_code': 6, 'subgroup_code': '6.1.05'}), 'state')
    write(f'{W}/data/general_by_state.csv', pull({**base, 'group_code': 0}), 'state')
    items = pull({'base_year': 2012, 'level': 'Item', 'series': 'Current', 'item_code': ITEMS})
    for d in items:
        d['state'] = d.get('item') or d.get('item_name') or d.get('description', '')
    write(f'{W}/data/education_items.csv', items, 'state')


def fetch_latest(W, ly, lm):
    latest = []
    for page in range(1, 50):
        data = get({'base_year': 2024, 'series': 'Current', 'year': ly, 'month_code': lm, 'sector_code': 3,
                    'division_code': 10, 'page': page, 'limit': 100})
        latest += data
        if len(data) < 100:
            break
        time.sleep(0.7)
    with open(f'{W}/data/education_2024_series_latest.csv', 'w', newline='') as f:
        w = csv.writer(f)
        w.writerow(['state', 'code', 'name', 'year', 'month', 'index', 'inflation'])
        for d in latest:
            if d['code'] == '10' or (d['state'] == 'All India' and d['code'] in ('10.1', '10.2', '10.4', '10.5')):
                w.writerow([d['state'], d['code'], d.get('group') or d['division'], ly, lm, d['index'], d['inflation']])


if __name__ == '__main__':
    only_latest = '--latest-only' in sys.argv
    args = [a for a in sys.argv[1:] if a != '--latest-only']
    W = args[0]
    os.makedirs(f'{W}/data', exist_ok=True)
    if not only_latest:
        pull_2012_series(W)
    ly, lm = (int(args[1]), int(args[2])) if len(args) > 2 else (2026, 10)
    fetch_latest(W, ly, lm)

