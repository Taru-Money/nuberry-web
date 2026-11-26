# Education inflation by state: analysis scripts

These produce `src/data/eduInflation.json` and the files in `public/data/education-inflation-study/`
for `/blog/education-inflation-india-by-state/`. Python 3, standard library only.

Order:

1. `fetch_mospi.py <work dir> [year] [month]`: downloads CPI (base 2012=100) from MoSPI's eSankhyiki
   API into `<work dir>/data/` (monthly files plus `*_annual.csv` yearly averages), and the latest
   month of the 2024=100 series for Education. The API allows 100 rows a page and rate-limits bursts,
   so a full run takes several minutes. Defaults to October 2026 for the latest month.
2. `analyze.py <work dir> <repo root>`: prints every figure the article uses and writes the JSON and
   download CSVs.

Raw downloads are not committed: run step 1 to regenerate them. MoSPI's data is official statistics;
we ship our derived rates and an index rebased to 2013, and link to the source.

The November 2026 build pulled the same API endpoints from a browser session (the build machine
could not reach `api.mospi.gov.in`) and cross-checked: the browser and `analyze.py` gave identical
rates for every state.

To refresh: when MoSPI publishes a new month on the 2024=100 series, rerun both steps with that
year and month, then update the "latest year" figures in the article copy in `src/data/blogs.js`.
