Nuberry education inflation study: data files
=============================================

Published by Nuberry (nuberry.in), a brand of NextGenOS Financial Services Private
Limited, AMFI-registered mutual fund distributor, ARN 367667.
Article: https://nuberry.in/blog/education-inflation-india-by-state/

You are free to use and quote these files with credit to "Nuberry (nuberry.in)" and a
link to the article. They are derived from official statistics published by the
Ministry of Statistics and Programme Implementation (MoSPI), Government of India.

These are past price changes, not a forecast. Nothing here is investment advice.


Source
------

MoSPI, Consumer Price Index, base 2012=100, monthly, from the eSankhyiki API
(https://esankhyiki.mospi.gov.in), downloaded November 2026:
  - Education sub-group (code 6.1.05) and General index
  - All India and the 22 states with sub-group indices
  - Rural, urban and combined
State-level sub-group indices start in January 2013. The 2012=100 series ends in
December 2025. The latest year comes from MoSPI's 2024=100 series, division 10
(Education services), rural and urban combined: November 2026, downloaded
December 2026.


Method
------

1. Average the 12 monthly index values of each calendar year. Years without all
   12 months are left out (some states have gaps in 2020, during the lockdown).
2. Yearly rate = (2025 average / 2013 average) ^ (1/12) - 1.
3. "Rs 1,00,000 in 2013 became" = 100000 x (2025 average / 2013 average).


Files
-----

nuberry-education-inflation-by-state-2013-2025.csv
  One row per state, All India first, then states from fastest to slowest.
  education_combined_pct_pa, education_urban_pct_pa, education_rural_pct_pa:
    average rise a year in the education index, 2013 to 2025, in percent.
  general_cpi_combined_pct_pa, general_cpi_urban_pct_pa, general_cpi_rural_pct_pa:
    the same for the general CPI.
  education_2025_vs_2024_pct: 2025 average over 2024 average.
  rs_100000_in_2013_became_rs_in_2025: rural and urban combined.
  education_yoy_2026-11_2024_base_pct: November 2026 over November 2025, 2024=100 series.

nuberry-education-index-by-state-2013-equals-100.csv
  The yearly average education index (rural and urban combined) for each state,
  rebased so 2013 = 100. Blank = year without all 12 months.


Notes
-----

- The index is an average across government and private institutions. It does not
  price study abroad, and premium private schools or professional colleges can rise
  much faster than their state's line.
- Urban and rural figures for some states rest on small samples and swing a lot
  from year to year. The combined figures are steadier.
- MoSPI publishes a separate Telangana series from January 2013, before the state
  was formed in June 2014. It is used as published.

Code: scripts/research/education-inflation/ in the public nuberry-web repository.
