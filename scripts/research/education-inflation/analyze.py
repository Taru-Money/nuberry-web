"""Step 2: education inflation by state, and the files the article uses.
Usage: python3 analyze.py <work dir with data/> <repo root>

Method
- Calendar-year average of the monthly index, only for years with all 12 months
  (2020 is incomplete: prices were not collected in some months of the lockdown).
- Long-run rate: compound annual change from the 2013 average to the 2025 average (12 years).
  2013 is the first year MoSPI publishes state-level sub-group indices; 2025 is the last
  year of the 2012=100 series.
- Latest year: 2025 average over 2024 average.
- "10% assumption" comparison: what a cost of Rs 1,00,000 in 2013 became by 2025 at each
  state's actual rate, against 10% a year compounded over the same 12 years.

Writes
  src/data/eduInflation.json                                    (for the article)
  public/data/education-inflation-study/*.csv                     (download files)
Standard library only."""
import csv, json, os, sys
from collections import defaultdict

W, R = sys.argv[1:3]
START, END = 2013, 2025
YEARS = END - START
SECTORS = ['Combined', 'Urban', 'Rural']


def annual(path):
    """{(name, sector): {year: average index}} for complete years only (from fetch_mospi.py's *_annual.csv)."""
    m = defaultdict(dict)
    for r in csv.DictReader(open(path)):
        if int(r['months']) == 12:
            m[(r['state'], r['sector'])][int(r['year'])] = float(r['avg_index'])
    return m


def rate(a, b, n): return (b / a) ** (1 / n) - 1


edu = annual(f'{W}/data/education_by_state_annual.csv')
gen = annual(f'{W}/data/general_by_state_annual.csv')
names = sorted({s for s, _ in edu if s != 'All India'})

rows = []
for s in ['All India'] + names:
    row = {'state': s}
    for sec in SECTORS:
        e, g = edu.get((s, sec), {}), gen.get((s, sec), {})
        row[f'edu_{sec.lower()}'] = rate(e[START], e[END], YEARS) if START in e and END in e else None
        row[f'gen_{sec.lower()}'] = rate(g[START], g[END], YEARS) if START in g and END in g else None
    e = edu[(s, 'Combined')]
    row['edu_2025_vs_2024'] = e[END] / e[END - 1] - 1
    row['series'] = {y: round(e[y] / e[START] * 100, 1) for y in range(START, END + 1) if y in e}  # 2013 = 100
    rows.append(row)

# Items inside Education (All India only; MoSPI does not publish items by state)
items = annual(f'{W}/data/education_items_annual.csv') if os.path.exists(f'{W}/data/education_items_annual.csv') else {}
item_rates = []
for (name, _), ys in sorted(items.items()):
    first = min(y for y in ys if y >= START)  # MoSPI's item indices start in 2014
    if END in ys:
        item_rates.append({'item': name, 'from': first, 'rate': rate(ys[first], ys[END], END - first)})

# Latest year-on-year change from the 2024=100 series (state names differ slightly)
latest, levels, latest_when = {}, [], ''
ALIAS = {'Jammu And Kashmir': 'Jammu & Kashmir', 'NCT of Delhi': 'Delhi'}
if os.path.exists(f'{W}/data/education_2024_series_latest.csv'):
    for r in csv.DictReader(open(f'{W}/data/education_2024_series_latest.csv')):
        latest_when = f"{r['year']}-{int(r['month']):02d}"
        if r['code'] == '10':
            latest[ALIAS.get(r['state'], r['state'])] = float(r['inflation']) / 100
        else:
            levels.append([r['name'], round(float(r['inflation']), 1)])
for r in rows:
    r['latest'] = latest.get(r['state'])

ranked = sorted((r for r in rows if r['state'] != 'All India'), key=lambda r: -r['edu_combined'])
ai = rows[0]
at10 = 1.10 ** YEARS
summary = {
    'window': f'{START} to {END}', 'years': YEARS,
    'all_india_edu': ai['edu_combined'], 'all_india_gen': ai['gen_combined'],
    'all_india_edu_urban': ai['edu_urban'], 'all_india_edu_rural': ai['edu_rural'],
    'highest': [ranked[0]['state'], ranked[0]['edu_combined']], 'lowest': [ranked[-1]['state'], ranked[-1]['edu_combined']],
    'states_above_general': sum(r['edu_combined'] > r['gen_combined'] for r in ranked), 'states': len(ranked),
    'max_state_rate': max(r['edu_combined'] for r in ranked),
    'lakh_at_10pct': round(100000 * at10), 'lakh_all_india': round(100000 * (1 + ai['edu_combined']) ** YEARS),
    'latest_month': latest_when,
}

# Console report, for checking the article's figures
print(f"Window {summary['window']}: All India education {ai['edu_combined']*100:.2f}%/yr "
      f"(urban {ai['edu_urban']*100:.2f}, rural {ai['edu_rural']*100:.2f}); general {ai['gen_combined']*100:.2f}%")
for r in ranked:
    print(f"  {r['state']:<18} edu {r['edu_combined']*100:5.2f}  urban {r['edu_urban']*100:5.2f}  rural {r['edu_rural']*100:5.2f}"
          f"  general {r['gen_combined']*100:5.2f}  2025 {r['edu_2025_vs_2024']*100:5.2f}")
for it in item_rates:
    print(f"  item {it['item']:<70} {it['rate']*100:5.2f}")
print({k: v for k, v in summary.items()})
print('latest', latest_when, {k: round(v * 100, 2) for k, v in latest.items()}, levels)

# Article data
pct = lambda x: None if x is None else round(x * 100, 2)   # download files: 2 decimals
pc1 = lambda x: None if x is None else round(x * 100, 1)   # article: 1 decimal, as shown
json.dump({
    'summary': {k: (pc1(v) if isinstance(v, float) else v) for k, v in summary.items()
                if k not in ('highest', 'lowest')} | {'highest': [summary['highest'][0], pc1(summary['highest'][1])],
                                                    'lowest': [summary['lowest'][0], pc1(summary['lowest'][1])]},
    'cols': ['state', 'edu', 'edu_urban', 'edu_rural', 'gen', 'edu_2025', 'latest', 'rs_edu', 'rs_edu_urban', 'rs_edu_rural'],
    'rows': [[r['state'], pc1(r['edu_combined']), pc1(r['edu_urban']), pc1(r['edu_rural']), pc1(r['gen_combined']),
              pc1(r['edu_2025_vs_2024']), pc1(r['latest'])]
             + [round(100000 * (1 + r[k]) ** YEARS) for k in ('edu_combined', 'edu_urban', 'edu_rural')] for r in [ai] + ranked],
    'levels': levels,
    'items': [[it['item'], it['from'], pc1(it['rate'])] for it in item_rates],
}, open(f'{R}/src/data/eduInflation.json', 'w'), separators=(',', ':'), ensure_ascii=False)

out = f'{R}/public/data/education-inflation-study'
os.makedirs(out, exist_ok=True)
with open(f'{out}/nuberry-education-inflation-by-state-2013-2025.csv', 'w', newline='') as f:
    w = csv.writer(f)
    w.writerow(['state', 'education_combined_pct_pa', 'education_urban_pct_pa', 'education_rural_pct_pa',
                'general_cpi_combined_pct_pa', 'general_cpi_urban_pct_pa', 'general_cpi_rural_pct_pa',
                'education_2025_vs_2024_pct', 'rs_100000_in_2013_became_rs_in_2025',
                f'education_yoy_{latest_when}_2024_base_pct'])
    for r in [ai] + ranked:
        w.writerow([r['state']] + [pct(r[k]) for k in ('edu_combined', 'edu_urban', 'edu_rural', 'gen_combined', 'gen_urban', 'gen_rural',
                                                     'edu_2025_vs_2024')] + [round(100000 * (1 + r['edu_combined']) ** YEARS), pct(r['latest'])])
with open(f'{out}/nuberry-education-index-by-state-2013-equals-100.csv', 'w', newline='') as f:
    w = csv.writer(f)
    yrs = list(range(START, END + 1))
    w.writerow(['state'] + [str(y) for y in yrs])
    for r in [ai] + ranked:
        w.writerow([r['state']] + [r['series'].get(y, '') for y in yrs])
