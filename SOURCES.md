# Sources

Where every figure in the app comes from. This file is generated from the app itself: run `node tools/make-sources.js` after changing the data.

## The standard banana

| Figure | Value | Source |
|---|---|---|
| Weight, peeled | 118 g | [USDA data at MyFoodData](https://tools.myfooddata.com/nutrition-facts/173944/wt5) |
| Weight, peel on | 184 g | Peel is 36% of the whole: [ReFED, from USDA data](https://assets.refed.org/files/downloads/refed-u-s-grocery-retail-food-inedible-parts-factors.pdf) |
| Length | 19 cm | Middle of the medium size, 7 to 7⅞ inches: [USDA data at MyFoodData](https://tools.myfooddata.com/nutrition-facts/173944/wt5) |
| Width | 3.5 cm | Within the 34 to 39 mm [measured on dessert bananas](https://managementjournal.usamv.ro/pdf/vol.24_4/Art32.pdf) |
| Area of one peel | 175 cm² | Middle of a [published estimate](https://bananatower.com/banana/surface-area) of 150 to 200 cm² |
| One banana as a smoothie | 124 ml | From [225 g to a cup of mashed banana](https://www.recipal.com/ingredients/2252-nutrition-facts-calories-protein-carbs-fat-bananas-raw) |

## The price of a banana

| Years | Source |
|---|---|
| 1980 on | [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000711211) |
| 1965, 1969 to 1977 | US Census Bureau, Statistical Abstract of the United States, [1977](https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf) and [1978](https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf) |
| Other years, 1939 to 1979 | Worked out from the [banana price index](https://www.in2013dollars.com/Bananas/price-inflation/1950), good to about 10% |
| 1920 to 1938 | Estimated from [New York prices](https://fred.stlouisfed.org/data/M04037US35620M263NNBR), National Bureau of Economic Research |

## Prices over time


### Learning and living

- **Private college tuition** (1920 to 2026, 107 figures). One private university, shown because it publishes a tuition for every year of the century. Sources: [University of Rochester](https://www.sas.rochester.edu/his/sites/campus-history/tuition.htm).
- **Public college tuition** (1963 to 2023, 57 figures). US average for in-state tuition and required fees. Sources: [National Center for Education Statistics](https://nces.ed.gov/programs/digest/d24/tables/dt24_330.10.asp).
- **New house** (1963 to 2025, 63 figures). Median sales price of new houses sold in the US. Houses have also grown over the period. Sources: [US Census Bureau and HUD](https://fred.stlouisfed.org/data/MSPNHSUSA).
- **Calculus textbook** (1953 to 2026, 61 figures). Bought new. Two real prices, Thomas in 1953 ($8.50) and Stewart in 2003 (about $130). Every other year is the 2003 price moved by the official index for school and college books, so it is an estimate. Sources: [Mathematical Gazette](https://www.cambridge.org/core/journals/mathematical-gazette/article/abs/calculus-and-analytic-geometry-by-gb-thomas-2nd-edition-pp-xi-731-850-1953-addisonwesley-press-cambridge-mass/776134D62019E4047D7457E6E0F1310F); [a 2004 congressional hearing](https://www.govinfo.gov/content/pkg/CHRG-108hhrg94936/html/CHRG-108hhrg94936.htm); [textbook price index](https://www.in2013dollars.com/Educational-books-and-supplies/price-inflation/1967).
- **Studio apartment, a month** (1940 to 2025, 23 figures). Median US rent with utilities for a home with no separate bedroom, from 2015. Earlier years are the median for all rentals, scaled down to 83% of it, the studio share in 2015. Sources: [US Census Bureau, by number of bedrooms](https://www2.census.gov/programs-surveys/acs/summary_file/); [Census of Housing](https://www2.census.gov/programs-surveys/decennial/tables/time-series/coh-grossrents/grossrents-unadj.txt).
- **Hour at minimum wage** (1939 to 2026, 88 figures). The federal rate in force on July 1 of each year. Many states now set a higher one. Sources: [US Department of Labor](https://www.dol.gov/agencies/whd/minimum-wage/history/chart).

### Getting about

- **New car** (1920 to 2026, 94 figures). Two measures. Up to 1957 it is the factory’s wholesale price, before the dealer’s share; from 1967 it is what buyers paid. Few cars were made for sale from 1942 to 1945. Sources: [Historical Statistics of the United States](https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chQ.pdf); [US Bureau of Economic Analysis figures](https://truedrivingcost.com/articles/average-new-car-price-over-time).
- **Horse** (1920 to 2017, 44 figures). Average value of a horse on a US farm each January, with mules counted in from 1951. The government stopped valuing farm horses each year after 1960, once tractors had replaced them. 1997 and 1998 come from a one-off USDA survey of horses sold, mostly riding and racing animals, and 2017 is a going price for a riding horse, so they are a different kind of horse. Sources: [Historical Statistics of the United States](https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chK.pdf); [US Department of Agriculture](https://esmis.nal.usda.gov/publication/meat-animals-production-disposition-and-income); [USDA equine survey](https://esmis.nal.usda.gov/sites/default/release-files/cz30ps676/mc87pt708/9593tz458/equi1999.txt); [University of Maine figure, via Horses Only](https://horsesonly.com/horse-industry/).
- **Tractor** (1935 to 2014, 80 figures). What US farmers paid for a 50 to 59 horsepower tractor, a modest one today. Before 1959 it is estimated from the next size USDA priced, 30 to 39 horsepower. USDA stopped listing tractor prices after 2014. Sources: [USDA prices paid by farmers, 1935 to 1960](https://esmis.nal.usda.gov/sites/default/release-files/pg15bd90t/sn00b2032/n583xz17v/frmexpeninc_Prices_Paid_by_Farmers_for_Commodities_and_Services__1910-60.pdf); [USDA annual summaries](https://esmis.nal.usda.gov/publication/agricultural-prices-summary); [USDA Agricultural Prices](https://esmis.nal.usda.gov/publication/agricultural-prices).
- **Train, New York to Boston** (1920 to 2010, 76 figures). Mostly an estimate: 231 miles at the average US rail fare per mile. 1971 is Amtrak’s real fare. Fares on this busy route now run well above that average, and the figures found stop in 2010. Sources: [Historical Statistics of the United States](https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-chQ.pdf); [US Bureau of Transportation Statistics](https://www.bts.gov/archive/publications/national_transportation_statistics/2012/table_03_20); [Boston Uncovered](https://bostonuncovered.com/cheap-amtrak-tickets-boston-nyc/).
- **Flight, New York to San Francisco** (1996 to 2026, 31 figures). Average fare paid one way, all airports in both areas. 2026 covers the first half of the year. Sources: [US Department of Transportation](https://data.transportation.gov/Aviation/Consumer-Airfare-Report-Table-1-Top-1-000-Contiguo/4f3n-jbg2).
- **Subway ride, New York** (1920 to 2026, 107 figures). The base fare at the end of each year. It was a nickel from 1904 to 1948. Sources: [6sqft](https://www.6sqft.com/all-the-mta-fare-hikes-over-the-last-100-years-plus-a-video-of-when-it-cost-just-15-cents/); [CBS News](https://www.cbsnews.com/newyork/news/mta-fare-hikes-nyc-subway-ride-cost-2026).
- **Gallon of gasoline** (1929 to 2025, 97 figures). Leaded regular until 1975, unleaded regular after. Taxes included. Sources: [US Department of Energy](https://afdc.energy.gov/data/widgets/10641).

### Bills

- **Electricity, a month** (1920 to 2024, 70 figures). The average home’s actual bill. Homes use far more than they did: about 28 kWh a month in 1920 and 863 in 2024. Sources: [Historical Statistics of the United States](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p2-chS.pdf); [Statistical Abstract](https://www2.census.gov/library/publications/2011/compendia/statab/131ed/tables/12s0952.pdf); [US Energy Information Administration](https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf).
- **Home phone, a month** (1940 to 2007, 68 figures). Unlimited local calls on a home line, long distance extra. From 1986 the figure also counts taxes and wiring, which adds about $1.50. The FCC table found stops in 2007. Sources: [Columbia Business School](https://business.columbia.edu/sites/default/files-efs/imce-uploads/CITI/Articles/Pricing%20of%20Telephone%20Services.pdf); [FCC](https://docs.fcc.gov/public/attachments/DOC-284934A1.pdf).
- **Cell phone, a month** (1987 to 2025, 23 figures). The industry’s average for one line, service only, phone not included. Nothing comparable was found for 2011 to 2024. Sources: [Statistical Abstract](https://www2.census.gov/library/publications/2011/compendia/statab/131ed/tables/12s1149.pdf); [Statista](https://statista.com/statistics/185866/average-monthly-mobile-wireless-bill-in-the-united-states-since-june-1988); [Light Reading](https://lightreading.com/wireless/inflation-mostly-skipped-the-wireless-bill).
- **Home internet, a month** (2001 to 2026, 7 figures). Broadband, not dial-up. Seven snapshots from different surveys, joined by straight lines. Speeds are many times faster now. Sources: [Engadget](https://engadget.com/2311774/home-internet-2001-vs-2026-cost/); [Pew Research Center, 2006](https://www.pewresearch.org/internet/2006/05/28/part-1-broadband-adoption-in-the-united-states/markdown); [Pew, 2009](https://www.pewresearch.org/internet/2009/06/17/connections-costs-and-choices/markdown); [Consumer Reports](https://www.consumerreports.org/media-room/press-releases/2022/11/consumer-reports-investigation-into-broadband-finds-consumers-saddled-with-confusing-bills-high-prices-and-lack-of-competitive-choices).

### Groceries

- **Pound of bread** (1920 to 2026, 105 figures). Shelf prices in US cities. Figures to 1977 are yearly averages from Census Bureau tables, and later ones are the July price each year. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000702111); [Historical Statistics of the United States, to 1970](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chE.pdf); [1977 Statistical Abstract](https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf); [1978 Statistical Abstract](https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf).
- **Pound of peanut butter** (1984 to 2017, 34 figures). US city average, July of each year. The Bureau of Labor Statistics stopped publishing it after 2017. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000716141).
- **Dozen eggs** (1920 to 2026, 105 figures). Shelf prices in US cities. Figures to 1977 are yearly averages from Census Bureau tables, and later ones are the July price each year. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000708111); [Historical Statistics of the United States, to 1970](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chE.pdf); [1977 Statistical Abstract](https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf); [1978 Statistical Abstract](https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf).
- **Gallon of milk** (1920 to 2026, 90 figures). Shelf prices in US cities. Figures to 1977 are yearly averages from Census Bureau tables, and later ones are the July price each year. Before 1978 it is twice the half-gallon price, delivered to the door until 1970 and from a store after that. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000709112); [Historical Statistics of the United States, to 1970](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chE.pdf); [1977 Statistical Abstract](https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf); [1978 Statistical Abstract](https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf).
- **Pound of ground coffee** (1920 to 2026, 101 figures). Shelf prices in US cities. Figures to 1977 are yearly averages from Census Bureau tables, and later ones are the July price each year. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000717311); [Historical Statistics of the United States, to 1970](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chE.pdf); [1977 Statistical Abstract](https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf); [1978 Statistical Abstract](https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf).
- **Pound of ground beef** (1965 to 2026, 53 figures). Shelf prices in US cities. Figures to 1977 are yearly averages from Census Bureau tables, and later ones are the July price each year. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000703112); [Historical Statistics of the United States, to 1970](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chE.pdf); [1977 Statistical Abstract](https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf); [1978 Statistical Abstract](https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf).
- **Pound of chicken** (1935 to 2026, 92 figures). Whole chicken in US stores. Published prices from 1969, plus 1960 and 1965; the other years back to 1935 are worked out from a poultry price index and are good to about 10%. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000706111); [Historical Statistics of the United States, to 1970](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chE.pdf); [1977 Statistical Abstract](https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf); [1978 Statistical Abstract](https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf); [National Chicken Council](https://www.nationalchickencouncil.org/?p=7455); [poultry price index](https://officialdata.org/Poultry/price-inflation).

### Fruit

- **Apple** (1939 to 2026, 88 figures). Published by the pound, counted here as two and a half medium apples to the pound. Published US average prices for 1965, 1969 to 1977 and 1980 to 2016, Red Delicious in the later span. The other years are worked out from the apple price index, which starts in 1939, and are good to about 15%. Sources: [apple price index and US average prices](https://www.in2013dollars.com/apples/price-inflation); [Historical Statistics of the United States, to 1970](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chE.pdf); [1977 Statistical Abstract](https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf); [1978 Statistical Abstract](https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf).
- **Orange** (1920 to 2026, 104 figures). One twelfth of the price of a dozen until 1977. From 1980 it is the March price of navel oranges by the pound, counted as 2.7 oranges to the pound. Sources: [Historical Statistics of the United States, to 1970](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chE.pdf); [1977 Statistical Abstract](https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf); [1978 Statistical Abstract](https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf); [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000711311).
- **Lemon** (1980 to 2026, 45 figures). US city average, July of each year. Published by the pound, counted as 4.2 lemons to the pound. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000711412).
- **Grapefruit** (1980 to 2026, 43 figures). US city average, March of each year. Published by the pound, counted as one grapefruit to the pound. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000711411).
- **Grape** (1980 to 2021, 42 figures). Thompson seedless, US city average, July of each year. Published by the pound, counted as 90 grapes to the pound. The figures stop in 2021. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000711417).
- **Strawberry** (1980 to 2026, 47 figures). US city average, May of each year. Published for a 12-ounce pint, counted as 28 medium berries. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000711415).
- **Watermelon, whole** (1920 to 2025, 83 figures). A 14-pound melon, the average sold in 2025. Shop prices from 2016. Before that they are estimated from California farm prices, taking the shop price as 2.65 times the farm price, as it was in 1973, so read them as rough. Sources: [farm prices](https://corpora.tika.apache.org/base/docs/govdocs1/122/122609.pdf); [National Watermelon Promotion Board](https://www.watermelon.org/wp-content/uploads/2026/03/State-of-the-Category-Baseline-Study-Final.pdf); [USDA shop prices](https://ers.usda.gov/data-products/charts-of-note/115603).

### Commodities

- **Ounce of gold** (1920 to 2026, 107 figures). Average for the year, per troy ounce. The US government held the price at $35 from 1934 to 1967. Sources: [MeltValue, using MeasuringWorth before 1970](https://meltvalue.com/gold-price-by-year.md).
- **Ounce of silver** (1920 to 2026, 107 figures). Average for the year, per troy ounce. Sources: [MeltValue](https://meltvalue.com/silver-price-by-year.md).
- **One-carat diamond** (1971 to 2015, 4 figures). Only four prices found, all for top-grade stones between dealers, so read this as four snapshots and not a trend. The 1980 price was the top of an investment bubble. Ordinary one-carat stones cost far less. Sources: [Gemological Institute of America](https://www.gia.edu/dam/migrated-assets/docs/doc1/An-Economic-Review-of-the-Past-Decade-in-Diamonds.pdf); [Statista, as quoted by Zap](https://www.zap-store.com/diamond-cost-over-time/).
- **Barrel of crude oil** (1920 to 2025, 106 figures). Average price at the well for US crude. Sources: [US Energy Information Administration](https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=F000000__3&f=A).

### Small pleasures

- **Movie ticket** (1933 to 2025, 58 figures). US average across all tickets, matinees and children included. Sources: [theater owners’ figures, to 1980](https://www.davemanuel.com/movie-ticket-prices-by-year.php); [The Numbers, from 1995](https://www.the-numbers.com/market/1964/summary).

### Health

- **Doctor visit** (1935 to 2026, 92 figures). The full bill for a primary care visit, not the copay. Two years are known: $4.31 in 1966 and a median of $64 in 2004. The rest are worked out from the official index of doctors’ fees. Sources: [Historical Statistics of the United States](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chB.pdf); [a price index of physicians’ services](https://www.in2013dollars.com/Physicians%27-services/price-inflation/1947); [Medical Economics, by way of NBER](https://www.nber.org/chapters/c3528.pdf); [Medical Expenditure Panel Survey](https://meps.ahrq.gov/data_files/publications/st166/stat166.shtml).
- **Day in hospital** (1946 to 2024, 62 figures). What a day of care costs the hospital, from the American Hospital Association, not what the patient is billed. From 1975 the figures also adjust for outpatients. Sources: [Historical Statistics of the United States](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chB.pdf); [Statistical Abstract](https://www2.census.gov/library/publications/1992/compendia/statab/112ed/1992-02.pdf); [KFF](https://www.kff.org/health-costs/state-indicator/expenses-per-inpatient-day/).
- **Prescription** (1981 to 2010, 18 figures). Average retail price of one filled prescription, brand and generic together, before insurance. The figures found run from 1981 to 2010. Sources: [CMS](https://www.cms.gov/files/document/hcfr-14-1-91pdf); [KFF](https://www.kff.org/wp-content/uploads/2000/06/3019-prescription-drug-trends-a-chartbook.pdf); [Statistical Abstract](https://www2.census.gov/library/publications/2011/compendia/statab/131ed/tables/12s0159.pdf).
- **Bottle of aspirin** (1941 to 2012, 10 figures). Ten advertised prices from different brands, so read them as snapshots. The 1941 bottle was a 9¢ bargain with no brand given, and 1969, 1975 and 1987 are buffered or combined tablets. The 2012 bottle held 120 and is scaled to 100. Sources: [The Awl](https://www.theawl.com/?p=60858).

### Services

- **Haircut** (1966 to 2026, 30 figures). US average, before the tip. $1.95 in 1966 and about $40 in 2020 are reported prices. The other years from 1997 are the 2020 price moved by the official haircut index. Nothing was found for 1967 to 1996. Sources: [History Facts, for 1966](https://historyfacts.com/arts-culture/article/1960s-by-the-numbers/); [a 2020 salon survey](https://youprobablyneedahaircut.com/?p=28422); [haircut price index](https://www.in2013dollars.com/Haircuts-and-other-personal-care-services/price-inflation/1999).
- **Taxi ride, New York** (1948 to 2026, 79 figures). Worked out from the official meter rates for three miles and three minutes of waiting, before tip and surcharges. The fare holds steady between rate changes, so the line dips when bananas rise. Sources: [The Awl](https://www.theawl.com/?p=67468); [Taxi and Limousine Commission](https://www.nyc.gov/site/tlc/passengers/taxi-fare.page).
- **Day of house cleaning** (1920 to 2025, 77 figures). What a full-time cleaner is paid for one day, not what an agency charges. Domestic workers until 1970, a year’s pay divided by 260. From 2000 it is median weekly pay of maids and housekeepers divided by 5. Sources: [Historical Statistics of the United States](https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chD.pdf); [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/LEU0254547800A).

### Small pleasures

- **Six-pack of beer** (1952 to 2026, 75 figures). Six 12-ounce cans at the store. Average prices from 1995, July of each year. Before that they are worked out from the official beer price index. Sources: [US Bureau of Labor Statistics](https://fred.stlouisfed.org/data/APU0000720111); [Cheapism, from the beer price index](https://www.cheapism.com/price-of-beer/).
- **Pack of cigarettes** (1954 to 2019, 66 figures). US average for a pack of 20, taxes included, each November from 1970 to 2019. 1954 to 1969 come from a news compilation. Sources: [CDC, the Tax Burden on Tobacco](https://datahub.io/core/us-cigarette-sales); [24/7 Wall St.](https://finance.yahoo.com/news/price-pack-cigarettes-were-born-195150077.html).
- **Newspaper** (1949 to 2019, 36 figures). Newsstand price in New York at the end of each year. No sourced price was found for 1970 to 1998, or after 2019. Sources: [Time](https://content.time.com/time/magazine/article/0,9171,856513,00.html); [Wikipedia, the 1963 strike](https://en.wikipedia.org/wiki/1962%E2%80%931963_New_York_City_newspaper_strike); [MediaPost](https://www.mediapost.com/publications/article/14918/nyt-goes-to-a-buck.html); [NBC News](https://www.nbcnews.com/news/amp/wbna25816913); [Adweek](https://www.adweek.com/digital/did-you-notice-the-new-york-times-price-increase/); [Nieman Lab](https://www.niemanlab.org/2019/01/newspapers-cost-more-than-twice-as-much-today-as-they-did-a-decade-ago-and-that-was-a-smart-move-by-publishers/).
- **Baseball ticket** (1920 to 2023, 54 figures). League average for an ordinary seat. EH.net covers 1920 to 2002, Team Marketing Report 2007 to 2021 and Statista 2023. The two reports count seats a little differently. Sources: [EH.net, the economic history site](https://eh.net/encyclopedia/the-economic-history-of-major-league-baseball/); [Team Marketing Report](https://twinstrivia.com/wp-content/uploads/2013/02/2015-MLB-TMR-fan-cost-index.pdf); [Statista](https://www.statista.com/statistics/193426/average-ticket-price-in-the-mlb-since-2006/).
- **Theme park, one day** (1971 to 2026, 51 figures). Adult one-day admission on July 1, Magic Kingdom where parks differ. Rides cost extra until 1982. Since 2016 the price depends on the date, and this is the cheapest day: in 2026 the dearest was $209. Sources: [AllEars](https://allears.net/walt-disney-world/wdw-planning/wdw-ticket-increase-guide); [TouringPlans, for 2026](https://touringplans.com/blog/every-regular-disney-world-ticket-price-in-2026/).
- **Fashion doll** (1959 to 2023, 7 figures). Only seven advertised prices found, so read them as snapshots. They are Barbie in 1959, 1971, 1979, 2011 and 2023, Tressy in 1965 and Charlie’s Angels in 1977. Sources: [The Awl](https://www.theawl.com/2011/12/how-much-more-do-barbies-cost-today/); [The People History](https://www.thepeoplehistory.com/70stoys.html); [Economist Writing Every Day](https://economistwritingeveryday.com/2023/08/09/barbie-dolls-and-womens-wages/).
- **First-class stamp** (1920 to 2026, 107 figures). The one-ounce letter rate in force on July 1 of each year. Sources: [US Postal Service](https://about.usps.com/who/profile/history/domestic-letter-rates-since-1863.htm).

## Places

- US states and towns, land area: [US Census Bureau Gazetteer Files](https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.html)
- Countries, total area: [List of countries and dependencies by area](https://en.wikipedia.org/wiki/List_of_countries_and_dependencies_by_area)
- Cities and boroughs: [Manhattan](https://en.wikipedia.org/wiki/Manhattan), [Brooklyn](https://en.wikipedia.org/wiki/Brooklyn), [Queens](https://en.wikipedia.org/wiki/Queens), [Staten Island](https://en.wikipedia.org/wiki/Staten_Island), [Greater London](https://en.wikipedia.org/wiki/Greater_London), [Paris](https://en.wikipedia.org/wiki/Paris), [Tokyo](https://en.wikipedia.org/wiki/Tokyo), [Rome](https://en.wikipedia.org/wiki/Rome), [Berlin](https://en.wikipedia.org/wiki/Berlin), [Madrid](https://en.wikipedia.org/wiki/Madrid), [Barcelona](https://en.wikipedia.org/wiki/Barcelona), [Vienna](https://en.wikipedia.org/wiki/Vienna), [Amsterdam](https://en.wikipedia.org/wiki/Amsterdam), [Dublin](https://en.wikipedia.org/wiki/Dublin), [Venice](https://en.wikipedia.org/wiki/Venice), [Athens](https://en.wikipedia.org/wiki/Athens), [Moscow](https://en.wikipedia.org/wiki/Moscow), [Istanbul](https://en.wikipedia.org/wiki/Istanbul), [Cairo](https://en.wikipedia.org/wiki/Cairo), [Mumbai](https://en.wikipedia.org/wiki/Mumbai), [Delhi](https://en.wikipedia.org/wiki/Delhi), [Beijing](https://en.wikipedia.org/wiki/Beijing), [Shanghai](https://en.wikipedia.org/wiki/Shanghai), [Hong Kong](https://en.wikipedia.org/wiki/Hong_Kong), [Seoul](https://en.wikipedia.org/wiki/Seoul), [Sydney](https://en.wikipedia.org/wiki/Sydney), [Toronto](https://en.wikipedia.org/wiki/Toronto), [Montreal](https://en.wikipedia.org/wiki/Montreal), [Vancouver](https://en.wikipedia.org/wiki/Vancouver), [Mexico City](https://en.wikipedia.org/wiki/Mexico_City), [Rio de Janeiro](https://en.wikipedia.org/wiki/Rio_de_Janeiro), [São Paulo](https://en.wikipedia.org/wiki/S%C3%A3o_Paulo), [Buenos Aires](https://en.wikipedia.org/wiki/Buenos_Aires), [The Bronx](https://en.wikipedia.org/wiki/The_Bronx)

## Water

- [NOAA, World Ocean Volumes](https://www.ncei.noaa.gov/sites/default/files/2023-01/World%20Ocean%20Volumes.pdf): Pacific Ocean, Atlantic Ocean, Indian Ocean, Arctic Ocean, Southern Ocean, world ocean, Mediterranean Sea, South China Sea, Baltic Sea
- [List of lakes by volume](https://en.wikipedia.org/wiki/List_of_lakes_by_volume): Lake Baikal, Lake Tanganyika, Lake Superior, Lake Malawi, Lake Vostok, Lake Michigan, Lake Huron, Lake Victoria, Great Bear Lake, Issyk-Kul, Lake Ontario, Great Slave Lake, Lake Titicaca, Lake Ladoga, Lake Kivu, Lake Van, Lake Erie, Lake Winnipeg, Lake Onega, Lake Nipigon, Lake Toba, Lake Athabasca, Lake Turkana, Lake Tahoe, Lake Albert, Reindeer Lake, Lake Nicaragua, Qinghai Lake, Lake Balkhash, Caspian Sea, Dead Sea, Great Lakes
- [List of reservoirs by volume](https://en.wikipedia.org/wiki/List_of_reservoirs_by_volume): Lake Kariba, Bratsk Reservoir, Lake Volta, Manicouagan Reservoir, Guri Reservoir, Lake Nasser, Williston Lake, Three Gorges Reservoir, Lake Mead, Lake Powell, Lake Argyle, Lake Sakakawea, Lake Itaipu
- [LakeLubbers](https://www.lakelubbers.com/): Lake Champlain, Seneca Lake, Cayuga Lake, Lake George, Skaneateles Lake, Great Sacandaga Lake, Owasco Lake, Conesus Lake
- [UC San Diego, river discharge table](https://geowiki.ucsd.edu/sio15/topics/topic13.html): Amazon River, Congo River, Orinoco, Yangtze, Yenisei, Brahmaputra, Paraná River, Lena River, Mekong, Pearl River, Irrawaddy, Ob River, Ganges, Amur, Mackenzie River, Niger River, Volga, Danube, Nile, Zambezi, Rhine, Yellow River, Euphrates, Loire, Murray River, Elbe, Rio Grande
- [List of rivers of the United States by discharge](https://en.wikipedia.org/wiki/List_of_rivers_of_the_United_States_by_discharge): Mississippi River, St. Lawrence River, Ohio River, Columbia River, Yukon River, Niagara River, Detroit River, Missouri River, Tennessee River, Snake River, Arkansas River, Susquehanna River, Willamette River, Sacramento River, Illinois River, Colorado River, Hudson River, Allegheny River, Connecticut River, Klamath River
- One source each: Gulf of Mexico ([Gulf of Mexico](https://en.wikipedia.org/wiki/Gulf_of_Mexico)), Black Sea ([Black Sea](https://en.wikipedia.org/wiki/Black_Sea)), Red Sea ([Red Sea](https://en.wikipedia.org/wiki/Red_Sea)), North Sea ([North Sea](https://en.wikipedia.org/wiki/North_Sea)), Persian Gulf ([Persian Gulf](https://en.wikipedia.org/wiki/Persian_Gulf)), Chesapeake Bay ([Wikidata](https://www.wikidata.org/wiki/Q216868)), Long Island Sound ([Long Island Sound Partnership](https://lispartnership.org/about-the-sound/by-the-numbers/)), Canandaigua Lake ([Canandaigua Lake](https://en.wikipedia.org/wiki/Canandaigua_Lake)), Keuka Lake ([World Lake Database](https://wldb.ilec.or.jp/Display/html/3416)), Loch Ness ([Loch Ness](https://en.wikipedia.org/wiki/Loch_Ness)), Loch Lomond ([Loch Lomond](https://en.wikipedia.org/wiki/Loch_Lomond)), Windermere ([UK Lakes Portal](https://uklakes.ceh.ac.uk/detail.html?wbid=29233)), Lake Geneva ([Lake Geneva](https://en.wikipedia.org/wiki/Lake_Geneva)), Lake Constance ([Lake Constance](https://en.wikipedia.org/wiki/Lake_Constance)), Lake Garda ([Lake Garda](https://en.wikipedia.org/wiki/Lake_Garda)), Lake Como ([Lake Como](https://en.wikipedia.org/wiki/Lake_Como)), Lake Maggiore ([Lake Maggiore](https://en.wikipedia.org/wiki/Lake_Maggiore)), Crater Lake ([Crater Lake](https://en.wikipedia.org/wiki/Crater_Lake)), Lake Okeechobee ([Lake Okeechobee](https://en.wikipedia.org/wiki/Lake_Okeechobee)), Great Salt Lake ([Great Salt Lake](https://en.wikipedia.org/wiki/Great_Salt_Lake)), Central Park Reservoir ([Jacqueline Kennedy Onassis Reservoir](https://en.wikipedia.org/wiki/Jacqueline_Kennedy_Onassis_Reservoir)), Thames ([River Thames](https://en.wikipedia.org/wiki/River_Thames)), Seine ([Seine](https://en.wikipedia.org/wiki/Seine)), Potomac River ([Potomac River](https://en.wikipedia.org/wiki/Potomac_River)), Niagara Falls ([Niagara Falls](https://en.wikipedia.org/wiki/Niagara_Falls)), Olympic swimming pool ([Olympic-size swimming pool](https://en.wikipedia.org/wiki/Olympic-size_swimming_pool)), full bathtub ([US Geological Survey](https://water.usgs.gov/edu/activity-percapita.php))

## Landmarks

Rounded. Where only a weight or only a size is given, that is the only one the app holds.

| Name | Size | Weight |
|---|---|---|
| Eiffel Tower | [Eiffel Tower](https://en.wikipedia.org/wiki/Eiffel_Tower) | [Eiffel Tower](https://en.wikipedia.org/wiki/Eiffel_Tower) |
| Arc de Triomphe | [Arc de Triomphe](https://en.wikipedia.org/wiki/Arc_de_Triomphe) |  |
| Louvre Pyramid | [Louvre Pyramid](https://en.wikipedia.org/wiki/Louvre_Pyramid) |  |
| Notre-Dame de Paris | [Notre-Dame de Paris](https://en.wikipedia.org/wiki/Notre-Dame_de_Paris) |  |
| Sacré-Cœur | [Sacré-Cœur, Paris](https://en.wikipedia.org/wiki/Sacr%C3%A9-C%C5%93ur%2C_Paris) |  |
| Palace of Versailles | [Palace of Versailles](https://en.wikipedia.org/wiki/Palace_of_Versailles) |  |
| Hall of Mirrors | [Hall of Mirrors](https://en.wikipedia.org/wiki/Hall_of_Mirrors) |  |
| Panthéon in Paris | [Panthéon](https://en.wikipedia.org/wiki/Panth%C3%A9on) |  |
| Tour Montparnasse | [Tour Montparnasse](https://en.wikipedia.org/wiki/Tour_Montparnasse) |  |
| Centre Pompidou | [Centre Pompidou](https://en.wikipedia.org/wiki/Centre_Pompidou) |  |
| Mont-Saint-Michel | [Mont-Saint-Michel](https://en.wikipedia.org/wiki/Mont-Saint-Michel) |  |
| Pont du Gard | [Pont du Gard](https://en.wikipedia.org/wiki/Pont_du_Gard) |  |
| Millau Viaduct | [Millau Viaduct](https://en.wikipedia.org/wiki/Millau_Viaduct) |  |
| Chartres Cathedral | [Chartres Cathedral](https://en.wikipedia.org/wiki/Chartres_Cathedral) |  |
| Strasbourg Cathedral | [Strasbourg Cathedral](https://en.wikipedia.org/wiki/Strasbourg_Cathedral) |  |
| Rouen Cathedral | [Rouen Cathedral](https://en.wikipedia.org/wiki/Rouen_Cathedral) |  |
| Amiens Cathedral | [Amiens Cathedral](https://en.wikipedia.org/wiki/Amiens_Cathedral) |  |
| Carcassonne | [Carcassonne Tourism](https://www.tourisme-carcassonne.fr/en/discover/the-medieval-city-of-carcassonne/) |  |
| Château de Chambord | [Château de Chambord](https://en.wikipedia.org/wiki/Ch%C3%A2teau_de_Chambord) |  |
| Mont Blanc | [Mont Blanc](https://en.wikipedia.org/wiki/Mont_Blanc) |  |
| Big Ben | [Big Ben](https://en.wikipedia.org/wiki/Big_Ben) |  |
| Big Ben bell | [Big Ben](https://en.wikipedia.org/wiki/Big_Ben) | [Big Ben](https://en.wikipedia.org/wiki/Big_Ben) |
| Palace of Westminster | [Victoria Tower](https://en.wikipedia.org/wiki/Victoria_Tower) |  |
| Westminster Abbey | [Westminster Abbey](https://prod-v7-archive.westminster-abbey.org/media/4101/abbey-dimensions-for-web.pdf) |  |
| Buckingham Palace | [Buckingham Palace](https://en.wikipedia.org/wiki/Buckingham_Palace) |  |
| Tower Bridge | [Tower Bridge](https://en.wikipedia.org/wiki/Tower_Bridge) |  |
| London Bridge | [London Bridge](https://en.wikipedia.org/wiki/London_Bridge) |  |
| Tower of London | [Tower of London](https://en.wikipedia.org/wiki/Tower_of_London) |  |
| London Eye | [London Eye](https://en.wikipedia.org/wiki/London_Eye) | [London Eye press pack](https://www.londoneye.com/media/q2nlmboz/le_presspack_aw_03.pdf) |
| Shard | [The Shard](https://en.wikipedia.org/wiki/The_Shard) |  |
| Gherkin | [The Gherkin](https://en.wikipedia.org/wiki/The_Gherkin) |  |
| St Paul's Cathedral | [St Paul's Cathedral](https://en.wikipedia.org/wiki/St_Paul's_Cathedral) |  |
| Nelson's Column | [Nelson's Column](https://en.wikipedia.org/wiki/Nelson's_Column) |  |
| Stonehenge | [Stonehenge](https://en.wikipedia.org/wiki/Stonehenge) |  |
| Stonehenge sarsen stone | [Stonehenge](https://en.wikipedia.org/wiki/Stonehenge) | [Stonehenge](https://en.wikipedia.org/wiki/Stonehenge) |
| Hadrian's Wall | [Hadrian's Wall](https://en.wikipedia.org/wiki/Hadrian's_Wall) |  |
| Windsor Castle | [Royal Collection Trust](https://www.rct.uk/event/conquer-the-tower-tour-08-2024) |  |
| Angel of the North | [Angel of the North](https://en.wikipedia.org/wiki/Angel_of_the_North) | [Angel of the North](https://en.wikipedia.org/wiki/Angel_of_the_North) |
| Clifton Suspension Bridge | [Clifton Suspension Bridge](https://en.wikipedia.org/wiki/Clifton_Suspension_Bridge) |  |
| Salisbury Cathedral | [Salisbury Cathedral](https://en.wikipedia.org/wiki/Salisbury_Cathedral) |  |
| York Minster | [York Minster](https://en.wikipedia.org/wiki/York_Minster) |  |
| Canterbury Cathedral | [Canterbury Cathedral](https://en.wikipedia.org/wiki/Canterbury_Cathedral) |  |
| Blackpool Tower | [Blackpool Tower](https://en.wikipedia.org/wiki/Blackpool_Tower) |  |
| Edinburgh Castle | [Castle Rock (Edinburgh)](https://en.wikipedia.org/wiki/Castle_Rock_%28Edinburgh%29) |  |
| Scott Monument | [Scott Monument](https://en.wikipedia.org/wiki/Scott_Monument) |  |
| Forth Bridge | [Forth Bridge](https://en.wikipedia.org/wiki/Forth_Bridge) |  |
| Ben Nevis | [Ben Nevis](https://en.wikipedia.org/wiki/Ben_Nevis) |  |
| Loch Ness | [Loch Ness](https://en.wikipedia.org/wiki/Loch_Ness) |  |
| Giant's Causeway | [Giant's Causeway](https://en.wikipedia.org/wiki/Giant's_Causeway) |  |
| Cliffs of Moher | [Cliffs of Moher](https://en.wikipedia.org/wiki/Cliffs_of_Moher) |  |
| Newgrange | [Newgrange](https://en.wikipedia.org/wiki/Newgrange) |  |
| Spire of Dublin | [Spire of Dublin](https://en.wikipedia.org/wiki/Spire_of_Dublin) |  |
| Blarney Castle | [Blarney Castle](https://en.wikipedia.org/wiki/Blarney_Castle) |  |
| Leaning Tower of Pisa | [Leaning Tower of Pisa](https://en.wikipedia.org/wiki/Leaning_Tower_of_Pisa) | [Leaning Tower of Pisa](https://en.wikipedia.org/wiki/Leaning_Tower_of_Pisa) |
| Colosseum | [Colosseum](https://en.wikipedia.org/wiki/Colosseum) |  |
| Pantheon | [Pantheon, Rome](https://en.wikipedia.org/wiki/Pantheon%2C_Rome) |  |
| Trevi Fountain | [Trevi Fountain](https://en.wikipedia.org/wiki/Trevi_Fountain) |  |
| Spanish Steps | [Spanish Steps](https://en.wikipedia.org/wiki/Spanish_Steps) |  |
| St Peter's Basilica | [St. Peter's Basilica](https://en.wikipedia.org/wiki/St._Peter's_Basilica) |  |
| Sistine Chapel | [Sistine Chapel](https://en.wikipedia.org/wiki/Sistine_Chapel) |  |
| Castel Sant'Angelo | [SkyscraperPage](https://skyscraperpage.com/b28453) |  |
| Victor Emmanuel II Monument | [Victor Emmanuel II Monument](https://en.wikipedia.org/wiki/Victor_Emmanuel_II_Monument) |  |
| Trajan's Column | [Trajan's Column](https://en.wikipedia.org/wiki/Trajan's_Column) |  |
| Florence Cathedral | [Florence Cathedral](https://en.wikipedia.org/wiki/Florence_Cathedral) |  |
| Ponte Vecchio | [Wikidata](https://www.wikidata.org/wiki/Q208633) |  |
| Michelangelo's David | [David (Michelangelo)](https://en.wikipedia.org/wiki/David_%28Michelangelo%29) | [David (Michelangelo)](https://en.wikipedia.org/wiki/David_%28Michelangelo%29) |
| Milan Cathedral | [Milan Cathedral](https://en.wikipedia.org/wiki/Milan_Cathedral) |  |
| St Mark's Campanile | [St Mark's Campanile](https://en.wikipedia.org/wiki/St_Mark's_Campanile) |  |
| St Mark's Square | [Wikidata](https://www.wikidata.org/wiki/Q217527) |  |
| St Mark's Basilica | [St Mark's Basilica](https://en.wikipedia.org/wiki/St_Mark's_Basilica) |  |
| Rialto Bridge | [Rialto Bridge](https://en.wikipedia.org/wiki/Rialto_Bridge) |  |
| Bridge of Sighs | [Bridge of Sighs](https://en.wikipedia.org/wiki/Bridge_of_Sighs) |  |
| Mount Vesuvius | [Mount Vesuvius](https://en.wikipedia.org/wiki/Mount_Vesuvius) |  |
| Mount Etna | [Mount Etna](https://en.wikipedia.org/wiki/Mount_Etna) |  |
| Matterhorn | [Matterhorn](https://en.wikipedia.org/wiki/Matterhorn) |  |
| Chapel Bridge | [Kapellbrücke](https://en.wikipedia.org/wiki/Kapellbr%C3%BCcke) |  |
| Jet d'Eau | [Jet d'Eau](https://en.wikipedia.org/wiki/Jet_d'Eau) |  |
| Sagrada Família | [Sagrada Família](https://en.wikipedia.org/wiki/Sagrada_Fam%C3%ADlia) |  |
| Alhambra | [Alhambra](https://en.wikipedia.org/wiki/Alhambra) |  |
| Giralda | [Giralda](https://en.wikipedia.org/wiki/Giralda) |  |
| Guggenheim Museum Bilbao | [Archiweb](https://www.archiweb.cz/en/b/guggenheimovo-muzeum-v-bilbau) |  |
| Segovia Aqueduct | [Aqueduct of Segovia](https://en.wikipedia.org/wiki/Aqueduct_of_Segovia) |  |
| Santiago de Compostela Cathedral | [Santiago de Compostela Cathedral](https://en.wikipedia.org/wiki/Santiago_de_Compostela_Cathedral) |  |
| Rock of Gibraltar | [Rock of Gibraltar](https://en.wikipedia.org/wiki/Rock_of_Gibraltar) |  |
| Tower of Hercules | [Tower of Hercules](https://en.wikipedia.org/wiki/Tower_of_Hercules) |  |
| Belém Tower | [Belém Tower](https://en.wikipedia.org/wiki/Bel%C3%A9m_Tower) |  |
| 25 de Abril Bridge | [25 de Abril Bridge](https://en.wikipedia.org/wiki/25_de_Abril_Bridge) |  |
| Dom Luís I Bridge | [Dom Luís I Bridge](https://en.wikipedia.org/wiki/Dom_Lu%C3%ADs_I_Bridge) |  |
| Brandenburg Gate | [Brandenburg Gate](https://en.wikipedia.org/wiki/Brandenburg_Gate) |  |
| Berlin TV Tower | [Fernsehturm Berlin](https://en.wikipedia.org/wiki/Fernsehturm_Berlin) |  |
| Berlin Wall | [Berlin Wall](https://en.wikipedia.org/wiki/Berlin_Wall) |  |
| Berlin Wall segment | [Berlin Wall](https://en.wikipedia.org/wiki/Berlin_Wall) |  |
| Reichstag | [Reichstag building](https://en.wikipedia.org/wiki/Reichstag_building) |  |
| Cologne Cathedral | [Cologne Cathedral](https://en.wikipedia.org/wiki/Cologne_Cathedral) |  |
| Ulm Minster | [Ulm Minster](https://en.wikipedia.org/wiki/Ulm_Minster) |  |
| Neuschwanstein Castle | [Neuschwanstein Castle](https://en.wikipedia.org/wiki/Neuschwanstein_Castle) |  |
| Atomium | [Atomium](https://en.wikipedia.org/wiki/Atomium) | [Wikidata](https://www.wikidata.org/wiki/Q180901) |
| Manneken Pis | [Manneken Pis](https://en.wikipedia.org/wiki/Manneken_Pis) | [Wikidata](https://www.wikidata.org/wiki/Q152072) |
| Antwerp Cathedral | [Cathedral of Our Lady (Antwerp)](https://en.wikipedia.org/wiki/Cathedral_of_Our_Lady_%28Antwerp%29) |  |
| Belfry of Bruges | [Belfry of Bruges](https://en.wikipedia.org/wiki/Belfry_of_Bruges) |  |
| Dom Tower of Utrecht | [Dom Tower of Utrecht](https://en.wikipedia.org/wiki/Dom_Tower_of_Utrecht) |  |
| Afsluitdijk | [Afsluitdijk](https://en.wikipedia.org/wiki/Afsluitdijk) |  |
| Little Mermaid | [The Little Mermaid (statue)](https://en.wikipedia.org/wiki/The_Little_Mermaid_%28statue%29) | [The Little Mermaid (statue)](https://en.wikipedia.org/wiki/The_Little_Mermaid_%28statue%29) |
| Øresund Bridge | [Øresund Bridge](https://en.wikipedia.org/wiki/%C3%98resund_Bridge) | [Øresund Bridge](https://en.wikipedia.org/wiki/%C3%98resund_Bridge) |
| Preikestolen | [Preikestolen](https://en.wikipedia.org/wiki/Preikestolen) |  |
| Hallgrímskirkja | [Hallgrímskirkja](https://en.wikipedia.org/wiki/Hallgr%C3%ADmskirkja) |  |
| Geirangerfjord | [Geirangerfjord](https://en.wikipedia.org/wiki/Geirangerfjord) |  |
| Turning Torso | [Turning Torso](https://en.wikipedia.org/wiki/Turning_Torso) |  |
| Uppsala Cathedral | [Uppsala Cathedral](https://en.wikipedia.org/wiki/Uppsala_Cathedral) |  |
| St Stephen's Cathedral | [St. Stephen's Cathedral, Vienna](https://en.wikipedia.org/wiki/St._Stephen's_Cathedral%2C_Vienna) |  |
| Vienna Ferris wheel | [Wiener Riesenrad](https://en.wikipedia.org/wiki/Wiener_Riesenrad) |  |
| Charles Bridge | [Charles Bridge](https://en.wikipedia.org/wiki/Charles_Bridge) |  |
| Prague Castle | [Prague Castle](https://en.wikipedia.org/wiki/Prague_Castle) |  |
| Hungarian Parliament Building | [Hungarian Parliament Building](https://en.wikipedia.org/wiki/Hungarian_Parliament_Building) |  |
| Széchenyi Chain Bridge | [Széchenyi Chain Bridge](https://en.wikipedia.org/wiki/Sz%C3%A9chenyi_Chain_Bridge) |  |
| Wawel Castle | [Wawel Castle](https://en.wikipedia.org/wiki/Wawel_Castle) |  |
| Palace of Culture and Science | [Palace of Culture and Science](https://en.wikipedia.org/wiki/Palace_of_Culture_and_Science) |  |
| Palace of the Parliament | [Palace of the Parliament](https://en.wikipedia.org/wiki/Palace_of_the_Parliament) | [Palace of the Parliament](https://en.wikipedia.org/wiki/Palace_of_the_Parliament) |
| Dubrovnik city walls | [Walls of Dubrovnik](https://en.wikipedia.org/wiki/Walls_of_Dubrovnik) |  |
| Diocletian's Palace | [Diocletian's Palace](https://en.wikipedia.org/wiki/Diocletian's_Palace) |  |
| Stari Most | [Stari Most](https://en.wikipedia.org/wiki/Stari_Most) |  |
| Parthenon | [Parthenon](https://en.wikipedia.org/wiki/Parthenon) |  |
| Acropolis | [Acropolis of Athens](https://en.wikipedia.org/wiki/Acropolis_of_Athens) |  |
| Temple of Olympian Zeus | [Temple of Olympian Zeus, Athens](https://en.wikipedia.org/wiki/Temple_of_Olympian_Zeus%2C_Athens) |  |
| Meteora | [Meteora](https://en.wikipedia.org/wiki/Meteora) |  |
| Mount Olympus | [Mount Olympus](https://en.wikipedia.org/wiki/Mount_Olympus) |  |
| Hagia Sophia | [Hagia Sophia](https://en.wikipedia.org/wiki/Hagia_Sophia) |  |
| Blue Mosque | [Blue Mosque, Istanbul](https://en.wikipedia.org/wiki/Blue_Mosque%2C_Istanbul) |  |
| Galata Tower | [Galata Tower](https://en.wikipedia.org/wiki/Galata_Tower) |  |
| Bosphorus Bridge | [Bosphorus Bridge](https://en.wikipedia.org/wiki/Bosphorus_Bridge) |  |
| 1915 Çanakkale Bridge | [1915 Çanakkale Bridge](https://en.wikipedia.org/wiki/1915_%C3%87anakkale_Bridge) |  |
| Mount Ararat | [Mount Ararat](https://en.wikipedia.org/wiki/Mount_Ararat) |  |
| St Basil's Cathedral | [Saint Basil's Cathedral](https://en.wikipedia.org/wiki/Saint_Basil's_Cathedral) |  |
| Kremlin wall | [Moscow Kremlin Wall](https://en.wikipedia.org/wiki/Moscow_Kremlin_Wall) |  |
| Red Square | [Red Square](https://en.wikipedia.org/wiki/Red_Square) |  |
| Tsar Bell | [Tsar Bell](https://en.wikipedia.org/wiki/Tsar_Bell) | [Tsar Bell](https://en.wikipedia.org/wiki/Tsar_Bell) |
| Tsar Cannon | [Tsar Cannon](https://en.wikipedia.org/wiki/Tsar_Cannon) | [Tsar Cannon](https://en.wikipedia.org/wiki/Tsar_Cannon) |
| Ostankino Tower | [Ostankino Tower](https://en.wikipedia.org/wiki/Ostankino_Tower) |  |
| Lakhta Center | [Lakhta Center](https://en.wikipedia.org/wiki/Lakhta_Center) |  |
| Winter Palace | [Winter Palace](https://en.wikipedia.org/wiki/Winter_Palace) |  |
| Peter and Paul Cathedral | [Saints Peter and Paul Cathedral, Saint Petersburg](https://en.wikipedia.org/wiki/Saints_Peter_and_Paul_Cathedral%2C_Saint_Petersburg) |  |
| St Isaac's Cathedral | [Saint Isaac's Cathedral](https://en.wikipedia.org/wiki/Saint_Isaac's_Cathedral) |  |
| The Motherland Calls | [The Motherland Calls](https://en.wikipedia.org/wiki/The_Motherland_Calls) |  |
| Mother Ukraine | [Mother Ukraine](https://en.wikipedia.org/wiki/Mother_Ukraine) |  |
| Lake Baikal | [Lake Baikal](https://en.wikipedia.org/wiki/Lake_Baikal) |  |
| Mount Elbrus | [Mount Elbrus](https://en.wikipedia.org/wiki/Mount_Elbrus) |  |
| Trans-Siberian Railway | [Trans-Siberian Railway](https://en.wikipedia.org/wiki/Trans-Siberian_Railway) |  |
| Great Pyramid of Giza | [Great Pyramid of Giza](https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza) | [Great Pyramid of Giza](https://en.wikipedia.org/wiki/Great_Pyramid_of_Giza) |
| Pyramid of Khafre | [Pyramid of Khafre](https://en.wikipedia.org/wiki/Pyramid_of_Khafre) |  |
| Pyramid of Menkaure | [Pyramid of Menkaure](https://en.wikipedia.org/wiki/Pyramid_of_Menkaure) |  |
| Great Sphinx of Giza | [Great Sphinx of Giza](https://en.wikipedia.org/wiki/Great_Sphinx_of_Giza) |  |
| Pyramid of Djoser | [Pyramid of Djoser](https://en.wikipedia.org/wiki/Pyramid_of_Djoser) |  |
| Abu Simbel | [Abu Simbel](https://en.wikipedia.org/wiki/Abu_Simbel) |  |
| Karnak | [Karnak](https://en.wikipedia.org/wiki/Karnak) |  |
| Luxor Obelisk | [Luxor Obelisks](https://en.wikipedia.org/wiki/Luxor_Obelisks) | [Wikidata](https://www.wikidata.org/wiki/Q1503331) |
| Colossi of Memnon | [Colossi of Memnon](https://en.wikipedia.org/wiki/Colossi_of_Memnon) | [Colossi of Memnon](https://en.wikipedia.org/wiki/Colossi_of_Memnon) |
| Tutankhamun's mask | [Mask of Tutankhamun](https://en.wikipedia.org/wiki/Mask_of_Tutankhamun) | [Mask of Tutankhamun](https://en.wikipedia.org/wiki/Mask_of_Tutankhamun) |
| Suez Canal | [Suez Canal](https://en.wikipedia.org/wiki/Suez_Canal) |  |
| Aswan High Dam | [Aswan High Dam](https://en.wikipedia.org/wiki/Aswan_High_Dam) |  |
| Nile | [Nile](https://en.wikipedia.org/wiki/Nile) |  |
| Cairo Tower | [Cairo Tower](https://en.wikipedia.org/wiki/Cairo_Tower) |  |
| Mount Kilimanjaro | [Mount Kilimanjaro](https://en.wikipedia.org/wiki/Mount_Kilimanjaro) |  |
| Table Mountain | [Table Mountain](https://en.wikipedia.org/wiki/Table_Mountain) |  |
| Victoria Falls | [Victoria Falls](https://en.wikipedia.org/wiki/Victoria_Falls) |  |
| Mount Kenya | [Mount Kenya](https://en.wikipedia.org/wiki/Mount_Kenya) |  |
| Obelisk of Axum | [Obelisk of Axum](https://en.wikipedia.org/wiki/Obelisk_of_Axum) | [Obelisk of Axum](https://en.wikipedia.org/wiki/Obelisk_of_Axum) |
| Bet Medhane Alem at Lalibela | [Guinness World Records](https://www.guinnessworldrecords.com/world-records/largest-monolithic-church) |  |
| Great Mosque of Djenné | [Great Mosque of Djenné](https://en.wikipedia.org/wiki/Great_Mosque_of_Djenn%C3%A9) |  |
| African Renaissance Monument | [African Renaissance Monument](https://en.wikipedia.org/wiki/African_Renaissance_Monument) |  |
| Basilica of Our Lady of Peace | [Basilica of Our Lady of Peace](https://en.wikipedia.org/wiki/Basilica_of_Our_Lady_of_Peace) |  |
| Hassan II Mosque | [Hassan II Mosque](https://en.wikipedia.org/wiki/Hassan_II_Mosque) |  |
| Koutoubia Mosque | [Kutubiyya Mosque](https://en.wikipedia.org/wiki/Kutubiyya_Mosque) |  |
| Great Zimbabwe | [Great Zimbabwe](https://en.wikipedia.org/wiki/Great_Zimbabwe) |  |
| Voortrekker Monument | [Voortrekker Monument](https://en.wikipedia.org/wiki/Voortrekker_Monument) |  |
| Sahara | [Sahara](https://en.wikipedia.org/wiki/Sahara) |  |
| Petra Treasury | [Al-Khazneh](https://en.wikipedia.org/wiki/Al-Khazneh) |  |
| Dome of the Rock | [Dome of the Rock](https://en.wikipedia.org/wiki/Dome_of_the_Rock) |  |
| Western Wall | [Western Wall](https://en.wikipedia.org/wiki/Western_Wall) |  |
| Masada | [Masada](https://en.wikipedia.org/wiki/Masada) |  |
| Dead Sea | [Dead Sea](https://en.wikipedia.org/wiki/Dead_Sea) |  |
| Kaaba | [Kaaba](https://en.wikipedia.org/wiki/Kaaba) |  |
| Mecca Clock Tower | [The Clock Towers](https://en.wikipedia.org/wiki/The_Clock_Towers) |  |
| Burj Khalifa | [Burj Khalifa](https://en.wikipedia.org/wiki/Burj_Khalifa) |  |
| Burj Al Arab | [Burj Al Arab](https://en.wikipedia.org/wiki/Burj_Al_Arab) |  |
| Ain Dubai | [Ain Dubai](https://en.wikipedia.org/wiki/Ain_Dubai) |  |
| Dubai Frame | [Dubai Frame](https://en.wikipedia.org/wiki/Dubai_Frame) |  |
| Sheikh Zayed Grand Mosque | [Sheikh Zayed Grand Mosque](https://en.wikipedia.org/wiki/Sheikh_Zayed_Grand_Mosque) |  |
| Krak des Chevaliers | [Krak des Chevaliers](https://en.wikipedia.org/wiki/Krak_des_Chevaliers) |  |
| Persepolis | [Encyclopaedia Iranica](https://iranicaonline.org/articles/persepolis) |  |
| Azadi Tower | [Azadi Tower](https://en.wikipedia.org/wiki/Azadi_Tower) |  |
| Malwiya Minaret | [Great Mosque of Samarra](https://en.wikipedia.org/wiki/Great_Mosque_of_Samarra) |  |
| Ziggurat of Ur | [Ziggurat of Ur](https://en.wikipedia.org/wiki/Ziggurat_of_Ur) |  |
| Registan | [illustrarch](https://illustrarch.com/history-heritage/78555-registan-square-architecture.html) |  |
| Taj Mahal | [Taj Mahal](https://en.wikipedia.org/wiki/Taj_Mahal) |  |
| Qutb Minar | [Qutb Minar](https://en.wikipedia.org/wiki/Qutb_Minar) |  |
| India Gate | [India Gate](https://en.wikipedia.org/wiki/India_Gate) |  |
| Gateway of India | [Gateway of India](https://en.wikipedia.org/wiki/Gateway_of_India) |  |
| Red Fort | [Red Fort](https://en.wikipedia.org/wiki/Red_Fort) |  |
| Hawa Mahal | [Hawa Mahal](https://en.wikipedia.org/wiki/Hawa_Mahal) |  |
| Golden Temple | [Golden Temple](https://en.wikipedia.org/wiki/Golden_Temple) |  |
| Lotus Temple | [Lotus Temple](https://en.wikipedia.org/wiki/Lotus_Temple) |  |
| Charminar | [Charminar](https://en.wikipedia.org/wiki/Charminar) |  |
| Mysore Palace | [Mysore Palace](https://en.wikipedia.org/wiki/Mysore_Palace) |  |
| Meenakshi Temple | [Meenakshi Temple](https://en.wikipedia.org/wiki/Meenakshi_Temple) |  |
| Kailasa Temple at Ellora | [Kailasa Temple, Ellora](https://en.wikipedia.org/wiki/Kailasa_Temple%2C_Ellora) |  |
| Mahabodhi Temple | [Mahabodhi Temple](https://en.wikipedia.org/wiki/Mahabodhi_Temple) |  |
| Statue of Unity | [Statue of Unity](https://en.wikipedia.org/wiki/Statue_of_Unity) |  |
| Humayun's Tomb | [Humayun's tomb](https://en.wikipedia.org/wiki/Humayun's_tomb) |  |
| Badshahi Mosque | [Badshahi Mosque](https://en.wikipedia.org/wiki/Badshahi_Mosque) |  |
| Faisal Mosque | [Faisal Mosque](https://en.wikipedia.org/wiki/Faisal_Mosque) |  |
| Minar-e-Pakistan | [Minar-e-Pakistan](https://en.wikipedia.org/wiki/Minar-e-Pakistan) |  |
| Sigiriya | [Sigiriya](https://en.wikipedia.org/wiki/Sigiriya) |  |
| Mount Everest | [Mount Everest](https://en.wikipedia.org/wiki/Mount_Everest) |  |
| K2 | [K2](https://en.wikipedia.org/wiki/K2) |  |
| Annapurna | [Annapurna](https://en.wikipedia.org/wiki/Annapurna) |  |
| Boudhanath | [Boudha Stupa](https://en.wikipedia.org/wiki/Boudha_Stupa) |  |
| Potala Palace | [Potala Palace](https://en.wikipedia.org/wiki/Potala_Palace) |  |
| Shwedagon Pagoda | [Shwedagon Pagoda](https://en.wikipedia.org/wiki/Shwedagon_Pagoda) |  |
| Angkor Wat | [Angkor Wat](https://en.wikipedia.org/wiki/Angkor_Wat) |  |
| Borobudur | [Borobudur](https://en.wikipedia.org/wiki/Borobudur) |  |
| Prambanan | [Prambanan](https://en.wikipedia.org/wiki/Prambanan) |  |
| Mount Bromo | [Mount Bromo](https://en.wikipedia.org/wiki/Mount_Bromo) |  |
| Krakatoa | [Krakatoa](https://en.wikipedia.org/wiki/Krakatoa) |  |
| National Monument of Indonesia | [National Monument (Indonesia)](https://en.wikipedia.org/wiki/National_Monument_%28Indonesia%29) |  |
| Petronas Towers | [Petronas Towers](https://en.wikipedia.org/wiki/Petronas_Towers) |  |
| Merdeka 118 | [Merdeka 118](https://en.wikipedia.org/wiki/Merdeka_118) |  |
| Batu Caves statue | [Batu Caves](https://en.wikipedia.org/wiki/Batu_Caves) |  |
| Marina Bay Sands | [Marina Bay Sands](https://en.wikipedia.org/wiki/Marina_Bay_Sands) |  |
| Merlion | [Merlion](https://en.wikipedia.org/wiki/Merlion) | [Merlion](https://en.wikipedia.org/wiki/Merlion) |
| Gardens by the Bay supertree | [Gardens by the Bay](https://en.wikipedia.org/wiki/Gardens_by_the_Bay) |  |
| Singapore Flyer | [Singapore Flyer](https://en.wikipedia.org/wiki/Singapore_Flyer) |  |
| Wat Arun | [Wat Arun](https://en.wikipedia.org/wiki/Wat_Arun) |  |
| Wat Pho Reclining Buddha | [Wat Pho](https://en.wikipedia.org/wiki/Wat_Pho) |  |
| Emerald Buddha | [Emerald Buddha](https://en.wikipedia.org/wiki/Emerald_Buddha) |  |
| Great Buddha of Thailand | [Great Buddha of Thailand](https://en.wikipedia.org/wiki/Great_Buddha_of_Thailand) |  |
| Ha Long Bay islet | [Hạ Long Bay](https://en.wikipedia.org/wiki/H%E1%BA%A1_Long_Bay) |  |
| Landmark 81 | [Landmark 81](https://en.wikipedia.org/wiki/Landmark_81) |  |
| Golden Bridge in Vietnam | [Golden Bridge (Vietnam)](https://en.wikipedia.org/wiki/Golden_Bridge_%28Vietnam%29) |  |
| Great Wall of China | [Great Wall of China](https://en.wikipedia.org/wiki/Great_Wall_of_China) |  |
| Forbidden City | [Forbidden City](https://en.wikipedia.org/wiki/Forbidden_City) |  |
| Temple of Heaven | [Temple of Heaven](https://en.wikipedia.org/wiki/Temple_of_Heaven) |  |
| Tiananmen Gate | [Tiananmen](https://en.wikipedia.org/wiki/Tiananmen) |  |
| Terracotta Army soldier | [Terracotta Army](https://en.wikipedia.org/wiki/Terracotta_Army) | [China Discovery](https://chinadiscovery.com/shaanxi/xian/terracotta-warriors/terracotta-warriors-facts.html) |
| Shanghai Tower | [Shanghai Tower](https://en.wikipedia.org/wiki/Shanghai_Tower) |  |
| Oriental Pearl Tower | [Oriental Pearl Tower](https://en.wikipedia.org/wiki/Oriental_Pearl_Tower) |  |
| Canton Tower | [Canton Tower](https://en.wikipedia.org/wiki/Canton_Tower) |  |
| Three Gorges Dam | [Three Gorges Dam](https://en.wikipedia.org/wiki/Three_Gorges_Dam) |  |
| Leshan Giant Buddha | [Leshan Giant Buddha](https://en.wikipedia.org/wiki/Leshan_Giant_Buddha) |  |
| Spring Temple Buddha | [Spring Temple Buddha](https://en.wikipedia.org/wiki/Spring_Temple_Buddha) |  |
| Giant Wild Goose Pagoda | [Giant Wild Goose Pagoda](https://en.wikipedia.org/wiki/Giant_Wild_Goose_Pagoda) |  |
| Zhangjiajie Glass Bridge | [Zhangjiajie Glass Bridge](https://en.wikipedia.org/wiki/Zhangjiajie_Glass_Bridge) |  |
| Hong Kong–Zhuhai–Macau Bridge | [Hong Kong–Zhuhai–Macau Bridge](https://en.wikipedia.org/wiki/Hong_Kong%E2%80%93Zhuhai%E2%80%93Macau_Bridge) |  |
| Tian Tan Buddha | [The Big Buddha (Hong Kong)](https://en.wikipedia.org/wiki/The_Big_Buddha_%28Hong_Kong%29) | [The Big Buddha (Hong Kong)](https://en.wikipedia.org/wiki/The_Big_Buddha_%28Hong_Kong%29) |
| Taipei 101 | [Taipei 101](https://en.wikipedia.org/wiki/Taipei_101) |  |
| Taipei 101 tuned mass damper | [Taipei 101](https://en.wikipedia.org/wiki/Taipei_101) | [Taipei 101](https://en.wikipedia.org/wiki/Taipei_101) |
| Tokyo Tower | [Tokyo Tower](https://en.wikipedia.org/wiki/Tokyo_Tower) | [Tokyo Tower](https://en.wikipedia.org/wiki/Tokyo_Tower) |
| Tokyo Skytree | [Tokyo Skytree](https://en.wikipedia.org/wiki/Tokyo_Skytree) |  |
| Mount Fuji | [Mount Fuji](https://en.wikipedia.org/wiki/Mount_Fuji) |  |
| Great Buddha of Kamakura | [Kōtoku-in](https://en.wikipedia.org/wiki/K%C5%8Dtoku-in) | [Kōtoku-in](https://en.wikipedia.org/wiki/K%C5%8Dtoku-in) |
| Great Buddha of Nara | [Tōdai-ji](https://en.wikipedia.org/wiki/T%C5%8Ddai-ji) | [Tōdai-ji](https://en.wikipedia.org/wiki/T%C5%8Ddai-ji) |
| Fushimi Inari path | [Fushimi Inari-taisha](https://en.wikipedia.org/wiki/Fushimi_Inari-taisha) |  |
| Itsukushima torii gate | [Itsukushima Shrine](https://en.wikipedia.org/wiki/Itsukushima_Shrine) |  |
| Golden Pavilion | [Kinkaku-ji](https://en.wikipedia.org/wiki/Kinkaku-ji) |  |
| Himeji Castle | [Himeji Castle](https://en.wikipedia.org/wiki/Himeji_Castle) |  |
| Osaka Castle | [Japan Ministry of Land and Tourism](https://www.mlit.go.jp/tagengo-db/en/R1-01758.html) |  |
| Hiroshima Peace Memorial | [Wikidata](https://www.wikidata.org/wiki/Q231140) |  |
| Akashi Kaikyo Bridge | [Akashi Kaikyo Bridge](https://en.wikipedia.org/wiki/Akashi_Kaikyo_Bridge) |  |
| Lotte World Tower | [Lotte World Tower](https://en.wikipedia.org/wiki/Lotte_World_Tower) |  |
| N Seoul Tower | [Namsan Seoul Tower](https://en.wikipedia.org/wiki/Namsan_Seoul_Tower) |  |
| Ryugyong Hotel | [Ryugyong Hotel](https://en.wikipedia.org/wiki/Ryugyong_Hotel) |  |
| Juche Tower | [Juche Tower](https://en.wikipedia.org/wiki/Juche_Tower) |  |
| Genghis Khan Statue | [Equestrian statue of Genghis Khan](https://en.wikipedia.org/wiki/Equestrian_statue_of_Genghis_Khan) |  |
| Sydney Opera House | [Sydney Opera House](https://en.wikipedia.org/wiki/Sydney_Opera_House) |  |
| Sydney Harbour Bridge | [Sydney Harbour Bridge](https://en.wikipedia.org/wiki/Sydney_Harbour_Bridge) | [Sydney Harbour Bridge](https://en.wikipedia.org/wiki/Sydney_Harbour_Bridge) |
| Sydney Tower | [Sydney Tower](https://en.wikipedia.org/wiki/Sydney_Tower) |  |
| Bondi Beach | [Bondi Beach](https://en.wikipedia.org/wiki/Bondi_Beach) |  |
| Uluru | [Uluru](https://en.wikipedia.org/wiki/Uluru) |  |
| Great Barrier Reef | [Great Barrier Reef](https://en.wikipedia.org/wiki/Great_Barrier_Reef) |  |
| Twelve Apostles | [The Twelve Apostles (Victoria)](https://en.wikipedia.org/wiki/The_Twelve_Apostles_%28Victoria%29) |  |
| Sky Tower | [Sky Tower (Auckland)](https://en.wikipedia.org/wiki/Sky_Tower_%28Auckland%29) |  |
| Milford Sound | [Milford Sound](https://en.wikipedia.org/wiki/Milford_Sound) |  |
| Mitre Peak | [Mitre Peak](https://en.wikipedia.org/wiki/Mitre_Peak) |  |
| Aoraki / Mount Cook | [Aoraki / Mount Cook](https://en.wikipedia.org/wiki/Aoraki_%2F_Mount_Cook) |  |
| Statue of Liberty | [Statue of Liberty](https://en.wikipedia.org/wiki/Statue_of_Liberty) | [Statue of Liberty](https://en.wikipedia.org/wiki/Statue_of_Liberty) |
| Empire State Building | [Empire State Building](https://en.wikipedia.org/wiki/Empire_State_Building) | [Empire State Building](https://en.wikipedia.org/wiki/Empire_State_Building) |
| Chrysler Building | [Chrysler Building](https://en.wikipedia.org/wiki/Chrysler_Building) |  |
| One World Trade Center | [One World Trade Center](https://en.wikipedia.org/wiki/One_World_Trade_Center) |  |
| Brooklyn Bridge | [Brooklyn Bridge](https://en.wikipedia.org/wiki/Brooklyn_Bridge) |  |
| Flatiron Building | [Flatiron Building](https://en.wikipedia.org/wiki/Flatiron_Building) |  |
| Rockefeller Center | [30 Rockefeller Plaza](https://en.wikipedia.org/wiki/30_Rockefeller_Plaza) |  |
| Times Square ball | [Times Square Ball](https://en.wikipedia.org/wiki/Times_Square_Ball) | [Times Square Ball](https://en.wikipedia.org/wiki/Times_Square_Ball) |
| Central Park | [Central Park](https://en.wikipedia.org/wiki/Central_Park) |  |
| Grand Central Terminal | [Grand Central Terminal](https://en.wikipedia.org/wiki/Grand_Central_Terminal) |  |
| Metropolitan Museum of Art | [Metropolitan Museum of Art](https://en.wikipedia.org/wiki/Metropolitan_Museum_of_Art) |  |
| Washington Monument | [Washington Monument](https://en.wikipedia.org/wiki/Washington_Monument) | [Washington Monument](https://en.wikipedia.org/wiki/Washington_Monument) |
| Lincoln Memorial | [Lincoln Memorial](https://en.wikipedia.org/wiki/Lincoln_Memorial) |  |
| Lincoln Memorial statue | [Statue of Abraham Lincoln (Lincoln Memorial)](https://en.wikipedia.org/wiki/Statue_of_Abraham_Lincoln_%28Lincoln_Memorial%29) | [Statue of Abraham Lincoln (Lincoln Memorial)](https://en.wikipedia.org/wiki/Statue_of_Abraham_Lincoln_%28Lincoln_Memorial%29) |
| White House | [Wikidata](https://www.wikidata.org/wiki/Q35525) |  |
| US Capitol | [United States Capitol](https://en.wikipedia.org/wiki/United_States_Capitol) |  |
| Jefferson Memorial | [Jefferson Memorial](https://en.wikipedia.org/wiki/Jefferson_Memorial) |  |
| Pentagon | [The Pentagon](https://en.wikipedia.org/wiki/The_Pentagon) |  |
| Liberty Bell | [Liberty Bell](https://en.wikipedia.org/wiki/Liberty_Bell) | [Liberty Bell](https://en.wikipedia.org/wiki/Liberty_Bell) |
| Independence Hall | [Independence Hall](https://en.wikipedia.org/wiki/Independence_Hall) |  |
| Philadelphia City Hall | [Philadelphia City Hall](https://en.wikipedia.org/wiki/Philadelphia_City_Hall) |  |
| Bunker Hill Monument | [Bunker Hill Monument](https://en.wikipedia.org/wiki/Bunker_Hill_Monument) |  |
| Plymouth Rock |  | [Plymouth Rock](https://en.wikipedia.org/wiki/Plymouth_Rock) |
| Niagara Falls | [Niagara Falls](https://en.wikipedia.org/wiki/Niagara_Falls) |  |
| Willis Tower | [Willis Tower](https://en.wikipedia.org/wiki/Willis_Tower) |  |
| Cloud Gate | [Cloud Gate](https://en.wikipedia.org/wiki/Cloud_Gate) | [Cloud Gate](https://en.wikipedia.org/wiki/Cloud_Gate) |
| Gateway Arch | [Gateway Arch](https://en.wikipedia.org/wiki/Gateway_Arch) | [Gateway Arch](https://en.wikipedia.org/wiki/Gateway_Arch) |
| Mount Rushmore head | [Mount Rushmore](https://en.wikipedia.org/wiki/Mount_Rushmore) |  |
| Crazy Horse Memorial | [Crazy Horse Memorial](https://en.wikipedia.org/wiki/Crazy_Horse_Memorial) |  |
| Devils Tower | [Devils Tower](https://en.wikipedia.org/wiki/Devils_Tower) |  |
| Space Needle | [Space Needle](https://en.wikipedia.org/wiki/Space_Needle) | [Space Needle](https://en.wikipedia.org/wiki/Space_Needle) |
| Mount Rainier | [Mount Rainier](https://en.wikipedia.org/wiki/Mount_Rainier) |  |
| Golden Gate Bridge | [Golden Gate Bridge](https://en.wikipedia.org/wiki/Golden_Gate_Bridge) | [Golden Gate Bridge District](https://www.goldengate.org/bridge/history-research/statistics-data/design-construction-stats/) |
| Alcatraz | [Alcatraz Island](https://en.wikipedia.org/wiki/Alcatraz_Island) |  |
| Transamerica Pyramid | [Transamerica Pyramid](https://en.wikipedia.org/wiki/Transamerica_Pyramid) |  |
| Hollywood Sign | [Hollywood Sign](https://en.wikipedia.org/wiki/Hollywood_Sign) |  |
| Hollywood Sign letter | [Hollywood Sign](https://en.wikipedia.org/wiki/Hollywood_Sign) |  |
| Hoover Dam | [Hoover Dam](https://en.wikipedia.org/wiki/Hoover_Dam) | [US Bureau of Reclamation](https://www.usbr.gov/lc/hooverdam/faqs/damfaqs.html) |
| Las Vegas Strip | [Las Vegas Strip](https://en.wikipedia.org/wiki/Las_Vegas_Strip) |  |
| Welcome to Las Vegas sign | [Welcome to Fabulous Las Vegas sign](https://en.wikipedia.org/wiki/Welcome_to_Fabulous_Las_Vegas_sign) |  |
| Las Vegas Sphere | [Sphere (Las Vegas)](https://en.wikipedia.org/wiki/Sphere_%28Las_Vegas%29) |  |
| Stratosphere tower | [The Strat](https://en.wikipedia.org/wiki/The_Strat) |  |
| Grand Canyon | [Grand Canyon](https://en.wikipedia.org/wiki/Grand_Canyon) |  |
| Old Faithful | [Old Faithful](https://en.wikipedia.org/wiki/Old_Faithful) |  |
| Delicate Arch | [Delicate Arch](https://en.wikipedia.org/wiki/Delicate_Arch) |  |
| El Capitan | [El Capitan](https://en.wikipedia.org/wiki/El_Capitan) |  |
| Half Dome | [Half Dome](https://en.wikipedia.org/wiki/Half_Dome) |  |
| Yosemite Falls | [Yosemite Falls](https://en.wikipedia.org/wiki/Yosemite_Falls) |  |
| General Sherman tree | [General Sherman Tree](https://en.wikipedia.org/wiki/General_Sherman_Tree) | [General Sherman Tree](https://en.wikipedia.org/wiki/General_Sherman_Tree) |
| Denali | [Denali](https://en.wikipedia.org/wiki/Denali) |  |
| Mauna Kea | [Mauna Kea](https://en.wikipedia.org/wiki/Mauna_Kea) |  |
| Diamond Head | [Diamond Head, Hawaii](https://en.wikipedia.org/wiki/Diamond_Head%2C_Hawaii) |  |
| Alamo | [Alamo Mission](https://en.wikipedia.org/wiki/Alamo_Mission) |  |
| Cape Hatteras Lighthouse | [Cape Hatteras Lighthouse](https://en.wikipedia.org/wiki/Cape_Hatteras_Lighthouse) |  |
| Lake Pontchartrain Causeway | [Lake Pontchartrain Causeway](https://en.wikipedia.org/wiki/Lake_Pontchartrain_Causeway) |  |
| Mackinac Bridge | [Mackinac Bridge](https://en.wikipedia.org/wiki/Mackinac_Bridge) |  |
| CN Tower | [CN Tower](https://en.wikipedia.org/wiki/CN_Tower) | [CN Tower](https://en.wikipedia.org/wiki/CN_Tower) |
| Château Frontenac | [Château Frontenac](https://en.wikipedia.org/wiki/Ch%C3%A2teau_Frontenac) |  |
| Saint Joseph's Oratory | [Saint Joseph's Oratory](https://en.wikipedia.org/wiki/Saint_Joseph's_Oratory) |  |
| Peggys Point Lighthouse | [Peggys Point Lighthouse](https://en.wikipedia.org/wiki/Peggys_Point_Lighthouse) |  |
| Confederation Bridge | [Confederation Bridge](https://en.wikipedia.org/wiki/Confederation_Bridge) |  |
| Lake Louise | [Lake Louise (Alberta)](https://en.wikipedia.org/wiki/Lake_Louise_%28Alberta%29) |  |
| Chichen Itza | [Chichen Itza](https://en.wikipedia.org/wiki/Chichen_Itza) |  |
| Pyramid of the Sun | [Pyramid of the Sun](https://en.wikipedia.org/wiki/Pyramid_of_the_Sun) |  |
| Pyramid of the Moon | [Pyramid of the Moon](https://en.wikipedia.org/wiki/Pyramid_of_the_Moon) |  |
| Tulum castillo | [Tulum](https://en.wikipedia.org/wiki/Tulum) |  |
| Palace of Fine Arts in Mexico City | [Wikidata](https://www.wikidata.org/wiki/Q1139081) |  |
| Angel of Independence | [Angel of Independence](https://en.wikipedia.org/wiki/Angel_of_Independence) |  |
| Mexico City Metropolitan Cathedral | [Mexico City Metropolitan Cathedral](https://en.wikipedia.org/wiki/Mexico_City_Metropolitan_Cathedral) |  |
| Olmec colossal head | [Olmec colossal heads](https://en.wikipedia.org/wiki/Olmec_colossal_heads) | [Olmec colossal heads](https://en.wikipedia.org/wiki/Olmec_colossal_heads) |
| Tikal Temple IV | [Tikal Temple IV](https://en.wikipedia.org/wiki/Tikal_Temple_IV) |  |
| Panama Canal | [Panama Canal](https://en.wikipedia.org/wiki/Panama_Canal) |  |
| Bridge of the Americas | [Bridge of the Americas](https://en.wikipedia.org/wiki/Bridge_of_the_Americas) |  |
| Christ the Redeemer | [Christ the Redeemer (statue)](https://en.wikipedia.org/wiki/Christ_the_Redeemer_%28statue%29) | [Christ the Redeemer (statue)](https://en.wikipedia.org/wiki/Christ_the_Redeemer_%28statue%29) |
| Sugarloaf Mountain | [Sugarloaf Mountain](https://en.wikipedia.org/wiki/Sugarloaf_Mountain) |  |
| Copacabana Beach | [Copacabana, Rio de Janeiro](https://en.wikipedia.org/wiki/Copacabana%2C_Rio_de_Janeiro) |  |
| Selarón Steps | [Escadaria Selarón](https://en.wikipedia.org/wiki/Escadaria_Selar%C3%B3n) |  |
| Itaipu Dam | [Itaipu Dam](https://en.wikipedia.org/wiki/Itaipu_Dam) |  |
| Iguazu Falls | [Iguazu Falls](https://en.wikipedia.org/wiki/Iguazu_Falls) |  |
| Amazon River | [Amazon River](https://en.wikipedia.org/wiki/Amazon_River) |  |
| Obelisco de Buenos Aires | [Obelisco de Buenos Aires](https://en.wikipedia.org/wiki/Obelisco_de_Buenos_Aires) |  |
| Machu Picchu | [Machu Picchu](https://en.wikipedia.org/wiki/Machu_Picchu) |  |
| Sacsayhuamán stone |  | [Sacsayhuamán](https://en.wikipedia.org/wiki/Sacsayhuam%C3%A1n) |
| Nazca monkey | [Nazca lines](https://en.wikipedia.org/wiki/Nazca_lines) |  |
| Nazca hummingbird | [Nazca lines](https://en.wikipedia.org/wiki/Nazca_lines) |  |
| Easter Island moai | [Moai](https://en.wikipedia.org/wiki/Moai) | [Moai](https://en.wikipedia.org/wiki/Moai) |
| Angel Falls | [Angel Falls](https://en.wikipedia.org/wiki/Angel_Falls) |  |
| Aconcagua | [Aconcagua](https://en.wikipedia.org/wiki/Aconcagua) |  |
| Perito Moreno Glacier | [Perito Moreno Glacier](https://en.wikipedia.org/wiki/Perito_Moreno_Glacier) |  |
| Las Lajas Sanctuary | [Sanctuary of Las Lajas](https://en.wikipedia.org/wiki/Sanctuary_of_Las_Lajas) |  |
| Salar de Uyuni | [Salar de Uyuni](https://en.wikipedia.org/wiki/Salar_de_Uyuni) |  |
| Tiwanaku Gate of the Sun | [Gate of the Sun](https://en.wikipedia.org/wiki/Gate_of_the_Sun) | [Gate of the Sun](https://en.wikipedia.org/wiki/Gate_of_the_Sun) |
| Lighthouse of Alexandria | [Lighthouse of Alexandria](https://en.wikipedia.org/wiki/Lighthouse_of_Alexandria) |  |
| Colossus of Rhodes | [Colossus of Rhodes](https://en.wikipedia.org/wiki/Colossus_of_Rhodes) |  |
| Mausoleum at Halicarnassus | [Mausoleum at Halicarnassus](https://en.wikipedia.org/wiki/Mausoleum_at_Halicarnassus) |  |
| Mariana Trench | [Mariana Trench](https://en.wikipedia.org/wiki/Mariana_Trench) |  |
| International Space Station | [International Space Station](https://en.wikipedia.org/wiki/International_Space_Station) | [International Space Station](https://en.wikipedia.org/wiki/International_Space_Station) |

## Things

Rounded. Where only a weight or only a size is given, that is the only one the app holds.

| Name | Size | Weight |
|---|---|---|
| horse | [Horse](https://en.wikipedia.org/wiki/Horse) | [Horse](https://en.wikipedia.org/wiki/Horse) |
| draft horse | [Shire horse](https://en.wikipedia.org/wiki/Shire_horse) | [Draft horse](https://en.wikipedia.org/wiki/Draft_horse) |
| pony | [Connemara pony](https://en.wikipedia.org/wiki/Connemara_pony) |  |
| donkey | [Provence Donkey](https://en.wikipedia.org/wiki/Provence_Donkey) |  |
| cow | [Holstein Friesian](https://en.wikipedia.org/wiki/Holstein_Friesian) | [Holstein Friesian](https://en.wikipedia.org/wiki/Holstein_Friesian) |
| bull | [Hereford cattle](https://en.wikipedia.org/wiki/Hereford_cattle) | [Cattle](https://en.wikipedia.org/wiki/Cattle) |
| pig |  | [Pig](https://en.wikipedia.org/wiki/Pig) |
| sheep | [Suffolk sheep](https://en.wikipedia.org/wiki/Suffolk_sheep) | [Sheep](https://en.wikipedia.org/wiki/Sheep) |
| goat | [Saanen goat](https://en.wikipedia.org/wiki/Saanen_goat) | [Saanen goat](https://en.wikipedia.org/wiki/Saanen_goat) |
| chicken |  | [Leghorn chicken](https://en.wikipedia.org/wiki/Leghorn_chicken) |
| rooster |  | [Leghorn chicken](https://en.wikipedia.org/wiki/Leghorn_chicken) |
| duck | [Mallard](https://en.wikipedia.org/wiki/Mallard) | [Mallard](https://en.wikipedia.org/wiki/Mallard) |
| goose | [Canada goose](https://en.wikipedia.org/wiki/Canada_goose) | [Canada goose](https://en.wikipedia.org/wiki/Canada_goose) |
| turkey | [Wild turkey](https://en.wikipedia.org/wiki/Wild_turkey) | [Wild turkey](https://en.wikipedia.org/wiki/Wild_turkey) |
| dog | [Border Collie](https://en.wikipedia.org/wiki/Border_Collie) | [Border Collie](https://en.wikipedia.org/wiki/Border_Collie) |
| labrador | [Labrador Retriever](https://en.wikipedia.org/wiki/Labrador_Retriever) | [Labrador Retriever](https://en.wikipedia.org/wiki/Labrador_Retriever) |
| chihuahua | [Chihuahua (dog breed)](https://en.wikipedia.org/wiki/Chihuahua_%28dog_breed%29) | [Chihuahua (dog breed)](https://en.wikipedia.org/wiki/Chihuahua_%28dog_breed%29) |
| great dane | [Great Dane](https://en.wikipedia.org/wiki/Great_Dane) | [Great Dane](https://en.wikipedia.org/wiki/Great_Dane) |
| cat | [Cat](https://en.wikipedia.org/wiki/Cat) | [Cat](https://en.wikipedia.org/wiki/Cat) |
| rabbit |  | [Dutch rabbit](https://en.wikipedia.org/wiki/Dutch_rabbit) |
| hamster | [Golden hamster](https://en.wikipedia.org/wiki/Golden_hamster) | [Golden hamster](https://en.wikipedia.org/wiki/Golden_hamster) |
| guinea pig | [Guinea pig](https://en.wikipedia.org/wiki/Guinea_pig) | [Guinea pig](https://en.wikipedia.org/wiki/Guinea_pig) |
| mouse | [House mouse](https://en.wikipedia.org/wiki/House_mouse) | [House mouse](https://en.wikipedia.org/wiki/House_mouse) |
| rat | [Brown rat](https://en.wikipedia.org/wiki/Brown_rat) | [Brown rat](https://en.wikipedia.org/wiki/Brown_rat) |
| squirrel | [Eastern gray squirrel](https://en.wikipedia.org/wiki/Eastern_gray_squirrel) | [Eastern gray squirrel](https://en.wikipedia.org/wiki/Eastern_gray_squirrel) |
| hedgehog | [European hedgehog](https://en.wikipedia.org/wiki/European_hedgehog) | [European hedgehog](https://en.wikipedia.org/wiki/European_hedgehog) |
| raccoon | [Raccoon](https://en.wikipedia.org/wiki/Raccoon) | [Raccoon](https://en.wikipedia.org/wiki/Raccoon) |
| fox | [Red fox](https://en.wikipedia.org/wiki/Red_fox) | [Red fox](https://en.wikipedia.org/wiki/Red_fox) |
| wolf | [Wolf](https://en.wikipedia.org/wiki/Wolf) | [Wolf](https://en.wikipedia.org/wiki/Wolf) |
| coyote |  | [Coyote](https://en.wikipedia.org/wiki/Coyote) |
| deer | [White-tailed deer](https://en.wikipedia.org/wiki/White-tailed_deer) | [White-tailed deer](https://en.wikipedia.org/wiki/White-tailed_deer) |
| moose | [Moose](https://en.wikipedia.org/wiki/Moose) | [Moose](https://en.wikipedia.org/wiki/Moose) |
| elk | [Elk](https://en.wikipedia.org/wiki/Elk) | [Elk](https://en.wikipedia.org/wiki/Elk) |
| bear | [Grizzly bear](https://en.wikipedia.org/wiki/Grizzly_bear) | [Grizzly bear](https://en.wikipedia.org/wiki/Grizzly_bear) |
| black bear | [American black bear](https://en.wikipedia.org/wiki/American_black_bear) | [American black bear](https://en.wikipedia.org/wiki/American_black_bear) |
| polar bear | [Polar bear](https://en.wikipedia.org/wiki/Polar_bear) | [Polar bear](https://en.wikipedia.org/wiki/Polar_bear) |
| panda | [Giant panda](https://en.wikipedia.org/wiki/Giant_panda) | [Giant panda](https://en.wikipedia.org/wiki/Giant_panda) |
| lion |  | [Lion](https://en.wikipedia.org/wiki/Lion) |
| tiger | [Tiger](https://en.wikipedia.org/wiki/Tiger) | [Tiger](https://en.wikipedia.org/wiki/Tiger) |
| leopard | [Leopard](https://en.wikipedia.org/wiki/Leopard) | [Leopard](https://en.wikipedia.org/wiki/Leopard) |
| cheetah | [Cheetah](https://en.wikipedia.org/wiki/Cheetah) | [Cheetah](https://en.wikipedia.org/wiki/Cheetah) |
| elephant | [African bush elephant](https://en.wikipedia.org/wiki/African_bush_elephant) | [African bush elephant](https://en.wikipedia.org/wiki/African_bush_elephant) |
| asian elephant | [Asian elephant](https://en.wikipedia.org/wiki/Asian_elephant) | [Asian elephant](https://en.wikipedia.org/wiki/Asian_elephant) |
| giraffe | [Giraffe](https://en.wikipedia.org/wiki/Giraffe) | [Giraffe](https://en.wikipedia.org/wiki/Giraffe) |
| hippo | [Hippopotamus](https://en.wikipedia.org/wiki/Hippopotamus) | [Hippopotamus](https://en.wikipedia.org/wiki/Hippopotamus) |
| rhino | [White rhinoceros](https://en.wikipedia.org/wiki/White_rhinoceros) | [White rhinoceros](https://en.wikipedia.org/wiki/White_rhinoceros) |
| zebra | [Plains zebra](https://en.wikipedia.org/wiki/Plains_zebra) | [Plains zebra](https://en.wikipedia.org/wiki/Plains_zebra) |
| camel | [Dromedary](https://en.wikipedia.org/wiki/Dromedary) | [Dromedary](https://en.wikipedia.org/wiki/Dromedary) |
| llama | [Llama](https://en.wikipedia.org/wiki/Llama) | [Llama](https://en.wikipedia.org/wiki/Llama) |
| alpaca | [Alpaca](https://en.wikipedia.org/wiki/Alpaca) | [Alpaca](https://en.wikipedia.org/wiki/Alpaca) |
| kangaroo | [Red kangaroo](https://en.wikipedia.org/wiki/Red_kangaroo) | [Red kangaroo](https://en.wikipedia.org/wiki/Red_kangaroo) |
| koala | [Koala](https://en.wikipedia.org/wiki/Koala) | [Koala](https://en.wikipedia.org/wiki/Koala) |
| gorilla | [Western gorilla](https://en.wikipedia.org/wiki/Western_gorilla) | [Western gorilla](https://en.wikipedia.org/wiki/Western_gorilla) |
| chimpanzee | [Chimpanzee](https://en.wikipedia.org/wiki/Chimpanzee) | [Chimpanzee](https://en.wikipedia.org/wiki/Chimpanzee) |
| orangutan | [Orangutan](https://en.wikipedia.org/wiki/Orangutan) | [Orangutan](https://en.wikipedia.org/wiki/Orangutan) |
| monkey | [Rhesus macaque](https://en.wikipedia.org/wiki/Rhesus_macaque) | [Rhesus macaque](https://en.wikipedia.org/wiki/Rhesus_macaque) |
| sloth | [Brown-throated sloth](https://en.wikipedia.org/wiki/Brown-throated_sloth) | [Brown-throated sloth](https://en.wikipedia.org/wiki/Brown-throated_sloth) |
| otter | [North American river otter](https://en.wikipedia.org/wiki/North_American_river_otter) | [North American river otter](https://en.wikipedia.org/wiki/North_American_river_otter) |
| beaver | [North American beaver](https://en.wikipedia.org/wiki/North_American_beaver) | [North American beaver](https://en.wikipedia.org/wiki/North_American_beaver) |
| seal | [Harbor seal](https://en.wikipedia.org/wiki/Harbor_seal) | [Harbor seal](https://en.wikipedia.org/wiki/Harbor_seal) |
| walrus | [Walrus](https://en.wikipedia.org/wiki/Walrus) | [Walrus](https://en.wikipedia.org/wiki/Walrus) |
| dolphin | [Common bottlenose dolphin](https://en.wikipedia.org/wiki/Common_bottlenose_dolphin) | [Common bottlenose dolphin](https://en.wikipedia.org/wiki/Common_bottlenose_dolphin) |
| orca | [Orca](https://en.wikipedia.org/wiki/Orca) | [Orca](https://en.wikipedia.org/wiki/Orca) |
| blue whale | [Blue whale](https://en.wikipedia.org/wiki/Blue_whale) | [Blue whale](https://en.wikipedia.org/wiki/Blue_whale) |
| humpback whale | [Humpback whale](https://en.wikipedia.org/wiki/Humpback_whale) | [Humpback whale](https://en.wikipedia.org/wiki/Humpback_whale) |
| great white shark | [Great white shark](https://en.wikipedia.org/wiki/Great_white_shark) | [Great white shark](https://en.wikipedia.org/wiki/Great_white_shark) |
| goldfish | [Common goldfish](https://en.wikipedia.org/wiki/Common_goldfish) |  |
| salmon | [Atlantic salmon](https://en.wikipedia.org/wiki/Atlantic_salmon) | [Atlantic salmon](https://en.wikipedia.org/wiki/Atlantic_salmon) |
| tuna | [Atlantic bluefin tuna](https://en.wikipedia.org/wiki/Atlantic_bluefin_tuna) | [Atlantic bluefin tuna](https://en.wikipedia.org/wiki/Atlantic_bluefin_tuna) |
| octopus | [Common octopus](https://en.wikipedia.org/wiki/Common_octopus) | [Common octopus](https://en.wikipedia.org/wiki/Common_octopus) |
| lobster | [American lobster](https://en.wikipedia.org/wiki/American_lobster) | [American lobster](https://en.wikipedia.org/wiki/American_lobster) |
| penguin | [Emperor penguin](https://en.wikipedia.org/wiki/Emperor_penguin) | [Emperor penguin](https://en.wikipedia.org/wiki/Emperor_penguin) |
| ostrich | [Common ostrich](https://en.wikipedia.org/wiki/Common_ostrich) | [Common ostrich](https://en.wikipedia.org/wiki/Common_ostrich) |
| flamingo | [American flamingo](https://en.wikipedia.org/wiki/American_flamingo) | [American flamingo](https://en.wikipedia.org/wiki/American_flamingo) |
| owl | [Great horned owl](https://en.wikipedia.org/wiki/Great_horned_owl) | [Great horned owl](https://en.wikipedia.org/wiki/Great_horned_owl) |
| bald eagle | [Bald eagle](https://en.wikipedia.org/wiki/Bald_eagle) | [Bald eagle](https://en.wikipedia.org/wiki/Bald_eagle) |
| pigeon | [Rock dove](https://en.wikipedia.org/wiki/Rock_dove) | [Rock dove](https://en.wikipedia.org/wiki/Rock_dove) |
| hummingbird | [Ruby-throated hummingbird](https://en.wikipedia.org/wiki/Ruby-throated_hummingbird) | [Ruby-throated hummingbird](https://en.wikipedia.org/wiki/Ruby-throated_hummingbird) |
| crocodile | [Saltwater crocodile](https://en.wikipedia.org/wiki/Saltwater_crocodile) | [Saltwater crocodile](https://en.wikipedia.org/wiki/Saltwater_crocodile) |
| alligator | [American alligator](https://en.wikipedia.org/wiki/American_alligator) | [American alligator](https://en.wikipedia.org/wiki/American_alligator) |
| tortoise | [Aldabra giant tortoise](https://en.wikipedia.org/wiki/Aldabra_giant_tortoise) | [Aldabra giant tortoise](https://en.wikipedia.org/wiki/Aldabra_giant_tortoise) |
| komodo dragon | [Komodo dragon](https://en.wikipedia.org/wiki/Komodo_dragon) | [Komodo dragon](https://en.wikipedia.org/wiki/Komodo_dragon) |
| snake | [Ball python](https://en.wikipedia.org/wiki/Ball_python) | [Ball python](https://en.wikipedia.org/wiki/Ball_python) |
| bee | [PBS Nature](https://www.pbs.org/wnet/nature/animal-guide-honeybee/499) | [PBS Nature](https://www.pbs.org/wnet/nature/animal-guide-honeybee/499) |
| ant | [Black garden ant](https://en.wikipedia.org/wiki/Black_garden_ant) |  |
| tyrannosaurus | [Tyrannosaurus](https://en.wikipedia.org/wiki/Tyrannosaurus) | [Tyrannosaurus](https://en.wikipedia.org/wiki/Tyrannosaurus) |
| triceratops | [Triceratops](https://en.wikipedia.org/wiki/Triceratops) | [Triceratops](https://en.wikipedia.org/wiki/Triceratops) |
| velociraptor | [Velociraptor](https://en.wikipedia.org/wiki/Velociraptor) | [Velociraptor](https://en.wikipedia.org/wiki/Velociraptor) |
| person | [Human](https://en.wikipedia.org/wiki/Human) | [Human](https://en.wikipedia.org/wiki/Human) |
| baby | [Infant](https://en.wikipedia.org/wiki/Infant) | [Birth weight](https://en.wikipedia.org/wiki/Birth_weight) |
| toddler | [Toddler](https://en.wikipedia.org/wiki/Toddler) | [Toddler](https://en.wikipedia.org/wiki/Toddler) |
| sumo wrestler |  | [Sumo](https://en.wikipedia.org/wiki/Sumo) |
| car |  | [EPA, average for model year 2024](https://www.epa.gov/automotive-trends/highlights-automotive-trends-report) |
| sedan | [Honda Accord](https://en.wikipedia.org/wiki/Honda_Accord) | [Honda Accord](https://en.wikipedia.org/wiki/Honda_Accord) |
| suv | [Ford Explorer](https://en.wikipedia.org/wiki/Ford_Explorer) | [Ford Explorer](https://en.wikipedia.org/wiki/Ford_Explorer) |
| pickup truck | [Ford F-Series (fourteenth generation)](https://en.wikipedia.org/wiki/Ford_F-Series_%28fourteenth_generation%29) | [Ford F-Series (fourteenth generation)](https://en.wikipedia.org/wiki/Ford_F-Series_%28fourteenth_generation%29) |
| minivan | [Honda Odyssey (North America)](https://en.wikipedia.org/wiki/Honda_Odyssey_%28North_America%29) | [Toyota Sienna](https://en.wikipedia.org/wiki/Toyota_Sienna) |
| mini cooper | [Mini Hatch](https://en.wikipedia.org/wiki/Mini_Hatch) | [Mini Hatch](https://en.wikipedia.org/wiki/Mini_Hatch) |
| volkswagen beetle | [Volkswagen Beetle](https://en.wikipedia.org/wiki/Volkswagen_Beetle) | [Volkswagen Beetle](https://en.wikipedia.org/wiki/Volkswagen_Beetle) |
| tesla model 3 | [Tesla Model 3](https://en.wikipedia.org/wiki/Tesla_Model_3) | [Tesla Model 3](https://en.wikipedia.org/wiki/Tesla_Model_3) |
| toyota corolla | [Toyota Corolla (E210)](https://en.wikipedia.org/wiki/Toyota_Corolla_%28E210%29) | [Toyota Corolla (E210)](https://en.wikipedia.org/wiki/Toyota_Corolla_%28E210%29) |
| smart car | [Smart Fortwo](https://en.wikipedia.org/wiki/Smart_Fortwo) | [Smart Fortwo](https://en.wikipedia.org/wiki/Smart_Fortwo) |
| formula 1 car | [Formula One car](https://en.wikipedia.org/wiki/Formula_One_car) | [Formula One car](https://en.wikipedia.org/wiki/Formula_One_car) |
| motorcycle | [Honda 500 twins](https://en.wikipedia.org/wiki/Honda_500_twins) | [Honda 500 twins](https://en.wikipedia.org/wiki/Honda_500_twins) |
| vespa | [Motorcycle.com](https://www.motorcycle.com/specs/vespa/scooter/2025/primavera/150/detail.html) |  |
| bicycle |  | [Bicycle Warehouse](https://bicyclewarehouse.com/blogs/news/how-much-does-a-bicycle-weigh) |
| school bus | [Blue Bird Vision](https://en.wikipedia.org/wiki/Blue_Bird_Vision) | [Thomas Saf-T-Liner C2](https://en.wikipedia.org/wiki/Thomas_Saf-T-Liner_C2) |
| double-decker bus | [New Routemaster](https://en.wikipedia.org/wiki/New_Routemaster) | [New Routemaster](https://en.wikipedia.org/wiki/New_Routemaster) |
| semi truck |  | [Semi-trailer truck](https://en.wikipedia.org/wiki/Semi-trailer_truck) |
| fire engine | [Firefighter Now](https://firefighternow.com/how-much-do-fire-trucks-weigh-a-detailed-comparison/) | [Firefighter Now](https://firefighternow.com/how-much-do-fire-trucks-weigh-a-detailed-comparison/) |
| tractor | [Ford N-series tractor](https://en.wikipedia.org/wiki/Ford_N-series_tractor) | [Ford N-series tractor](https://en.wikipedia.org/wiki/Ford_N-series_tractor) |
| tank | [M1 Abrams](https://en.wikipedia.org/wiki/M1_Abrams) | [M1 Abrams](https://en.wikipedia.org/wiki/M1_Abrams) |
| golf cart | [Golf cart](https://en.wikipedia.org/wiki/Golf_cart) | [Golf Cart Tire Supply](https://www.golfcarttiresupply.com/blog/how-much-does-a-golf-cart-weigh/) |
| locomotive | [GE Evolution Series](https://en.wikipedia.org/wiki/GE_Evolution_Series) | [GE Evolution Series](https://en.wikipedia.org/wiki/GE_Evolution_Series) |
| airbus a380 | [Airbus A380](https://en.wikipedia.org/wiki/Airbus_A380) | [Airbus A380](https://en.wikipedia.org/wiki/Airbus_A380) |
| boeing 747 | [Boeing 747-400](https://en.wikipedia.org/wiki/Boeing_747-400) | [Boeing 747-400](https://en.wikipedia.org/wiki/Boeing_747-400) |
| boeing 737 | [Boeing 737 Next Generation](https://en.wikipedia.org/wiki/Boeing_737_Next_Generation) | [Boeing 737 Next Generation](https://en.wikipedia.org/wiki/Boeing_737_Next_Generation) |
| cessna 172 | [Textron Aviation](https://cessna.txtav.com/en/piston/cessna-skyhawk) | [Textron Aviation](https://cessna.txtav.com/en/piston/cessna-skyhawk) |
| helicopter |  | [Robinson Helicopter](https://www.robinsonheli.com/helicopters/r44-raven-ii-clipper-ii) |
| hot air balloon |  | [Hot air balloon](https://en.wikipedia.org/wiki/Hot_air_balloon) |
| space shuttle | [Space Shuttle orbiter](https://en.wikipedia.org/wiki/Space_Shuttle_orbiter) | [Space Shuttle orbiter](https://en.wikipedia.org/wiki/Space_Shuttle_orbiter) |
| saturn v | [Saturn V](https://en.wikipedia.org/wiki/Saturn_V) | [Saturn V](https://en.wikipedia.org/wiki/Saturn_V) |
| titanic | [Titanic](https://en.wikipedia.org/wiki/Titanic) | [Titanic](https://en.wikipedia.org/wiki/Titanic) |
| aircraft carrier | [Nimitz-class aircraft carrier](https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier) | [Nimitz-class aircraft carrier](https://en.wikipedia.org/wiki/Nimitz-class_aircraft_carrier) |
| canoe | [Canoe](https://en.wikipedia.org/wiki/Canoe) | [Canoe](https://en.wikipedia.org/wiki/Canoe) |
| kayak | [Kayak](https://en.wikipedia.org/wiki/Kayak) | [OutdoorGearLab](https://outdoorgearlab.com/reviews/paddling/kayak/old-town-vapor-10) |
| football field | [American football field](https://en.wikipedia.org/wiki/American_football_field) |  |
| marathon | [Marathon](https://en.wikipedia.org/wiki/Marathon) |  |
| basketball hoop | [Backboard (basketball)](https://en.wikipedia.org/wiki/Backboard_%28basketball%29) |  |
| moon | [Moon](https://en.wikipedia.org/wiki/Moon) | [Moon](https://en.wikipedia.org/wiki/Moon) |
| earth | [Earth](https://en.wikipedia.org/wiki/Earth) | [Earth](https://en.wikipedia.org/wiki/Earth) |
| sun | [Sun](https://en.wikipedia.org/wiki/Sun) | [Sun](https://en.wikipedia.org/wiki/Sun) |
| refrigerator | [Whirlpool specification sheet](https://static.pcrichard.com/docs/WRT311FZDW_Specifications-Sheet_01.pdf) | [Engineer Fix](https://engineerfix.com/how-many-pounds-does-a-refrigerator-weigh/) |
| washing machine | [Whirlpool specification sheet](https://assets.ajmadison.com/ajmadison/itemdocs/ProductSpecs_WTW4855HW.pdf) | [Whirlpool specification sheet](https://assets.ajmadison.com/ajmadison/itemdocs/ProductSpecs_WTW4855HW.pdf) |
| dishwasher | [Whirlpool dishwasher listing](https://www.snyderdiamond.com/products/Whirlpool/whirl/wdf520padm.html) | [Whirlpool dishwasher listing](https://www.snyderdiamond.com/products/Whirlpool/whirl/wdf520padm.html) |
| microwave | [Panasonic](https://help.na.panasonic.com/answers/features-and-specifications-microwave-oven-nn-sn686sr/) | [Panasonic](https://help.na.panasonic.com/answers/features-and-specifications-microwave-oven-nn-sn686sr/) |
| toaster | [Cuisinart toaster listing](https://www.webstaurantstore.com/conair-cuisinart-cpt-122wh-2-slice-white-compact-toaster-120v-900w/930CPT122WH.html) | [Cuisinart toaster listing](https://www.webstaurantstore.com/conair-cuisinart-cpt-122wh-2-slice-white-compact-toaster-120v-900w/930CPT122WH.html) |
| sofa | [IKEA](https://www.ikea.com/lv/en/p/ektorp-3-seat-sofa-kilanda-light-beige-s69509010/) | [IKEA](https://www.ikea.com/lv/en/p/ektorp-3-seat-sofa-kilanda-light-beige-s69509010/) |
| queen bed | [Bed size](https://en.wikipedia.org/wiki/Bed_size) | [Amerisleep, queen mattress](https://amerisleep.com/blog/how-much-does-a-mattress-weigh/) |
| chair | [IKEA](https://www.ikea.com/us/en/p/stefan-chair-brown-black-00211088/) | [IKEA](https://www.ikea.com/us/en/p/stefan-chair-brown-black-00211088/) |
| bathtub | [Kohler](https://techcomm.kohler.com/techcomm/pdf/K-715_spec_US-CA_Kohler_en.pdf) | [Kohler](https://techcomm.kohler.com/techcomm/pdf/K-715_spec_US-CA_Kohler_en.pdf) |
| toilet |  | [Engineer Fix](https://engineerfix.com/how-much-does-a-toilet-weigh-with-weight-ranges/) |
| grand piano | [Piano](https://en.wikipedia.org/wiki/Piano) | [Piano](https://en.wikipedia.org/wiki/Piano) |
| piano | [Yamaha](https://usa.yamaha.com/products/musical_instruments/pianos/upright_pianos/b_series/specs.html) | [Yamaha](https://usa.yamaha.com/products/musical_instruments/pianos/upright_pianos/b_series/specs.html) |
| guitar | [Classical guitar](https://en.wikipedia.org/wiki/Classical_guitar) |  |
| violin |  | [Violinspiration](https://violinspiration.com/how-much-does-a-violin-weigh/) |
| cello | [Cello](https://en.wikipedia.org/wiki/Cello) | [Violinspiration](https://violinspiration.com/how-much-does-a-violin-weigh/) |
| laptop | [MacBook Air](https://en.wikipedia.org/wiki/MacBook_Air) | [MacBook Air (Apple silicon)](https://en.wikipedia.org/wiki/MacBook_Air_%28Apple_silicon%29) |
| phone | [IPhone 15](https://en.wikipedia.org/wiki/IPhone_15) | [IPhone 16](https://en.wikipedia.org/wiki/IPhone_16) |
| television | [LG](https://www.lg.com/uk/tvs-soundbars/4k-uhd-tvs/55uq80006lb/) | [LG](https://www.lg.com/uk/tvs-soundbars/4k-uhd-tvs/55uq80006lb/) |
| book | [Paperback](https://en.wikipedia.org/wiki/Paperback) |  |
| bowling ball | [Bowling ball](https://en.wikipedia.org/wiki/Bowling_ball) | [Bowling ball](https://en.wikipedia.org/wiki/Bowling_ball) |
| basketball | [Basketball (ball)](https://en.wikipedia.org/wiki/Basketball_%28ball%29) | [Basketball (ball)](https://en.wikipedia.org/wiki/Basketball_%28ball%29) |
| football | [NFL rulebook](https://operations.nfl.com/media/4693/2020-nfl-rulebook.pdf) | [Ball (gridiron football)](https://en.wikipedia.org/wiki/Ball_%28gridiron_football%29) |
| soccer ball | [Ball (association football)](https://en.wikipedia.org/wiki/Ball_%28association_football%29) | [Ball (association football)](https://en.wikipedia.org/wiki/Ball_%28association_football%29) |
| baseball | [Baseball (ball)](https://en.wikipedia.org/wiki/Baseball_%28ball%29) | [Baseball (ball)](https://en.wikipedia.org/wiki/Baseball_%28ball%29) |
| baseball bat | [Baseball bat](https://en.wikipedia.org/wiki/Baseball_bat) | [Baseball bat](https://en.wikipedia.org/wiki/Baseball_bat) |
| tennis ball | [International Tennis Federation](https://www.world.tennis/media/14859/2026-itf-ball-approval-procedures.pdf) | [International Tennis Federation](https://www.world.tennis/media/14859/2026-itf-ball-approval-procedures.pdf) |
| golf ball | [Golf ball](https://en.wikipedia.org/wiki/Golf_ball) | [Golf ball](https://en.wikipedia.org/wiki/Golf_ball) |
| brick | [Brick](https://en.wikipedia.org/wiki/Brick) | [Engineer Fix](https://engineerfix.com/how-much-does-a-brick-weigh/) |
| cinder block | [Concrete block](https://en.wikipedia.org/wiki/Concrete_block) | [Home Depot](https://www.homedepot.com/p/8-in-x-16-in-x-8-in-37-5-lbs-Concrete-Block-3306680000/202535901) |
| gold bar | [Good Delivery](https://en.wikipedia.org/wiki/Good_Delivery) | [Good Delivery](https://en.wikipedia.org/wiki/Good_Delivery) |
| bag of cement |  | [Quikrete](https://www.quikrete.com/productlines/PortlandCement.asp) |
| suitcase | [Suitcase](https://en.wikipedia.org/wiki/Suitcase) | [Baggage allowance](https://en.wikipedia.org/wiki/Baggage_allowance) |
| penny | [Penny (United States coin)](https://en.wikipedia.org/wiki/Penny_%28United_States_coin%29) | [Penny (United States coin)](https://en.wikipedia.org/wiki/Penny_%28United_States_coin%29) |
| quarter | [Quarter (United States coin)](https://en.wikipedia.org/wiki/Quarter_%28United_States_coin%29) | [Quarter (United States coin)](https://en.wikipedia.org/wiki/Quarter_%28United_States_coin%29) |
| dollar bill | [United States one-dollar bill](https://en.wikipedia.org/wiki/United_States_one-dollar_bill) | [US Bureau of Engraving and Printing](https://www.bep.gov/currency/faqs) |
| paperclip |  | [Paper clip](https://en.wikipedia.org/wiki/Paper_clip) |
| pencil | [Pencil](https://en.wikipedia.org/wiki/Pencil) | [Wow Pencils](https://wowpencils.com/pencil-weight-and-length/) |
| bowl of soup |  | [USDA National Nutrient Database SR28](https://catalog.data.gov/dataset/composition-of-foods-raw-processed-prepared-usda-national-nutrient-database-for-standar-28) |
| apple |  | [US Food and Drug Administration](https://www.fda.gov/food/food-labeling-nutrition/raw-fruits-poster-text-version-accessible-version) |
| orange |  | [US Food and Drug Administration](https://www.fda.gov/food/food-labeling-nutrition/raw-fruits-poster-text-version-accessible-version) |
| grape |  | [USDA National Nutrient Database SR28](https://catalog.data.gov/dataset/composition-of-foods-raw-processed-prepared-usda-national-nutrient-database-for-standar-28) |
| strawberry |  | [US Food and Drug Administration](https://www.fda.gov/food/food-labeling-nutrition/raw-fruits-poster-text-version-accessible-version) |
| watermelon |  | [National Watermelon Promotion Board](https://www.watermelon.org/wp-content/uploads/2026/03/State-of-the-Category-Baseline-Study-Final.pdf) |
| pineapple |  | [Pineapple](https://en.wikipedia.org/wiki/Pineapple) |
| pumpkin |  | [Pumpkin](https://en.wikipedia.org/wiki/Pumpkin) |
| potato |  | [USDA National Nutrient Database SR28](https://catalog.data.gov/dataset/composition-of-foods-raw-processed-prepared-usda-national-nutrient-database-for-standar-28) |
| egg |  | [Chicken egg sizes](https://en.wikipedia.org/wiki/Chicken_egg_sizes) |
| pizza | [USDA National Nutrient Database SR28](https://catalog.data.gov/dataset/composition-of-foods-raw-processed-prepared-usda-national-nutrient-database-for-standar-28) | [USDA National Nutrient Database SR28](https://catalog.data.gov/dataset/composition-of-foods-raw-processed-prepared-usda-national-nutrient-database-for-standar-28) |
| hamburger |  | [USDA National Nutrient Database SR28](https://catalog.data.gov/dataset/composition-of-foods-raw-processed-prepared-usda-national-nutrient-database-for-standar-28) |
| hot dog |  | [USDA National Nutrient Database SR28](https://catalog.data.gov/dataset/composition-of-foods-raw-processed-prepared-usda-national-nutrient-database-for-standar-28) |
| loaf of bread |  | [H-E-B](https://www.heb.com/product-detail/wonder-classic-white-sliced-bread-20-oz/2197279) |
| wheel of parmesan | [Parmesan](https://en.wikipedia.org/wiki/Parmesan) | [Parmesan](https://en.wikipedia.org/wiki/Parmesan) |
| bottle of wine |  | [Wine bottle](https://en.wikipedia.org/wiki/Wine_bottle) |
| can of soda | [Drink can](https://en.wikipedia.org/wiki/Drink_can) | [USDA National Nutrient Database SR28](https://catalog.data.gov/dataset/composition-of-foods-raw-processed-prepared-usda-national-nutrient-database-for-standar-28) |
| christmas tree | [Christmas tree](https://en.wikipedia.org/wiki/Christmas_tree) |  |
| redwood | [Sequoia sempervirens](https://en.wikipedia.org/wiki/Sequoia_sempervirens) |  |
| sunflower | [Common sunflower](https://en.wikipedia.org/wiki/Common_sunflower) |  |
| banana | [USDA data at MyFoodData](https://tools.myfooddata.com/nutrition-facts/173944/wt5) | [USDA data at MyFoodData](https://tools.myfooddata.com/nutrition-facts/173944/wt5) |
| doll | [Barbie](https://en.wikipedia.org/wiki/Barbie) |  |
