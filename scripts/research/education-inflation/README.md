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

To refresh each month: the 2012=100 series ended in December 2025, so only the "last 12 months"
figures change. When MoSPI publishes a new month on the 2024=100 series (around the 12th):

1. `fetch_mospi.py <work dir> <year> <month> --latest-only` (one small query, a few seconds).
2. `refresh_latest.py <work dir> <repo root>`: updates the latest column, the by-level figures and
   `latest_month` in `src/data/eduInflation.json`, and the last column of the download CSV. It prints
   every changed figure.
3. Update the article copy in `src/data/blogs.js` (subtitle, meta description, key facts, table
   column, the "last 12 months" section and FAQ, `temporalCoverage`, `dateModified`) and the column
   note in `public/data/education-inflation-study/README.txt`.

The December 2026 refresh (November 2026 data) pulled the latest month from a browser session, as
before, and wrote `data/education_2024_series_latest.csv` in the same format.
