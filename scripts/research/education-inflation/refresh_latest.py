"""Monthly refresh: update only the "last 12 months" figures.
Usage: python3 refresh_latest.py <work dir with data/> <repo root>

The 2012=100 series ended in December 2025, so the 2013 to 2025 rates never change.
Each month only the latest year-on-year change from the 2024=100 series moves. This
reads data/education_2024_series_latest.csv (from `fetch_mospi.py <work dir> <year>
<month> --latest-only`) and rewrites, with the same rounding as analyze.py:
  src/data/eduInflation.json: the 'latest' column, 'levels' and summary.latest_month
  public/data/education-inflation-study/nuberry-education-inflation-by-state-2013-2025.csv:
    the last column and its header
It prints every changed figure so the article copy in src/data/blogs.js can be updated.
Standard library only."""
import csv, json, sys

W, R = sys.argv[1:3]
ALIAS = {'Jammu And Kashmir': 'Jammu & Kashmir', 'NCT of Delhi': 'Delhi'}  # same as analyze.py

latest, levels, when = {}, [], ''
for r in csv.DictReader(open(f'{W}/data/education_2024_series_latest.csv')):
    when = f"{r['year']}-{int(r['month']):02d}"
    if r['code'] == '10':
        latest[ALIAS.get(r['state'], r['state'])] = float(r['inflation']) / 100
    else:
        levels.append([r['name'], round(float(r['inflation']), 1)])

pc1 = lambda x: None if x is None else round(x * 100, 1)   # article: 1 decimal
pct = lambda x: None if x is None else round(x * 100, 2)   # download file: 2 decimals

path = f'{R}/src/data/eduInflation.json'
d = json.load(open(path))
i = d['cols'].index('latest')
old_when = d['summary']['latest_month']
print(f'latest month {old_when} -> {when}')
for row in d['rows']:
    new = pc1(latest.get(row[0]))
    if new != row[i]:
        print(f'  {row[0]:<18} {row[i]} -> {new}')
    row[i] = new
print('  levels', d['levels'], '->', levels)
d['levels'] = levels
d['summary']['latest_month'] = when
json.dump(d, open(path, 'w'), separators=(',', ':'), ensure_ascii=False)

path = f'{R}/public/data/education-inflation-study/nuberry-education-inflation-by-state-2013-2025.csv'
rows = list(csv.reader(open(path)))
rows[0][-1] = f'education_yoy_{when}_2024_base_pct'
for row in rows[1:]:
    row[-1] = pct(latest.get(row[0]))
with open(path, 'w', newline='') as f:
    csv.writer(f).writerows(rows)
print(f'wrote {path}')
