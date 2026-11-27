"""Figures for the working paper. Usage: python3 paper_figures.py <out dir with paper_results.json>"""
import json, sys
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

OUT = sys.argv[1]
R = json.load(open(f'{OUT}/paper_results.json'))
P = R['per_state']
plt.rcParams.update({'font.family': 'DejaVu Sans', 'font.size': 9, 'axes.spines.top': False, 'axes.spines.right': False})

# Figure 1: education vs general, by state, 2013 to 2025
states = sorted((s for s in P if s != 'All India'), key=lambda s: P[s]['base'])
names = states + ['All India']
fig, ax = plt.subplots(figsize=(6.3, 5.6))
for i, s in enumerate(names):
    e, g = P[s]['base'], P[s]['gen']
    ax.plot([g, e], [i, i], color='#bbbbbb', lw=1.2, zorder=1)
    ax.scatter(g, i, s=34, facecolor='white', edgecolor='#444444', lw=1.3, zorder=2)
    ax.scatter(e, i, s=38, color='#b3124a' if s != 'All India' else '#2b1a4a', zorder=3)
ax.set_yticks(range(len(names)), names)
ax.get_yticklabels()[-1].set_fontweight('bold')
ax.set_xlabel('Average annual change, %, 2013 to 2025 (calendar-year averages)')
ax.set_xlim(2, 7.2)
ax.grid(axis='x', color='#eeeeee')
ax.scatter([], [], color='#b3124a', label='CPI Education sub-group')
ax.scatter([], [], facecolor='white', edgecolor='#444444', label='CPI General index')
ax.legend(loc='lower right', frameon=False)
fig.tight_layout(); fig.savefig(f'{OUT}/fig1.pdf'); plt.close(fig)

# Figure 2: All India, year-on-year change of calendar-year averages
yrs = [y for y, _, _ in R['ai_years']]
fig, ax = plt.subplots(figsize=(6.3, 2.8))
ax.plot(yrs, [e for _, e, _ in R['ai_years']], marker='o', color='#b3124a', label='Education')
ax.plot(yrs, [g for _, _, g in R['ai_years']], marker='o', mfc='white', color='#444444', label='General')
ax.set_ylabel('% change on previous year')
ax.set_xticks(yrs)
ax.grid(axis='y', color='#eeeeee')
ax.legend(frameon=False)
fig.tight_layout(); fig.savefig(f'{OUT}/fig2.pdf'); plt.close(fig)
print('ok')
