---
title: "Education Inflation Across Indian States, 2013 to 2025: Evidence from the Consumer Price Index"
author:
  - "Akshay Kumar^[Nuberry (NextGenOS Financial Services Private Limited), Mumbai, India. akshay@nuberry.in. ORCID: 0009-0000-3364-7343.]"
date: "Working paper, November 2026"
abstract: |
  Household education planning in India commonly assumes that education costs rise 10 to 12 percent a year. We measure what the official Consumer Price Index (CPI) recorded. Using MoSPI's monthly CPI (base 2012=100) for the Education sub-group and the General index in the 22 states for which sub-group indices are published, we compute compound annual changes in calendar-year average indices from 2013 to 2025. Education prices rose 5.00 percent a year for India as a whole, close to the 4.89 percent rise in the general index. State rates range from 2.71 percent (Delhi) to 6.55 percent (Andhra Pradesh), a cross-state standard deviation of 0.89 percentage points against 0.37 for the general index. The ranking of states is stable to alternative endpoints and windows (Spearman correlations of 0.89 to 0.99 with the baseline), but it is not persistent across sub-periods: state ranks in 2013 to 2019 have a rank correlation of 0.15 with ranks in 2019 to 2025, and education inflation slowed in 20 of 22 states, from 6.03 to 3.98 percent a year nationally. Within education, tuition and other fees rose fastest (5.11 percent a year, 2014 to 2025). We argue that the gap between the CPI and planning assumptions reflects differences of concept, not error in either: the CPI measures price change for a fixed basket of education services, while planning figures combine price change with progression to costlier levels of education, a shift toward private provision and the specific institutions a family targets. State-level CPI rates are a defensible anchor for the price component of an education goal, but not a forecast.
keywords: "education inflation; consumer price index; India; regional price dispersion; household financial planning"
geometry: margin=1in
fontsize: 11pt
mainfont: DejaVu Serif
sansfont: DejaVu Sans
linestretch: 1.15
colorlinks: true
header-includes:
  - \usepackage{booktabs}
  - \usepackage{float}
  - \floatplacement{figure}{H}
  - \usepackage{caption}
  - \usepackage{needspace}
  - \usepackage{xurl}
  - \usepackage{etoolbox}
  - \AtBeginEnvironment{longtable}{\small}
  - \captionsetup{font=small}
---

**JEL classification:** E31, I22, D14, R19

**Keywords:** education inflation; consumer price index; India; regional price dispersion; household financial planning

**Disclosure.** The author is a director of NextGenOS Financial Services Private Limited, which operates Nuberry (nuberry.in) and is registered with AMFI as a mutual fund distributor (ARN 367667). The study uses only official price statistics and does not evaluate or recommend any financial product. A non-technical summary is published at <https://nuberry.in/blog/education-inflation-india-by-state/>.

# 1. Introduction

Saving for a child's education is one of the most common long-term goals of Indian households, and the rate at which education costs are assumed to rise is the single most consequential input to such a plan. Over an 18-year horizon, the difference between assuming 5 percent and 10 percent a year is a factor of about 2.3 in the target amount.

Financial planning material in India commonly uses 10 to 12 percent a year. A mutual fund house's investor education page states that multiple studies and media reports suggest education inflation of 10 to 12 percent annually (Kotak Mahindra Mutual Fund, 2026); a national business daily put it at around 11 to 12 percent (Business Standard, 2024); and planning calculators typically recommend 8 to 10 percent for most programmes and 10 to 12 percent for private, professional or overseas education (Finnovate, n.d.). Other sources that use MoSPI's index directly report figures closer to 5 percent (Down To Earth, n.d.; Tata Mutual Fund, n.d.).

This paper documents what the official index recorded, state by state. We are not aware of a published study that reports long-run education inflation for Indian states from the CPI sub-group indices, although MoSPI has published these indices monthly since 2013. We make three contributions. First, we report compound annual education inflation for 22 states and All India from 2013 to 2025, by sector, alongside the general index. Second, we test how sensitive these rates and the ranking of states are to the choice of endpoints and window, and whether states that saw fast education inflation in one period continued to do so in the next. Third, we set out why the official index and common planning assumptions measure different things.

# 2. Data

**Source.** We use the Consumer Price Index (base 2012=100) compiled by the National Statistics Office, Ministry of Statistics and Programme Implementation (MoSPI), retrieved through the eSankhyiki API in November 2026 (MoSPI, 2026a). The series is monthly and published for rural, urban and combined sectors.

**Series.** The Education sub-group (code 6.1.05, within the Miscellaneous group) and the General index. Within Education, MoSPI also publishes five All-India item indices: books and journals; stationery and photocopying; tuition and other fees; private tutor or coaching centre; and other educational expenses.

**Coverage.** Sub-group indices are available for All India and 22 states: Andhra Pradesh, Assam, Bihar, Chhattisgarh, Delhi, Gujarat, Haryana, Himachal Pradesh, Jammu and Kashmir, Jharkhand, Karnataka, Kerala, Madhya Pradesh, Maharashtra, Odisha, Punjab, Rajasthan, Tamil Nadu, Telangana, Uttar Pradesh, Uttarakhand and West Bengal. They are not available for Goa, the north-eastern states other than Assam, or the other union territories. State sub-group indices begin in January 2013; the 2012=100 series ends in December 2025. Item indices begin in January 2014 and are published for All India only.

**Gaps.** State indices are missing for some months of 2020, when price collection was suspended during the pandemic lockdown; the Reserve Bank of India's state-wise inflation tables note that state CPI data for April to July 2020 are unavailable (RBI, n.d.). We treat any calendar year without all 12 months as missing. This affects 2020 for every state and no other year.

**Telangana.** MoSPI publishes a separate Telangana series from January 2013, before the state was formed in June 2014. We use it as published; its values differ from Andhra Pradesh's throughout.

**Latest year.** MoSPI introduced a new series on base 2024=100 in February 2026, with 12 COICOP 2018 divisions and state-level indices (PIB, 2026). Index values start in January 2025, so year-on-year rates are available only from January 2026. We use this series only to report the latest year-on-year change (October 2026 over October 2025) for Education services (division 10), by state and, for All India, by level of education.

# 3. Method

For each state, sector and series we average the 12 monthly index values of each calendar year. The baseline rate is the compound annual change between the 2013 and 2025 averages:

$$ r = \left( \frac{\bar{I}_{2025}}{\bar{I}_{2013}} \right)^{1/12} - 1 $$

Calendar-year averages reduce the influence of single-month movements, including the concentration of fee revisions in the April to July academic-year start, which shows as a step in many state series. The difference between education and general inflation is reported as $(1 + r_{edu}) / (1 + r_{gen}) - 1$, the rate at which education prices rose relative to all prices.

**Robustness.** We recompute each state's rate with point-to-point endpoints (December 2013 to December 2025, and January 2013 to December 2025) and with shifted windows of annual averages (2014 to 2025, 2013 to 2024, 2015 to 2025). For each alternative we report the All-India rate, the mean and largest absolute change in state rates, and the Spearman rank correlation of state rates with the baseline.

**Persistence.** We split the window into 2013 to 2019 and 2019 to 2025 (six years each) and compute the Spearman correlation between state rates in the two halves.

**Volatility.** For each state we compute the standard deviation of year-on-year changes in annual averages, excluding pairs that involve 2020, for both the education and general series.

All calculations use the Python standard library. The scripts, and the derived data files, are public (see Data and code availability).

# 4. Results

## 4.1 Education inflation by state

Table 1 reports the baseline rates. For All India, the education index rose 5.00 percent a year from 2013 to 2025 and the general index 4.89 percent: over twelve years, education prices rose only 0.11 percentage points a year faster than prices overall. Expressed in money, education costs of Rs 1,00,000 at 2013 prices corresponded to about Rs 1,79,600 in 2025.

The cross-state spread is wide. The fastest-rising states were Andhra Pradesh (6.55 percent), Telangana (6.45) and Tamil Nadu (5.83); the slowest were Delhi (2.71), Maharashtra (3.65) and Chhattisgarh (3.88). The cross-state standard deviation of education inflation is 0.89 percentage points, 2.4 times that of general inflation (0.37). Education inflation exceeded general inflation in 12 of 22 states. Relative to all prices, education became more expensive by up to 1.44 percent a year (Andhra Pradesh) and cheaper by up to 1.21 percent a year (Delhi). Across states, education and general inflation are positively but imperfectly correlated (Pearson 0.67).

No state's education index rose by more than 6.55 percent a year over the period. Rates for urban and rural sectors are reported in Table 1 for completeness; at the state level these rest on smaller samples and are noisier than the combined series. For All India, rural education prices rose slightly faster (5.13 percent) than urban ones (4.91).

\needspace{34\baselineskip}
**Table 1.** Average annual change (%) in the CPI Education sub-group and General index, calendar-year averages, 2013 to 2025. Rural and urban combined unless stated. "Difference" is education relative to general inflation. The last column is the year-on-year change in Education services on the 2024=100 series.

{{T1}}

Source: MoSPI CPI (base 2012=100 and 2024=100). Author's calculations.

![Average annual change in the CPI Education sub-group and General index by state, 2013 to 2025 (calendar-year averages, rural and urban combined). Source: MoSPI; author's calculations.](fig1.pdf){width=92%}

## 4.2 Over time

Figure 2 shows the year-on-year change in the All-India annual averages. Education inflation exceeded general inflation in every year from 2014 to 2019, fell below it in every year from 2020 to 2024, and exceeded it again in 2025 (3.81 against 2.20 percent): 7 of 12 years in all. The 2020 to 2022 period, when schools were closed or partly closed, coincides with the lowest education inflation in the sample (2.63 percent in 2021).

Education inflation also slowed over the window. Nationally it averaged 6.03 percent a year in 2013 to 2019 and 3.98 percent in 2019 to 2025. Only two states, Telangana (5.75 to 7.15) and Uttarakhand (4.18 to 4.35), saw faster education inflation in the second half.

![All India: year-on-year change (%) in calendar-year average CPI, Education sub-group and General index. Source: MoSPI; author's calculations.](fig2.pdf){width=92%}

## 4.3 Components and levels

Among the five education items, tuition and other fees rose fastest, at 5.11 percent a year from 2014 to 2025 (Table 2). Private tuition and coaching rose 4.28 percent, and books, stationery and other expenses about 4.1 percent each. On the 2024=100 series, education services rose 4.02 percent in the year to October 2026; by level, early childhood and primary education rose 4.92 percent, secondary 4.37 percent and higher education 3.62 percent (Table 3).

\needspace{14\baselineskip}
**Table 2.** Average annual change in All-India education item indices, 2014 to 2025 (calendar-year averages).

{{T3}}

\needspace{14\baselineskip}
**Table 3.** Year-on-year change in Education services by level, All India, 2024=100 series.

{{T4}}

## 4.4 Robustness

The level and ranking of state rates are insensitive to how the window is measured (Table 4). Point-to-point endpoints change the All-India rate by at most 0.18 percentage points and state rates by 0.10 to 0.19 percentage points on average, with rank correlations of 0.98 to 0.99. Shifting the window by a year changes state rates by 0.15 to 0.19 points on average (rank correlations 0.96 and 0.99). Starting in 2015 has the largest effect, lowering the All-India rate to 4.61 percent and Karnataka's by 1.01 points, because Karnataka's index rose steeply in 2013 to 2015; the rank correlation remains 0.89. Andhra Pradesh and Telangana are the two fastest states, and Delhi the slowest, under every measure; Maharashtra and Chhattisgarh are always among the bottom three.

\needspace{24\baselineskip}
**Table 4.** Sensitivity of education inflation (%) to endpoints and window, 22 states plus All India, rural and urban combined. "Mean change" and "Max change" are absolute differences from the baseline state rates, in percentage points. "Rank corr." is the Spearman correlation of state rates with the baseline. HP: Himachal Pradesh.

{{T2}}

## 4.5 Persistence and volatility

Ranks are stable to measurement but not over time. The Spearman correlation between state education inflation in 2013 to 2019 and in 2019 to 2025 is 0.15; for the general index it is 0.12. A state's education inflation in one six-year period therefore says little about its rate in the next. Andhra Pradesh, for example, ranked first in 2013 to 2019 (8.38 percent) but rose 4.74 percent a year in 2019 to 2025, while Telangana moved from 5.75 to 7.15 percent.

Education prices are also somewhat more volatile than prices overall at the state level. The median standard deviation of annual changes is 2.00 percentage points for education against 1.76 for the general index, and education is the more volatile series in 12 of 22 states. Single-year movements can be large: Himachal Pradesh's education index rose 13.96 percent between the 2018 and 2019 annual averages. At the All-India level, volatility is similar for the two series (1.42 and 1.41).

# 5. Why the CPI and planning assumptions differ

The official rates are about half the 10 to 12 percent commonly used in planning. We do not read this as evidence that planning figures are wrong, nor that the CPI understates education costs. The two measure different things.

**Price change at fixed quality versus cost growth along a path.** A price index tracks the price of a defined service over time: broadly, the fee for the same course at the same kind of institution. A family's education spending also rises because the child moves from pre-school to school to college, each costlier than the last. A planning figure that projects a school fee today to a college fee in 15 years combines price change with this progression; the CPI, by design, includes only the first.

**Composition.** A family that moves a child from a government to a private institution, or chooses a costlier institution at the next level, faces a large increase in spending that a fixed-weight price index does not record as inflation. To the extent households have shifted toward private provision over the period, their experienced cost growth will exceed the index. CPI weights on base 2012 come from consumption patterns of 2011 to 2012.

**Coverage and representativeness.** The index averages across government and private institutions and across fee levels. Evidence on fee increases at specific urban private schools, such as reported increases of 10 to 12 percent a year at schools in five large cities (1 Finance, n.d.), describes a segment, not the average. Study abroad is not priced, and costs of professional programmes and entrance coaching are not separately identified.

**Sampling.** MoSPI cautions that state-level item indices may have been compiled from thin samples of price quotations (MoSPI, 2026a). State sub-group indices aggregate a small number of such items, and the volatility of some state rural and urban series is consistent with this.

For planning, the implication is a decomposition rather than a single number: a price component, for which the state's CPI education rate is a defensible anchor; a progression component, which depends on the levels of education being planned for; and a premium component, for private, professional or overseas education, chosen deliberately. Our persistence result adds a caution: a state's past rate is a reasonable anchor for the price component, not a forecast of it.

# 6. Limitations

The analysis covers only states with published sub-group indices, and 12 years. The 2012=100 weights may not reflect current spending patterns. We do not observe fees at specific institutions or levels before 2026, so we cannot separate school from higher-education inflation over the long window. Urban and rural state series rest on small samples. The 2024=100 series is too short for long-run rates, and we do not chain the two series. All results describe past price changes and are not forecasts.

# 7. Conclusion

From 2013 to 2025, the official education price index rose 5.00 percent a year in India, in line with prices overall, with state rates between 2.71 and 6.55 percent. Rankings of states are robust to measurement choices, but they do not persist from one six-year period to the next, and education inflation slowed in almost every state over the window. Commonly used planning rates of 10 to 12 percent are better understood as combining price change with progression to costlier education and deliberate buffers than as estimates of education inflation itself.

# Data and code availability

The derived data (annual rates by state and sector, and education indices rebased to 2013=100) and the analysis scripts are available at Zenodo: <https://doi.org/10.5281/zenodo.24601339>. Scripts are also in the public repository github.com/Taru-Money/nuberry-web (scripts/research/education-inflation). The underlying indices are published by MoSPI.

# References

1 Finance. (n.d.). Schooling a child in India costs far more than most families plan for. <https://1finance.co.in/1f-dashboard/?p=7440>

Business Standard. (2024, February 15). How to beat education inflation and build a large-enough college fund. <https://www.business-standard.com/finance/personal-finance/how-to-beat-education-inflation-and-have-a-large-enough-college-fund-124021500475_1.html>

Down To Earth. (n.d.). Rising education cost is a quieter and more consequential form of inflation that India is overlooking. <https://www.downtoearth.org.in/governance/rising-education-cost-is-a-quieter-and-more-consequential-form-of-inflation-that-india-is-overlooking>

Finnovate. (n.d.). Child education plan calculator. <https://www.finnovate.in/child-education-plan-calculator>

Kotak Mahindra Mutual Fund. (2026, February 12). Education inflation in India: Rising costs. <https://www.kotakmf.com/Information/blogs/education-inflation-india-rising-costs>

MoSPI. (2026a). Consumer Price Index, eSankhyiki portal and API. Ministry of Statistics and Programme Implementation, Government of India. <https://esankhyiki.mospi.gov.in/macroindicators?product=cpi>

PIB. (2026, February 12). Consumer Price Index, base 2024=100: release for January 2026. Press Information Bureau, Government of India. <https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/feb/doc2026212787501.pdf>

RBI. (n.d.). Handbook of Statistics on Indian States: state-wise inflation based on CPI (combined). Reserve Bank of India. <https://rbi.org.in/scriptS/PublicationsView.aspx?id=23559>

Tata Mutual Fund. (n.d.). Education inflation: How to plan for rising education costs through mutual funds. <https://www.tatamutualfund.com/blogs/education-inflation-how-plan-rising-education-costs-through-mutual-funds>
