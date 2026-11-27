"""Step 3 (paper only): robustness and descriptive checks for the working paper.
Usage: python3 paper_checks.py <work dir with data/> <out dir>

Reads the files fetch_mospi.py writes (rural and urban combined only):
  data/education_by_state_annual.csv, data/general_by_state_annual.csv   yearly averages
  data/education_by_state.csv, data/general_by_state.csv                 monthly (January and December used)
Writes <out dir>/paper_results.json and prints every figure the paper quotes.
Standard library only."""
import csv, json, math, os, statistics as st, sys
from collections import defaultdict

W, OUT = sys.argv[1:3]
os.makedirs(OUT, exist_ok=True)


def annual(path):
    m = defaultdict(dict)
    for r in csv.DictReader(open(path)):
        if r['sector'] == 'Combined' and int(r['months']) == 12:
            m[r['state']][int(r['year'])] = float(r['avg_index'])
    return m


def monthly(path):
    m = defaultdict(dict)
    for r in csv.DictReader(open(path)):
        if r['sector'] == 'Combined' and r['index']:
            m[r['state']][(int(r['year']), int(r['month']))] = float(r['index'])
    return m


def cagr(a, b, n): return ((b / a) ** (1 / n) - 1) * 100


def spearman(x, y):
    def ranks(v):
        order = sorted(range(len(v)), key=lambda i: v[i])
        r = [0.0] * len(v)
        i = 0
        while i < len(v):
            j = i
            while j + 1 < len(v) and v[order[j + 1]] == v[order[i]]:
                j += 1
            for k in range(i, j + 1):
                r[order[k]] = (i + j) / 2 + 1
            i = j + 1
        return r
    return pearson(ranks(x), ranks(y))


def pearson(x, y):
    mx, my = st.mean(x), st.mean(y)
    sxy = sum((a - mx) * (b - my) for a, b in zip(x, y))
    return sxy / math.sqrt(sum((a - mx) ** 2 for a in x) * sum((b - my) ** 2 for b in y))


E, G = annual(f'{W}/data/education_by_state_annual.csv'), annual(f'{W}/data/general_by_state_annual.csv')
Em, Gm = monthly(f'{W}/data/education_by_state.csv'), monthly(f'{W}/data/general_by_state.csv')
states = sorted(s for s in E if s != 'All India')
res = {'states': len(states)}

# 1. Baseline and alternative measures, per state
per = {}
for s in ['All India'] + states:
    e, g = E[s], G[s]
    per[s] = {
        'base': cagr(e[2013], e[2025], 12),
        'gen': cagr(g[2013], g[2025], 12),
        'dec_dec': cagr(Em[s][(2013, 12)], Em[s][(2025, 12)], 12),
        'jan_dec': cagr(Em[s][(2013, 1)], Em[s][(2025, 12)], 12 + 11 / 12),
        'w14_25': cagr(e[2014], e[2025], 11),
        'w13_24': cagr(e[2013], e[2024], 11),
        'w15_25': cagr(e[2015], e[2025], 10),
        'h1': cagr(e[2013], e[2019], 6),
        'h2': cagr(e[2019], e[2025], 6),
        'gen_h1': cagr(g[2013], g[2019], 6),
        'gen_h2': cagr(g[2019], g[2025], 6),
        'gen_dec_dec': cagr(Gm[s][(2013, 12)], Gm[s][(2025, 12)], 12),
    }
    p = per[s]
    p['real'] = ((1 + p['base'] / 100) / (1 + p['gen'] / 100) - 1) * 100
    # year-on-year changes of yearly averages, skipping any pair that touches an incomplete year
    yoy_e = [(e[y] / e[y - 1] - 1) * 100 for y in range(2014, 2026) if y in e and y - 1 in e]
    yoy_g = [(g[y] / g[y - 1] - 1) * 100 for y in range(2014, 2026) if y in g and y - 1 in g]
    p['sd_yoy'], p['sd_yoy_gen'], p['n_yoy'] = st.stdev(yoy_e), st.stdev(yoy_g), len(yoy_e)
    p['max_yoy'], p['min_yoy'] = max(yoy_e), min(yoy_e)
res['per_state'] = {s: {k: round(v, 3) for k, v in d.items()} for s, d in per.items()}


def col(k): return [per[s][k] for s in states]


# 2. Cross-state distribution
base, gen = col('base'), col('gen')
res['dist'] = {
    'edu_mean': st.mean(base), 'edu_median': st.median(base), 'edu_sd': st.stdev(base),
    'edu_min': min(base), 'edu_max': max(base),
    'gen_mean': st.mean(gen), 'gen_sd': st.stdev(gen), 'gen_min': min(gen), 'gen_max': max(gen),
    'corr_edu_gen': pearson(base, gen),
    'n_edu_above_gen': sum(b > g for b, g in zip(base, gen)),
    'real_min': min(col('real')), 'real_max': max(col('real')),
}

# 3. Robustness: how much each alternative moves a state's rate and its rank
alts = ['dec_dec', 'jan_dec', 'w14_25', 'w13_24', 'w15_25']
res['robust'] = {}
for a in alts:
    d = [abs(per[s][a] - per[s]['base']) for s in states]
    res['robust'][a] = {
        'all_india': per['All India'][a], 'mean_abs_diff': st.mean(d), 'max_abs_diff': max(d),
        'max_state': states[d.index(max(d))], 'spearman_vs_base': spearman(col(a), base),
        'max_rate': max(col(a)), 'min_rate': min(col(a)),
        'top3': [s for s, _ in sorted(((s, per[s][a]) for s in states), key=lambda t: -t[1])[:3]],
        'bottom3': [s for s, _ in sorted(((s, per[s][a]) for s in states), key=lambda t: t[1])[:3]],
    }

# 4. Persistence: do fast states in 2013-2019 stay fast in 2019-2025?
res['persist'] = {
    'spearman_h1_h2': spearman(col('h1'), col('h2')),
    'spearman_gen_h1_h2': spearman(col('gen_h1'), col('gen_h2')),
    'ai_h1': per['All India']['h1'], 'ai_h2': per['All India']['h2'],
    'n_faster_h2': sum(per[s]['h2'] > per[s]['h1'] for s in states),
}

# 5. Volatility: education vs general, year-on-year
res['vol'] = {
    'median_sd_edu': st.median(col('sd_yoy')), 'median_sd_gen': st.median(col('sd_yoy_gen')),
    'n_edu_more_volatile': sum(per[s]['sd_yoy'] > per[s]['sd_yoy_gen'] for s in states),
    'ai_sd_edu': per['All India']['sd_yoy'], 'ai_sd_gen': per['All India']['sd_yoy_gen'],
    'largest_single_year': max((per[s]['max_yoy'], s) for s in states),
}

# 6. All India year by year
ai_e, ai_g = E['All India'], G['All India']
res['ai_years'] = [[y, round((ai_e[y] / ai_e[y - 1] - 1) * 100, 2), round((ai_g[y] / ai_g[y - 1] - 1) * 100, 2)]
                   for y in range(2014, 2026)]
res['ai_years_edu_above'] = sum(e > g for _, e, g in res['ai_years'])

json.dump(res, open(f'{OUT}/paper_results.json', 'w'), indent=1, default=float)

r = lambda x: f'{x:.2f}'
print('Distribution', {k: (r(v) if isinstance(v, float) else v) for k, v in res['dist'].items()})
for a, d in res['robust'].items():
    print('Robust', a, {k: (r(v) if isinstance(v, float) else v) for k, v in d.items()})
print('Persist', {k: (r(v) if isinstance(v, float) else v) for k, v in res['persist'].items()})
print('Vol', {k: (r(v) if isinstance(v, float) else v) for k, v in res['vol'].items()})
print('AI years', res['ai_years'], 'edu above gen in', res['ai_years_edu_above'], 'of 12')
for s in ['All India'] + sorted(states, key=lambda s: -per[s]['base']):
    p = per[s]
    print(f"{s:<18} base {p['base']:.2f} gen {p['gen']:.2f} real {p['real']:+.2f} decdec {p['dec_dec']:.2f} "
          f"jandec {p['jan_dec']:.2f} 14-25 {p['w14_25']:.2f} 13-24 {p['w13_24']:.2f} h1 {p['h1']:.2f} h2 {p['h2']:.2f} "
          f"sd {p['sd_yoy']:.2f}/{p['sd_yoy_gen']:.2f} n{p['n_yoy']}")
