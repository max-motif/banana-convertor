{
const $ = id => document.getElementById(id);
const WHOLE = 0.184, PEELED = 0.118, LEN = 0.19, WIDE = 0.035, PEEL = 0.0175, SMOOTHIE = 0.000124, GALLON = 0.003785411784, LB = 0.45359237;
const LAST = 2026, FIRST = 1920;

// ---------- data ----------
// To add a price: add rows to data/prices.js and one entry here.
const HS = 'https://www2.census.gov/library/publications/1960/compendia/hist_stats_colonial-1957/hist_stats_colonial-1957-ch';
const CENSUS = [['Historical Statistics of the United States, to 1970', 'https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chE.pdf'], ['the 1977 Statistical Abstract', 'https://www2.census.gov/library/publications/1977/compendia/statab/98ed/1977-07.pdf'], ['the 1978 Statistical Abstract', 'https://www2.census.gov/library/publications/1978/compendia/statab/99ed/1978-06.pdf']];
const BLS = id => ['US Bureau of Labor Statistics', 'https://fred.stlouisfed.org/data/' + id];
const FOOD = 'Shelf prices in US cities. Figures to 1977 are yearly averages from Census Bureau tables, and later ones are the July price each year. ';
// part: the share of the published unit that is charted, such as one apple out of a pound.
// words: names that mean this price. dated: names that mean it only when a year or “price of” is given.
const SERIES = {
  rochester: { group: 'Learning and living', chip: 'Private college tuition', name: 'A year of tuition at the University of Rochester', words: ['tuition', 'education', 'college', 'private college', 'university'], src: [['University of Rochester', 'https://www.sas.rochester.edu/his/sites/campus-history/tuition.htm']], note: 'One private university, shown because it publishes a tuition for every year of the century.' },
  public: { group: 'Learning and living', chip: 'Public college tuition', name: 'A year of tuition at a public four-year college', words: ['public college', 'public university', 'state college'], src: [['National Center for Education Statistics', 'https://nces.ed.gov/programs/digest/d24/tables/dt24_330.10.asp']], note: 'US average for in-state tuition and required fees.' },
  house: { group: 'Learning and living', chip: 'New house', name: 'The median new house', words: ['house', 'home', 'new house', 'houses'], src: [['US Census Bureau and HUD', 'https://fred.stlouisfed.org/data/MSPNHSUSA']], note: 'Median sales price of new houses sold in the US. Houses have also grown over the period.' },
  text: { group: 'Learning and living', chip: 'Calculus textbook', name: 'A calculus textbook', words: ['textbook', 'math textbook', 'maths textbook', 'calculus textbook', 'college textbook', 'math book', 'calculus book'], src: [['the Mathematical Gazette', 'https://www.cambridge.org/core/journals/mathematical-gazette/article/abs/calculus-and-analytic-geometry-by-gb-thomas-2nd-edition-pp-xi-731-850-1953-addisonwesley-press-cambridge-mass/776134D62019E4047D7457E6E0F1310F'], ['a 2004 congressional hearing', 'https://www.govinfo.gov/content/pkg/CHRG-108hhrg94936/html/CHRG-108hhrg94936.htm'], ['the textbook price index', 'https://www.in2013dollars.com/Educational-books-and-supplies/price-inflation/1967']], note: 'Bought new. Two real prices, Thomas in 1953 ($8.50) and Stewart in 2003 (about $130). Every other year is the 2003 price moved by the official index for school and college books, so it is an estimate.' },
  rent: { group: 'Learning and living', chip: 'Studio apartment, a month', name: 'A month’s rent on a studio apartment', words: ['rent', 'monthly rent', 'apartment', 'studio apartment', 'one room apartment', 'one-room apartment', 'apartment rent', 'studio'], src: [['US Census Bureau, by number of bedrooms', 'https://www2.census.gov/programs-surveys/acs/summary_file/'], ['the Census of Housing', 'https://www2.census.gov/programs-surveys/decennial/tables/time-series/coh-grossrents/grossrents-unadj.txt']], note: 'Median US rent with utilities for a home with no separate bedroom, from 2015. Earlier years are the median for all rentals, scaled down to 83% of it, the studio share in 2015.' },
  wage: { group: 'Learning and living', chip: 'Hour at minimum wage', name: 'An hour at the federal minimum wage', words: ['minimum wage', 'hour of minimum wage', 'wage'], src: [['US Department of Labor', 'https://www.dol.gov/agencies/whd/minimum-wage/history/chart']], note: 'The federal rate in force on July 1 of each year. Many states now set a higher one.', earns: true },
  car: { group: 'Getting about', chip: 'New car', name: 'The average new car', words: ['new car', 'new cars'], dated: ['car', 'automobile', 'auto', 'cars'], src: [['Historical Statistics of the United States', HS + 'Q.pdf'], ['US Bureau of Economic Analysis figures', 'https://truedrivingcost.com/articles/average-new-car-price-over-time']], note: 'Two measures. Up to 1957 it is the factory’s wholesale price, before the dealer’s share; from 1967 it is what buyers paid. Few cars were made for sale from 1942 to 1945.' },
  horse: { group: 'Getting about', chip: 'Horse', name: 'The average horse', words: ['farm horse'], dated: ['horse', 'horses'], src: [['Historical Statistics of the United States', HS + 'K.pdf'], ['US Department of Agriculture', 'https://esmis.nal.usda.gov/publication/meat-animals-production-disposition-and-income'], ['the USDA equine survey', 'https://esmis.nal.usda.gov/sites/default/release-files/cz30ps676/mc87pt708/9593tz458/equi1999.txt'], ['University of Maine figure, via Horses Only', 'https://horsesonly.com/horse-industry/']], note: 'Average value of a horse on a US farm each January, with mules counted in from 1951. The government stopped valuing farm horses each year after 1960, once tractors had replaced them. 1997 and 1998 come from a one-off USDA survey of horses sold, mostly riding and racing animals, and 2017 is a going price for a riding horse, so they are a different kind of horse.' },
  tractor: { group: 'Getting about', chip: 'Tractor', name: 'A new farm tractor', words: ['farm tractor', 'new tractor', 'price of a tractor'], dated: ['tractor', 'tractors'], src: [['USDA prices paid by farmers, 1935 to 1960', 'https://esmis.nal.usda.gov/sites/default/release-files/pg15bd90t/sn00b2032/n583xz17v/frmexpeninc_Prices_Paid_by_Farmers_for_Commodities_and_Services__1910-60.pdf'], ['USDA annual summaries', 'https://esmis.nal.usda.gov/publication/agricultural-prices-summary'], ['USDA Agricultural Prices', 'https://esmis.nal.usda.gov/publication/agricultural-prices']], note: 'What US farmers paid for a 50 to 59 horsepower tractor, a modest one today. Before 1959 it is estimated from the next size USDA priced, 30 to 39 horsepower. USDA stopped listing tractor prices after 2014.' },
  train: { group: 'Getting about', chip: 'Train, New York to Boston', name: 'A New York to Boston train ride', words: ['train ride', 'train ticket', 'train fare', 'amtrak', 'amtrak ticket', 'train from new york to boston', 'train from ny to boston', 'train ny to boston', 'ny to boston'], src: [['Historical Statistics of the United States', HS + 'Q.pdf'], ['US Bureau of Transportation Statistics', 'https://www.bts.gov/archive/publications/national_transportation_statistics/2012/table_03_20'], ['Boston Uncovered', 'https://bostonuncovered.com/cheap-amtrak-tickets-boston-nyc/']], note: 'Mostly an estimate: 231 miles at the average US rail fare per mile. 1971 is Amtrak’s real fare. Fares on this busy route now run well above that average, and the figures found stop in 2010.' },
  flight: { group: 'Getting about', chip: 'Flight, New York to San Francisco', name: 'A one-way flight between New York and San Francisco', words: ['flight', 'plane ticket', 'airfare', 'plane fare', 'airline ticket', 'ny to sf', 'flight from ny to sf', 'plane ticket from ny to sf', 'plane ticket ny to sf', 'flight from new york to san francisco', 'plane ticket from new york to san francisco'], src: [['US Department of Transportation', 'https://data.transportation.gov/Aviation/Consumer-Airfare-Report-Table-1-Top-1-000-Contiguo/4f3n-jbg2']], note: 'Average fare paid one way, all airports in both areas. 2026 covers the first half of the year.' },
  subway: { group: 'Getting about', chip: 'Subway ride, New York', name: 'A New York subway ride', words: ['subway', 'subway fare', 'subway ride', 'nyc subway', 'new york subway'], src: [['6sqft', 'https://www.6sqft.com/all-the-mta-fare-hikes-over-the-last-100-years-plus-a-video-of-when-it-cost-just-15-cents/'], ['CBS News', 'https://www.cbsnews.com/newyork/news/mta-fare-hikes-nyc-subway-ride-cost-2026']], note: 'The base fare at the end of each year. It was a nickel from 1904 to 1948.' },
  gas: { group: 'Getting about', chip: 'Gallon of gasoline', name: 'A gallon of gasoline', words: ['gas', 'gasoline', 'gallon of gas', 'gallon of gasoline', 'petrol'], src: [['US Department of Energy', 'https://afdc.energy.gov/data/widgets/10641']], note: 'Leaded regular until 1975, unleaded regular after. Taxes included.' },
  power: { group: 'Bills', chip: 'Electricity, a month', name: 'A month of household electricity', words: ['electricity', 'electric bill', 'electricity bill', 'power bill', 'month of electricity', 'utilities'], src: [['Historical Statistics of the United States', 'https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p2-chS.pdf'], ['the Statistical Abstract', 'https://www2.census.gov/library/publications/2011/compendia/statab/131ed/tables/12s0952.pdf'], ['US Energy Information Administration', 'https://www.eia.gov/electricity/sales_revenue_price/pdf/table_5A.pdf']], note: 'The average home’s actual bill. Homes use far more than they did: about 28 kWh a month in 1920 and 863 in 2024.' },
  phone: { group: 'Bills', chip: 'Home phone, a month', name: 'A month of home telephone', words: ['phone bill', 'telephone bill', 'landline', 'home phone', 'telephone service'], src: [['Columbia Business School', 'https://business.columbia.edu/sites/default/files-efs/imce-uploads/CITI/Articles/Pricing%20of%20Telephone%20Services.pdf'], ['the FCC', 'https://docs.fcc.gov/public/attachments/DOC-284934A1.pdf']], note: 'Unlimited local calls on a home line, long distance extra. From 1986 the figure also counts taxes and wiring, which adds about $1.50. The FCC table found stops in 2007.' },
  mobile: { group: 'Bills', chip: 'Cell phone, a month', name: 'A month of cell phone service', words: ['cell phone plan', 'phone plan', 'cell phone bill', 'mobile plan', 'cell phone service', 'mobile phone plan'], src: [['the Statistical Abstract', 'https://www2.census.gov/library/publications/2011/compendia/statab/131ed/tables/12s1149.pdf'], ['Statista', 'https://statista.com/statistics/185866/average-monthly-mobile-wireless-bill-in-the-united-states-since-june-1988'], ['Light Reading', 'https://lightreading.com/wireless/inflation-mostly-skipped-the-wireless-bill']], note: 'The industry’s average for one line, service only, phone not included. Nothing comparable was found for 2011 to 2024.' },
  net: { group: 'Bills', chip: 'Home internet, a month', name: 'A month of home internet', words: ['internet', 'internet plan', 'internet bill', 'home internet', 'broadband', 'wifi', 'internet service'], src: [['Engadget', 'https://engadget.com/2311774/home-internet-2001-vs-2026-cost/'], ['Pew Research Center, 2006', 'https://www.pewresearch.org/internet/2006/05/28/part-1-broadband-adoption-in-the-united-states/markdown'], ['Pew, 2009', 'https://www.pewresearch.org/internet/2009/06/17/connections-costs-and-choices/markdown'], ['Consumer Reports', 'https://www.consumerreports.org/media-room/press-releases/2022/11/consumer-reports-investigation-into-broadband-finds-consumers-saddled-with-confusing-bills-high-prices-and-lack-of-competitive-choices']], note: 'Broadband, not dial-up. Seven snapshots from different surveys, joined by straight lines. Speeds are many times faster now.' },
  bread: { group: 'Groceries', chip: 'Pound of bread', name: 'A pound of white bread', words: ['pound of bread', 'price of bread'], dated: ['bread', 'loaf of bread', 'white bread'], src: [BLS('APU0000702111'), ...CENSUS], note: FOOD },
  peanut: { group: 'Groceries', chip: 'Pound of peanut butter', name: 'A pound of peanut butter', words: ['peanut butter', 'pound of peanut butter'], dated: ['jar of peanut butter'], src: [BLS('APU0000716141')], note: 'US city average, July of each year. The Bureau of Labor Statistics stopped publishing it after 2017.' },
  eggs: { group: 'Groceries', chip: 'Dozen eggs', name: 'A dozen eggs', words: ['dozen eggs'], dated: ['eggs', 'egg carton', 'carton of eggs'], src: [BLS('APU0000708111'), ...CENSUS], note: FOOD },
  milk: { group: 'Groceries', chip: 'Gallon of milk', name: 'A gallon of milk', words: [], dated: ['milk', 'gallon of milk'], src: [BLS('APU0000709112'), ...CENSUS], note: FOOD + 'Before 1978 it is twice the half-gallon price, delivered to the door until 1970 and from a store after that.' },
  coffee: { group: 'Groceries', chip: 'Pound of ground coffee', name: 'A pound of ground coffee', words: ['pound of coffee', 'ground coffee'], dated: ['coffee'], src: [BLS('APU0000717311'), ...CENSUS], note: FOOD },
  beef: { group: 'Groceries', chip: 'Pound of ground beef', name: 'A pound of ground beef', words: ['ground beef', 'pound of beef', 'pound of ground beef'], dated: ['beef', 'hamburger'], src: [BLS('APU0000703112'), ...CENSUS], note: FOOD.trim() },
  chicken: { group: 'Groceries', chip: 'Pound of chicken', name: 'A pound of chicken', words: ['pound of chicken'], dated: ['chicken', 'whole chicken', 'frying chicken'], src: [BLS('APU0000706111'), ...CENSUS, ['National Chicken Council', 'https://www.nationalchickencouncil.org/?p=7455'], ['the poultry price index', 'https://officialdata.org/Poultry/price-inflation']], note: 'Whole chicken in US stores. Published prices from 1969, plus 1960 and 1965; the other years back to 1935 are worked out from a poultry price index and are good to about 10%.' },
  banana: { group: 'Fruit', chip: 'Banana', name: 'A banana', words: [], dated: ['banana', 'bananas', 'one banana'], src: [['BLS average prices', 'https://fred.stlouisfed.org/data/APU0000711211'], ['a banana price index', 'https://www.in2013dollars.com/Bananas/price-inflation/1950'], ['New York prices', 'https://fred.stlouisfed.org/data/M04037US35620M263NNBR']], note: 'One whole 184 g banana, peel on. Switch to Dollars to see the price everything else here is divided by.' },
  apples: { group: 'Fruit', chip: 'Apple', name: 'An apple', part: .4, words: [], dated: ['apple', 'apples'], src: [['the apple price index and US average prices', 'https://www.in2013dollars.com/apples/price-inflation'], ...CENSUS], note: 'Published by the pound, counted here as two and a half medium apples to the pound. Published US average prices for 1965, 1969 to 1977 and 1980 to 2016, Red Delicious in the later span. The other years are worked out from the apple price index, which starts in 1939, and are good to about 15%.' },
  oranges: { group: 'Fruit', chip: 'Orange', name: 'An orange', part: 1 / 12, words: [], dated: ['orange', 'oranges'], src: [...CENSUS, BLS('APU0000711311')], note: 'One twelfth of the price of a dozen until 1977. From 1980 it is the March price of navel oranges by the pound, counted as 2.7 oranges to the pound.' },
  lemons: { group: 'Fruit', chip: 'Lemon', name: 'A lemon', part: 1 / 4.2, words: [], dated: ['lemon', 'lemons'], src: [BLS('APU0000711412')], note: 'US city average, July of each year. Published by the pound, counted as 4.2 lemons to the pound.' },
  grapefruit: { group: 'Fruit', chip: 'Grapefruit', name: 'A grapefruit', part: 1, words: [], dated: ['grapefruit', 'grapefruits'], src: [BLS('APU0000711411')], note: 'US city average, March of each year. Published by the pound, counted as one grapefruit to the pound.' },
  grapes: { group: 'Fruit', chip: 'Grape', name: 'A single grape', part: 1 / 90, words: [], dated: ['grape', 'grapes', 'single grape'], src: [BLS('APU0000711417')], note: 'Thompson seedless, US city average, July of each year. Published by the pound, counted as 90 grapes to the pound. The figures stop in 2021.' },
  strawberries: { group: 'Fruit', chip: 'Strawberry', name: 'A strawberry', part: 1 / 28, words: [], dated: ['strawberry', 'strawberries'], src: [BLS('APU0000711415')], note: 'US city average, May of each year. Published for a 12-ounce pint, counted as 28 medium berries.' },
  watermelon: { group: 'Fruit', chip: 'Watermelon, whole', name: 'A whole watermelon', part: 14, words: [], dated: ['watermelon', 'watermelons', 'whole watermelon'], src: [['farm prices', 'https://corpora.tika.apache.org/base/docs/govdocs1/122/122609.pdf'], ['the National Watermelon Promotion Board', 'https://www.watermelon.org/wp-content/uploads/2026/03/State-of-the-Category-Baseline-Study-Final.pdf'], ['USDA shop prices', 'https://ers.usda.gov/data-products/charts-of-note/115603']], note: 'A 14-pound melon, the average sold in 2025. Shop prices from 2016. Before that they are estimated from California farm prices, taking the shop price as 2.65 times the farm price, as it was in 1973, so read them as rough.' },
  gold: { group: 'Commodities', chip: 'Ounce of gold', name: 'An ounce of gold', words: ['gold', 'ounce of gold', 'oz of gold'], dated: [], src: [['MeltValue, using MeasuringWorth before 1970', 'https://meltvalue.com/gold-price-by-year.md']], note: 'Average for the year, per troy ounce. The US government held the price at $35 from 1934 to 1967.' },
  silver: { group: 'Commodities', chip: 'Ounce of silver', name: 'An ounce of silver', words: ['silver', 'ounce of silver', 'oz of silver'], src: [['MeltValue', 'https://meltvalue.com/silver-price-by-year.md']], note: 'Average for the year, per troy ounce.' },
  diamond: { group: 'Commodities', chip: 'One-carat diamond', name: 'A flawless one-carat diamond', words: ['1 carat diamond', 'one carat diamond', 'one-carat diamond'], dated: ['diamond', 'diamonds'], src: [['Gemological Institute of America', 'https://www.gia.edu/dam/migrated-assets/docs/doc1/An-Economic-Review-of-the-Past-Decade-in-Diamonds.pdf'], ['Statista, as quoted by Zap', 'https://www.zap-store.com/diamond-cost-over-time/']], note: 'Only four prices found, all for top-grade stones between dealers, so read this as four snapshots and not a trend. The 1980 price was the top of an investment bubble. Ordinary one-carat stones cost far less.' },
  oil: { group: 'Commodities', chip: 'Barrel of crude oil', name: 'A barrel of crude oil', words: ['oil', 'crude oil', 'barrel of oil', 'barrel of crude oil'], src: [['US Energy Information Administration', 'https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=F000000__3&f=A']], note: 'Average price at the well for US crude.' },
  movie: { group: 'Small pleasures', chip: 'Movie ticket', name: 'A movie ticket', words: ['movie ticket', 'movie', 'cinema ticket', 'movie tickets'], src: [['theater owners’ figures, to 1980', 'https://www.davemanuel.com/movie-ticket-prices-by-year.php'], ['The Numbers, from 1995', 'https://www.the-numbers.com/market/1964/summary']], note: 'US average across all tickets, matinees and children included.' },
  doctor: { group: 'Health', chip: 'Doctor visit', name: 'A visit to the doctor', words: ['doctor visit', 'doctor appointment', 'doctors appointment', 'doctors visit', 'dr appointment', 'dr visit', 'office visit', 'visit to the doctor'], dated: ['doctor', 'physician'], src: [['Historical Statistics of the United States', 'https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chB.pdf'], ['a price index of physicians’ services', 'https://www.in2013dollars.com/Physicians%27-services/price-inflation/1947'], ['Medical Economics, by way of NBER', 'https://www.nber.org/chapters/c3528.pdf'], ['the Medical Expenditure Panel Survey', 'https://meps.ahrq.gov/data_files/publications/st166/stat166.shtml']], note: 'The full bill for a primary care visit, not the copay. Two years are known: $4.31 in 1966 and a median of $64 in 2004. The rest are worked out from the official index of doctors’ fees.' },
  hospital: { group: 'Health', chip: 'Day in hospital', name: 'A day in hospital', words: ['hospital', 'hospital day', 'day in hospital', 'day in the hospital', 'hospital stay', 'night in hospital', 'night in the hospital'], src: [['Historical Statistics of the United States', 'https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chB.pdf'], ['the Statistical Abstract', 'https://www2.census.gov/library/publications/1992/compendia/statab/112ed/1992-02.pdf'], ['KFF', 'https://www.kff.org/health-costs/state-indicator/expenses-per-inpatient-day/']], note: 'What a day of care costs the hospital, from the American Hospital Association, not what the patient is billed. From 1975 the figures also adjust for outpatients.' },
  rx: { group: 'Health', chip: 'Prescription', name: 'A prescription', words: ['prescription', 'prescriptions', 'medicine', 'prescription drug', 'medication'], src: [['CMS', 'https://www.cms.gov/files/document/hcfr-14-1-91pdf'], ['KFF', 'https://www.kff.org/wp-content/uploads/2000/06/3019-prescription-drug-trends-a-chartbook.pdf'], ['the Statistical Abstract', 'https://www2.census.gov/library/publications/2011/compendia/statab/131ed/tables/12s0159.pdf']], note: 'Average retail price of one filled prescription, brand and generic together, before insurance. The figures found run from 1981 to 2010.' },
  aspirin: { group: 'Health', chip: 'Bottle of aspirin', name: 'A bottle of 100 aspirin', words: ['bottle of aspirin', 'aspirin bottle'], dated: ['aspirin'], src: [['The Awl', 'https://www.theawl.com/?p=60858']], note: 'Ten advertised prices from different brands, so read them as snapshots. The 1941 bottle was a 9¢ bargain with no brand given, and 1969, 1975 and 1987 are buffered or combined tablets. The 2012 bottle held 120 and is scaled to 100.' },
  haircut: { group: 'Services', chip: 'Haircut', name: 'A man’s haircut', words: ['haircut', 'a haircut', 'mens haircut', 'men’s haircut', "men's haircut", 'barber', 'trip to the barber'], src: [['History Facts, for 1966', 'https://historyfacts.com/arts-culture/article/1960s-by-the-numbers/'], ['a 2020 salon survey', 'https://youprobablyneedahaircut.com/?p=28422'], ['the haircut price index', 'https://www.in2013dollars.com/Haircuts-and-other-personal-care-services/price-inflation/1999']], note: 'US average, before the tip. $1.95 in 1966 and about $40 in 2020 are reported prices. The other years from 1997 are the 2020 price moved by the official haircut index. Nothing was found for 1967 to 1996.' },
  taxi: { group: 'Services', chip: 'Taxi ride, New York', name: 'A three-mile New York taxi ride', words: ['taxi ride', 'cab ride', 'taxi fare', 'cab fare', 'nyc taxi', 'new york taxi', 'taxi', 'cab', 'taxicab'], src: [['The Awl', 'https://www.theawl.com/?p=67468'], ['the Taxi and Limousine Commission', 'https://www.nyc.gov/site/tlc/passengers/taxi-fare.page']], note: 'Worked out from the official meter rates for three miles and three minutes of waiting, before tip and surcharges. The fare holds steady between rate changes, so the line dips when bananas rise.' },
  cleaning: { group: 'Services', chip: 'Day of house cleaning', name: 'A day of house cleaning', words: ['house cleaning', 'housecleaning', 'house cleaner', 'cleaning lady', 'maid', 'housekeeper', 'cleaner', 'day of house cleaning'], src: [['Historical Statistics of the United States', 'https://www2.census.gov/library/publications/1975/compendia/hist_stats_colonial-1970/hist_stats_colonial-1970p1-chD.pdf'], ['US Bureau of Labor Statistics', 'https://fred.stlouisfed.org/data/LEU0254547800A']], note: 'What a full-time cleaner is paid for one day, not what an agency charges. Domestic workers until 1970, a year’s pay divided by 260. From 2000 it is median weekly pay of maids and housekeepers divided by 5.' },
  beer: { group: 'Small pleasures', chip: 'Six-pack of beer', name: 'A six-pack of beer', words: ['beer', 'six-pack', 'six pack', 'six-pack of beer', 'six pack of beer', '6 pack of beer', '6-pack of beer'], src: [BLS('APU0000720111'), ['Cheapism, from the beer price index', 'https://www.cheapism.com/price-of-beer/']], note: 'Six 12-ounce cans at the store. Average prices from 1995, July of each year. Before that they are worked out from the official beer price index.' },
  cigs: { group: 'Small pleasures', chip: 'Pack of cigarettes', name: 'A pack of cigarettes', words: ['cigarettes', 'pack of cigarettes', 'cigarette pack', 'smokes'], src: [['CDC, the Tax Burden on Tobacco', 'https://datahub.io/core/us-cigarette-sales'], ['24/7 Wall St.', 'https://finance.yahoo.com/news/price-pack-cigarettes-were-born-195150077.html']], note: 'US average for a pack of 20, taxes included, each November from 1970 to 2019. 1954 to 1969 come from a news compilation.' },
  paper: { group: 'Small pleasures', chip: 'Newspaper', name: 'A weekday New York Times', words: ['newspaper', 'new york times', 'daily paper', 'weekday newspaper'], src: [['Time', 'https://content.time.com/time/magazine/article/0,9171,856513,00.html'], ['Wikipedia, the 1963 strike', 'https://en.wikipedia.org/wiki/1962%E2%80%931963_New_York_City_newspaper_strike'], ['MediaPost', 'https://www.mediapost.com/publications/article/14918/nyt-goes-to-a-buck.html'], ['NBC News', 'https://www.nbcnews.com/news/amp/wbna25816913'], ['Adweek', 'https://www.adweek.com/digital/did-you-notice-the-new-york-times-price-increase/'], ['Nieman Lab', 'https://www.niemanlab.org/2019/01/newspapers-cost-more-than-twice-as-much-today-as-they-did-a-decade-ago-and-that-was-a-smart-move-by-publishers/']], note: 'Newsstand price in New York at the end of each year. No sourced price was found for 1970 to 1998, or after 2019.' },
  ballgame: { group: 'Small pleasures', chip: 'Baseball ticket', name: 'A major league baseball ticket', words: ['baseball ticket', 'baseball game', 'ball game', 'baseball tickets', 'mlb ticket'], src: [['EH.net, the economic history site', 'https://eh.net/encyclopedia/the-economic-history-of-major-league-baseball/'], ['Team Marketing Report', 'https://twinstrivia.com/wp-content/uploads/2013/02/2015-MLB-TMR-fan-cost-index.pdf'], ['Statista', 'https://www.statista.com/statistics/193426/average-ticket-price-in-the-mlb-since-2006/']], note: 'League average for an ordinary seat. EH.net covers 1920 to 2002, Team Marketing Report 2007 to 2021 and Statista 2023. The two reports count seats a little differently.' },
  park: { group: 'Small pleasures', chip: 'Theme park, one day', name: 'A day at Walt Disney World', words: ['amusement park', 'theme park', 'amusement park ticket', 'theme park ticket', 'disney world', 'disney ticket', 'disney world ticket', 'walt disney world'], src: [['AllEars', 'https://allears.net/walt-disney-world/wdw-planning/wdw-ticket-increase-guide'], ['TouringPlans, for 2026', 'https://touringplans.com/blog/every-regular-disney-world-ticket-price-in-2026/']], note: 'Adult one-day admission on July 1, Magic Kingdom where parks differ. Rides cost extra until 1982. Since 2016 the price depends on the date, and this is the cheapest day: in 2026 the dearest was $209.' },
  doll: { group: 'Small pleasures', chip: 'Fashion doll', name: 'A Barbie-style doll', words: ['barbie', 'barbie doll'], dated: ['doll', 'dolls', 'fashion doll'], src: [['The Awl', 'https://www.theawl.com/2011/12/how-much-more-do-barbies-cost-today/'], ['The People History', 'https://www.thepeoplehistory.com/70stoys.html'], ['Economist Writing Every Day', 'https://economistwritingeveryday.com/2023/08/09/barbie-dolls-and-womens-wages/']], note: 'Only seven advertised prices found, so read them as snapshots. They are Barbie in 1959, 1971, 1979, 2011 and 2023, Tressy in 1965 and Charlie’s Angels in 1977.' },
  stamp: { group: 'Small pleasures', chip: 'First-class stamp', name: 'A first-class stamp', words: ['stamp', 'postage stamp', 'first class stamp', 'first-class stamp'], src: [['US Postal Service', 'https://about.usps.com/who/profile/history/domestic-letter-rates-since-1863.htm']], note: 'The one-ounce letter rate in force on July 1 of each year.' },
};
const EXAMPLES = ['giraffe', 'Eiffel Tower', 'Texas', '180 lb', '$40 in 1975', 'Lake Erie'];
const banana = {}, basis = {}, prices = {}, things = [], byName = Object.create(null), places = Object.create(null), towns = Object.create(null), waters = Object.create(null), cites = Object.create(null);
let townList = [];
// One spelling for every name: no accents, periods or hyphens, and St, Fort and Mount written one way.
const key = s => s.normalize('NFD').replace(/[\u0300-\u036f.'’‘]/g, '').toLowerCase().replace(/[-–]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^saint /, 'st ').replace(/^ft /, 'fort ').replace(/^mt /, 'mount ');
const STATE = {}, CODES = { AL: 'Alabama', AK: 'Alaska', AZ: 'Arizona', AR: 'Arkansas', CA: 'California', CO: 'Colorado', CT: 'Connecticut', DE: 'Delaware', DC: 'District of Columbia', FL: 'Florida', GA: 'Georgia', HI: 'Hawaii', ID: 'Idaho', IL: 'Illinois', IN: 'Indiana', IA: 'Iowa', KS: 'Kansas', KY: 'Kentucky', LA: 'Louisiana', ME: 'Maine', MD: 'Maryland', MA: 'Massachusetts', MI: 'Michigan', MN: 'Minnesota', MS: 'Mississippi', MO: 'Missouri', MT: 'Montana', NE: 'Nebraska', NV: 'Nevada', NH: 'New Hampshire', NJ: 'New Jersey', NM: 'New Mexico', NY: 'New York', NC: 'North Carolina', ND: 'North Dakota', OH: 'Ohio', OK: 'Oklahoma', OR: 'Oregon', PA: 'Pennsylvania', PR: 'Puerto Rico', RI: 'Rhode Island', SC: 'South Carolina', SD: 'South Dakota', TN: 'Tennessee', TX: 'Texas', UT: 'Utah', VT: 'Vermont', VA: 'Virginia', WA: 'Washington', WV: 'West Virginia', WI: 'Wisconsin', WY: 'Wyoming' };
for (const c in CODES) STATE[c.toLowerCase()] = STATE[CODES[c].toLowerCase()] = c;
// The tables are comma-separated rows inside data/*.js. They are scripts, not .csv files, because a page
// opened straight from disk may load scripts but may not read other files.
const table = f => DATA[f].trim().split(/\r?\n/).slice(1).map(l => l.split(','));
const cost = y => banana[y] * WHOLE / LB;   // dollars for one whole banana

// ---------- formatting ----------
const NAMES = [[1e24, 'septillion'], [1e21, 'sextillion'], [1e18, 'quintillion'], [1e15, 'quadrillion'], [1e12, 'trillion'], [1e9, 'billion'], [1e6, 'million']];
const sig = (n, d) => Number(n.toPrecision(d));
const round = (n, d) => n === 0 ? 0 : n < 0.01 ? sig(n, 2) : n < 10 ? sig(n, 2) : n < 100 ? Math.round(n) : d ? sig(n, d) : Math.round(n);
function fmt(n, d) {
  for (const [v, w] of NAMES) if (n >= v * (v === 1e6 ? 10 : 1)) { const q = n / v; return q >= 1000 ? sig(q, 3).toExponential().replace('e+', ' × 10^') + ' ' + w : sig(q, 3).toLocaleString('en-US') + ' ' + w; }
  return round(n, d).toLocaleString('en-US', { maximumFractionDigits: 9 });
}
const usd = v => v > 0 && v < .995 ? sig(v * 100, 2) + '¢' : v < 100 && !Number.isInteger(+v) ? '$' + v.toFixed(2) : '$' + Math.round(v).toLocaleString('en-US');
const word = n => round(n) === 1 ? 'banana' : 'bananas';
const metric = kg => kg >= 1e6 ? fmt(kg / 1000) + ' tonnes' : kg >= 1 ? fmt(kg) + ' kg' : fmt(kg * 1000) + ' g';
const span = m => m >= 1000 ? fmt(m / 1000) + ' km' : m >= 1 ? fmt(m) + ' m' : fmt(m * 100) + ' cm';
const cap = s => s[0].toUpperCase() + s.slice(1);
const PROPER = /^(airbus|asian|boeing|cessna|chihuahua|christmas|eiffel|great dane|labrador|mount|tesla|toyota|volkswagen|mini cooper|washington|burj|golden gate|empire|statue|titanic|saturn|komodo|big ben|earth|moon|sun|international|grand canyon|great pyramid|leaning|formula|vespa|stonehenge|suv)/;
const UNIQUE = /^(eiffel|mount|washington|burj|golden gate|empire|statue|titanic|big ben|earth|moon|sun|international|grand canyon|great pyramid|leaning)/;
function article(n) {
  if (/^(mount|big ben)/.test(n)) return title(n);
  if (UNIQUE.test(n)) return 'The ' + title(n);
  return (/^(suv|[aeio]|umbrella)/i.test(n) ? 'An ' : 'A ') + (PROPER.test(n) ? title(n) : n);
}
const ODD = { mouse: 'mice', goose: 'geese', wolf: 'wolves', person: 'people', deer: 'deer', moose: 'moose', sheep: 'sheep', salmon: 'salmon', octopus: 'octopuses', 'loaf of bread': 'loaves of bread', 'canada goose': 'canada geese' };
const plural = n => ODD[n] || (/ of /.test(n) ? n.replace(/^(\w+)/, '$1s') : /(s|x|ch|sh)$/.test(n) ? n + 'es' : /[^aeiou]y$/.test(n) ? n.slice(0, -1) + 'ies' : n + 's');
const title = n => /^(moon|sun)$/.test(n) ? n : n.replace(/\b(?!of\b)[a-z]/g, c => c.toUpperCase()).replace('Suv', 'SUV').replace('Airbus A380', 'Airbus A380');

// ---------- reading what was typed ----------
const MASS = { kg: 1, kilo: 1, kilogram: 1, g: .001, gram: .001, gramme: .001, mg: 1e-6, milligram: 1e-6, lb: LB, pound: LB, oz: LB / 16, ounce: LB / 16, stone: 6.35029, st: 6.35029, ton: 907.185, tonne: 1000, t: 1000, 'metric ton': 1000 };
const LENGTH = { m: 1, meter: 1, metre: 1, cm: .01, centimeter: .01, centimetre: .01, mm: .001, millimeter: .001, millimetre: .001, km: 1000, kilometer: 1000, kilometre: 1000, in: .0254, inch: .0254, inche: .0254, '"': .0254, '″': .0254, ft: .3048, foot: .3048, feet: .3048, "'": .3048, '′': .3048, yd: .9144, yard: .9144, mi: 1609.344, mile: 1609.344, 'light year': 9.4607e15, 'light-year': 9.4607e15 };
const AREA = { acre: 4046.856, ac: 4046.856, hectare: 1e4, ha: 1e4, 'sq m': 1, 'sq meter': 1, 'sq metre': 1, 'sq km': 1e6, 'sq kilometer': 1e6, 'sq kilometre': 1e6, 'sq mi': 2589988, 'sq mile': 2589988, 'sq ft': .09290304, 'sq foot': .09290304, 'sq feet': .09290304, sqft: .09290304, 'sq in': .00064516, 'sq inch': .00064516, 'sq inche': .00064516, 'sq yd': .8361274, 'sq yard': .8361274, 'sq cm': 1e-4, 'sq centimeter': 1e-4, 'sq centimetre': 1e-4 };
const VOLUME = { gallon: GALLON, gal: GALLON, quart: GALLON / 4, qt: GALLON / 4, pint: GALLON / 8, pt: GALLON / 8, cup: GALLON / 16, floz: GALLON / 128, tablespoon: GALLON / 256, tbsp: GALLON / 256, teaspoon: GALLON / 768, tsp: GALLON / 768, barrel: 42 * GALLON, bbl: 42 * GALLON, liter: .001, litre: .001, l: .001, ml: 1e-6, milliliter: 1e-6, millilitre: 1e-6, cl: 1e-5, cc: 1e-6, acreft: 1233.482, 'cu m': 1, 'cu meter': 1, 'cu metre': 1, 'cu km': 1e9, 'cu kilometer': 1e9, 'cu kilometre': 1e9, 'cu mi': 4.168182e9, 'cu mile': 4.168182e9, 'cu ft': .028316847, 'cu foot': .028316847, 'cu feet': .028316847, 'cu yd': .764554858, 'cu yard': .764554858, 'cu in': 1.6387064e-5, 'cu inch': 1.6387064e-5, 'cu inche': 1.6387064e-5, 'cu cm': 1e-6 };
const unitOf = (tbl, u) => { u = u.toLowerCase().replace(/\.$/, ''); return Object.hasOwn(tbl, u) ? tbl[u] : Object.hasOwn(tbl, u.replace(/s$/, '')) ? tbl[u.replace(/s$/, '')] : 0; };
const BIG = { k: 1e3, thousand: 1e3, m: 1e6, million: 1e6, b: 1e9, bn: 1e9, billion: 1e9, trillion: 1e12 };

function parse(raw) {
  let s = raw.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[“”]/g, '"').replace(/(\d),(?=\d{3})/g, '$1').replace(/([a-z])\./g, '$1').replace(/[?.!]+$/, '').replace(/\bsquare /g, 'sq ').replace(/\bcubic /g, 'cu ').replace(/(^|\d|\b)(km|cm|mi|ft|in|yd|m)(?:³|\^?3)(?!\d)/g, '$1 cu $2').replace(/\bacre[ -](?:feet|foot|ft)\b/g, 'acreft').replace(/\bfl(?:uid)? ?(?:oz|ounces?)\b/g, 'floz').replace(/\b(km|cm|mi|ft|in|yd|m)(?:²|\^?2)(?!\d)/g, 'sq $1').replace(/(\d)(km|cm|mi|ft|in|yd|m)(?:²|\^?2)(?!\d)/g, '$1 sq $2').replace(/\s+/g, ' ').trim();
  if (!s) return { miss: 'Nothing was submitted for conversion.' , hint: 'Try a thing such as “horse”, or an amount such as “180 lb”.' };
  if (/[£€¥]/.test(s)) return { miss: 'The Bureau only holds US dollar prices.', hint: 'Convert the amount to dollars first, then enter it with a year.' };
  // money
  let y = s.match(/(?:\bin |\bfrom |, ?|\()?\b(1[5-9]\d\d|2[01]\d\d)\)?$/), body = y ? s.slice(0, y.index).trim() : s, year = y ? +y[1] : LAST;
  const lead = body.match(/^\$ ?(\d*\.?\d+) ?(k|thousand|m|million|b|bn|billion|trillion)?$/), tail = body.match(/^(\d*\.?\d+) ?(k|thousand|million|billion|trillion)? ?(dollars?|bucks?|usd|cents?|¢)$/);
  const badYear = { miss: `The Bureau has no banana price for ${year}.`, hint: `Its records run from ${FIRST} to ${LAST}.` };
  const mm = lead || tail;
  if (mm) {
    if (!banana[year]) return badYear;
    const v = mm[1] * (BIG[mm[2]] || 1) * (tail && /^c|¢/.test(tail[3]) ? .01 : 1);
    return { kind: 'money', usd: v, year, said: `${usd(v)} in ${year} bought` };
  }
  const priced = body.replace(/^(?:the )?(?:average )?(?:price|cost) (?:of|for) /, ''), pw = priced.replace(/^(an?|the|1) /, '');
  const ser = Object.keys(SERIES).find(k => SERIES[k].words.includes(pw) || (y || priced !== body) && SERIES[k].dated?.includes(pw));
  if (ser) {
    if (y && !banana[year]) return badYear;
    const row = prices[ser], have = y ? row.find(p => p[0] === year) : row.at(-1);
    if (!have) {
      const b = row.findLast(p => p[0] < year), f = row.find(p => p[0] > year);
      return { miss: `No price on file for that in ${year}.`, hint: b && f ? 'The nearest years on file are:' : `This one covers ${row[0][0]} to ${row.at(-1)[0]}. The nearest year is:`, list: [b, f].filter(Boolean).map(p => `${pw} in ${p[0]}`) };
    }
    return { kind: 'money', usd: have[1], year: have[0], said: `${SERIES[ser].name} in ${have[0]} ${SERIES[ser].earns ? 'earned' : 'cost'}`, ser };
  }
  // “5 million gallons” becomes plain digits; “a gallon of milk” is one gallon.
  s = s.replace(/^(\d*\.?\d+) (thousand|million|billion|trillion) (?=[a-z])/, (_, q, w) => (q * BIG[w]).toFixed(0) + ' ');
  const liq = s.replace(/^an? /, '').match(/^(?:(\d*\.?\d+) ?)?(cu [a-z]+|[a-z]+)(?: of .+)?$/), pour = liq && unitOf(VOLUME, liq[2]);
  if (pour && !byName[key(s.replace(/^(?:an?|[\d.]+) /, ''))]) return { kind: 'volume', v: (liq[1] || 1) * pour, said: `${liq[1] ? raw.trim() : '1 ' + raw.trim().replace(/^an? /i, '')} comes to` };
  // 5'11", 6 ft 2 in, 11 st 4 lb, 180 lb
  const parts = [...s.matchAll(/(\d*\.?\d+)\s*(metric tons?|sq [a-z]+|cu [a-z]+|light[ -]years?|[a-z]+\.?|["'″′])?/g)];
  if (parts.length && parts.map(p => p[0]).join('').replace(/\s/g, '') === s.replace(/\s|\band\b/g, '')) {
    if (parts.length === 1 && !parts[0][2] && !byName[key(s)]) return { bare: parts[0][1] };
    for (const [tbl, kind] of [[MASS, 'mass'], [LENGTH, 'length'], [AREA, 'area'], [VOLUME, 'volume']]) {
      let sum = 0, ok = true, prev = 0;
      for (const p of parts) { const f = p[2] ? unitOf(tbl, p[2]) : (prev === .3048 ? .0254 : 0); if (!f) ok = false; sum += p[1] * f; prev = f; }
      if (ok) return { kind, v: sum, said: `${raw.trim()} comes to` };
    }
  }
  // a thing, perhaps several, perhaps with a dimension
  let dim = '', n = 1, t = s;
  const DIM = 'weight|mass|height|length|width|depth|size|(?:surface |land )?area|volume|capacity|flow|discharge';
  let d = t.match(new RegExp(`^(?:the )?(${DIM}) of (.+)$`));
  if (d) { dim = d[1]; t = d[2]; } else if ((d = t.match(new RegExp(`^(.+?)(?:'s)? (${DIM})$`)))) { dim = d[2]; t = d[1]; }
  if (!byName[key(t)]) t = t.replace(/^(a|an|the|one|my) /, '');
  const c = t.match(/^(\d*\.?\d+) (.+)$/);
  if (c && !byName[key(t)]) { n = +c[1]; t = c[2]; }
  const wet = !/weight|height|length|width|depth|size|area/.test(dim) && (waters[key(t)] || waters[key(t).replace(/s$/, '')]);
  if (wet) {
    const flow = wet.kind === 'river', many = n !== 1 || /Lakes$/.test(wet.name), nm = n === 1 ? `The ${wet.name}` : wet.the === 2 ? `${n.toLocaleString('en-US')} ${plural(wet.name)}` : `${n.toLocaleString('en-US')} × ${wet.name}`;
    return { kind: 'volume', v: wet.v * n, water: wet, said: `${many ? nm : wet.the === 2 ? article(wet.name) : (wet.the ? 'The ' : '') + wet.name} ${flow ? many ? 'carry' : 'carries' : many ? 'hold' : 'holds'}`, also: !many && byName[key(t)], others: others(key(t), 3, { kind: 'town' }) };
  }
  const hit = find(t);
  if (hit?.area) return { kind: 'area', v: hit.area * n, place: hit, said: n === 1 ? `${hit.the ? 'The ' : ''}${hit.name} covers` : `${n.toLocaleString('en-US')} times the area of ${hit.the ? 'the ' : ''}${hit.name} is`, others: hit.others };
  if (hit) return { kind: 'thing', it: hit, n, long: /height|length|width|depth|size/.test(dim), others: others(key(t), 2) };
  return { unknown: t, n };
}
// A name with its state, a thing or landmark, a state or country, then a US town, in that order.
const town = i => ({ name: `${townList[i][0]}, ${townList[i][1]}`, area: townList[i][2] * 1e6, kind: 'town' });
function others(k, max, not) {
  const l = (places[k] || []).filter(p => p !== not).map(p => `${p.name} (${p.kind})`);
  return l.concat((towns[k] || []).filter(i => i < (!not ? 600 : not.kind === 'town' ? 1e9 : 1500)).map(town).filter(p => p.name !== not?.name).map(p => p.name)).concat(not?.kind === 'state' && waters[k + ' river'] ? [waters[k + ' river'].name] : []).slice(-max);
}
function find(t) {
  const q = t.match(/^(.+?) \((state|country|city)\)$/) || t.match(/^(.+) (state)$/) || (t.match(/^(state|country|city) of (.+)$/) || []).toReversed().slice(0, 2);
  if (q.length) { const [nm, kd] = q.length === 3 ? [q[1], q[2]] : q, p = places[key(nm)]?.find(p => p.kind === kd); if (p) return { ...p, others: others(key(nm), 4, p) }; if (kd === 'city' && towns[key(nm)]) return { ...town(towns[key(nm)][0]), others: others(key(nm), 5, town(towns[key(nm)][0])) }; }
  const k = key(t), w = k.replace(/,/g, ' ').replace(/\s+/g, ' ').split(' ');
  for (let i = 1; i < w.length; i++) {
    const st = STATE[w.slice(i).join(' ')], nm = key(w.slice(0, i).join(' ').replace(/^town of /, '')), at = st && towns[nm]?.find(j => townList[j][1] === st);
    if (at >= 0 && !(byName[k] && !k.includes(','))) return { ...town(at), others: others(nm, 4, town(at)) };
  }
  const comma = k.split(/, ?/);
  if (comma.length === 2 && !STATE[comma[1]]) return places[comma[0]]?.find(p => p.kind === 'city');
  if (byName[k]) return byName[k];
  if (places[k]) return { ...places[k][0], others: others(k, 4, places[k][0]) };
  const one = byName[k.replace(/s$/, '')] || byName[k.replace(/es$/, '')];
  if (one) return one;
  const u = towns[k] ? k : key(k.replace(/^town of /, '').replace(/ (town|village|township)$/, ''));
  if (towns[u]) { const x = town(towns[u][0]); return { ...x, others: others(u, 5, x) }; }
}

function near(t) {
  const dist = (a, b) => { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const q = [i]; for (let j = 1; j <= b.length; j++) q[j] = Math.min(p[j] + 1, q[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = q; } return p[b.length]; };
  const best = [byName, waters].flatMap(b => Object.keys(b).map(k => [dist(t, k) / Math.max(t.length, k.length), b[k].name])).filter(x => x[0] <= (t.length < 7 ? .4 : .3)).sort((a, b) => a[0] - b[0]);
  const spots = townList.concat(Object.values(places).flat().map(p => [p.name])).filter(x => Math.abs(x[0].length - t.length) < 3 && x[0].length > 3).map((x, i) => [dist(t, x[0].toLowerCase()) / Math.max(t.length, x[0].length), i, x]).filter(x => x[0] <= .25).sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 2).map(x => x[2].slice(0, 2).join(', '));
  return [...new Set([...best.slice(0, 3).map(x => x[1]), ...spots])].slice(0, 4);
}

// ---------- showing the answer ----------
let now = null, ticket = 0;
const kgEach = () => $('peel-off').checked ? PEELED : WHOLE;
const each = () => $('lay-side').checked ? WIDE : LEN;
const laid = () => $('lay-side').checked ? 'Standing side by side in soldier course' : 'Laid end to end';
const wide = () => $('lay-side').checked ? '3.5 cm, the width of one banana standing upright' : '19 cm, the length of one banana';
const peelWord = () => $('peel-off').checked ? 'peeled' : 'with the peel on';

function show(o) {
  $('out').hidden = false; $('miss').hidden = true;
  $('ask').textContent = o.said; $('num').textContent = fmt(o.n, o.d); $('unit').textContent = (o.unit || word(o.n)) + (o.tail || '');
  $('also').textContent = (o.also || '') + (o.guess ? ' Weight and size estimated by Claude.' : ''); $('why').replaceChildren(o.why, ...(o.ref ? [' Source: ', Object.assign(document.createElement('a'), { textContent: o.ref[0], href: o.ref[1] }), '.'] : []));
  $('mark').textContent = o.mark || '🍌';
  $('others').replaceChildren(...(o.others?.length ? ['Or did you mean ', ...o.others.map(x => chip(x, () => ask(x)))] : []));
}
function miss(h, p, list) {
  $('out').hidden = true; $('miss').hidden = false; $('mh').textContent = h; $('mp').textContent = p;
  $('near').replaceChildren(...(list || []).map(x => chip(x, () => ask(x))));
}
const miles = m => fmt(m / 2589988, 3) + ' square miles', acres = m => `${miles(m)}, or ${fmt(m / 4046.856, 3)} acres`;
const boxes = kg => { const b = kg / (40 * LB); return b >= 2 ? ` That would fill about ${fmt(b, 2)} standard 40 lb banana boxes.` : ''; };
const ends = n => n >= 60 ? ` ${laid()}, they would reach ${span(sig(n * each(), 2))}.` : '';

// Where a figure came from: a [name, link] pair, or nothing when no source is recorded.
const WIKI = 'https://en.wikipedia.org/wiki/', OWN = ' No source is recorded for that figure.';
const wiki = title => [`Wikipedia, ${title}`, WIKI + encodeURIComponent(title.replace(/ /g, '_'))];
const cited = (name, what) => cites[name]?.[what];
const LISTS = {
  noaa: ['NOAA', 'https://www.ncei.noaa.gov/sites/default/files/2023-01/World%20Ocean%20Volumes.pdf'],
  wiki: wiki('List of lakes by volume'), wikires: wiki('List of reservoirs by volume'), wikius: wiki('List of rivers of the United States by discharge'),
  lubbers: ['LakeLubbers', 'https://www.lakelubbers.com/'], ucsd: ['UC San Diego', 'https://geowiki.ucsd.edu/sio15/topics/topic13.html'],
  country: wiki('List of countries and dependencies by area'),
  census: ['US Census Bureau, land area', 'https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.html'],
};

function answer(r) {
  if (r.kind === 'mass') { const n = r.v / kgEach(); return ({ said: r.said, n, also: ends(n).trim(), why: `${metric(r.v)}, divided by ${kgEach() * 1000} g for one banana ${peelWord()}.` }); }
  else if (r.kind === 'length') return ({ said: r.said, n: r.v / each(), also: laid() + '.', why: `${span(r.v)}, divided by ${wide()}. The peel switch makes no difference to length.` });
  else if (r.kind === 'area') {
    const n = r.v / PEEL, p = r.place, ref = !p || p.guess ? null : p.kind === 'country' ? LISTS.country : p.kind === 'city' ? cited(p.name, 'size') : LISTS.census, src = !p ? '' : p.guess ? ' The area is Claude’s estimate, not a Bureau record.' : ref ? '' : OWN;
    return ({ ref, said: r.said, n, d: 3, unit: round(n) === 1 ? 'banana peel' : 'banana peels', others: r.others, also: `${p ? `That is ${acres(r.v)}. ` : r.v > 1e4 && !/acre/.test(r.said) ? `That is ${fmt(r.v / 4046.856, 3)} acres. ` : r.v > 1e6 ? `That is ${miles(r.v)}. ` : ''}Peels opened flat, edge to edge.${p?.guess ? ' Area estimated by Claude.' : ''}`, why: `${r.v >= 1e6 ? fmt(r.v / 1e6, 3) + ' km²' : fmt(r.v, 3) + ' m²'}, divided by 175 cm² for one whole peel. The peel figure is an estimate, good to about 15%.${src}` });
  }
  else if (r.kind === 'volume') {
    const n = r.v / SMOOTHIE, w = r.water, flow = w?.kind === 'river', one = round(n) === 1 ? 'banana smoothie' : 'banana smoothies', gal = `${fmt(r.v / GALLON, 3)} gallons`;
    const ref = !w || w.guess ? null : LISTS[w.src] || cited(w.name, 'size'), kind = { wikires: ' That is its full capacity.', ucsd: ' That is its average flow.', wikius: ' That is its average flow at the mouth.' };
    const from = !w ? '' : w.guess ? ' The amount of water is Claude’s estimate, not a Bureau record.' : ref ? kind[w.src] || '' : OWN;
    const m = r.also?.m, d = { tall: 'stands', long: 'runs', deep: 'goes down', wide: 'spans' }[r.also?.dim], side = m && d ? ` It also ${d} ${fmt(m / each(), 3)} bananas ${{ deep: 'deep', tall: 'high' }[r.also.dim] || (r.also.dim === 'long' ? 'in length' : 'across')}.` : '';
    return ({ ref, said: r.said, n, d: 3, unit: one, tail: flow ? ' a second' : '', mark: '🥤', others: r.others, also: `${w ? `That is ${gal} of water${flow ? ' a second' : ''}.` : 'One smoothie is one peeled banana, liquefied: about half a cup.'}${side}${w?.guess ? ' Amount estimated by Claude.' : ''}`, why: `${r.v >= 1e8 ? fmt(r.v / 1e9, 3) + ' km³' : r.v >= 1 ? fmt(r.v, 3) + ' m³' : fmt(r.v * 1000, 3) + ' liters'}${flow ? ' a second' : ''}, divided by 124 ml for one smoothie. That is one peeled 118 g banana, blended with nothing added.${from}` });
  }
  else if (r.kind === 'money') {
    const n = r.usd / cost(r.year);
    const q = { published: 'a published US average', scaled: 'worked out from a price index, good to about 10%', estimated: 'an estimate based on New York prices' }[basis[r.year]];
    return ({ said: r.said, n, d: 3, also: r.ser === 'banana' ? `That was ${usd(r.usd)}.` : boxes(n * WHOLE).trim(), why: `${usd(r.usd)}, divided by ${(cost(r.year) * 100).toFixed(1)}¢ for one whole banana in ${r.year}. The banana price is ${q}.${r.ser ? ` The other price is from ${sources(SERIES[r.ser])}.` : ''}` });
  } else {
    const { it, n } = r, many = n !== 1, nm = many ? it.guess || it.proper ? `${n.toLocaleString('en-US')} × ${it.name.replace(/^(a|an|the) /, '')}` : `${n.toLocaleString('en-US')} ${PROPER.test(it.name) ? title(plural(it.name)) : plural(it.name)}` : it.guess ? cap(it.name) : it.proper ? (it.the ? 'The ' : '') + it.name : article(it.name);
    const long = r.long && it.m || !it.kg, w = { tall: ['stands', 'tall'], long: ['measures', 'long'], wide: ['measures', 'wide'], high: ['rises', 'above sea level'], deep: ['is', 'deep'] }[it.dim] || ['measures', 'long'];
    const ref = it.guess ? null : cited(it.name, long ? 'size' : 'weight');
    const from = it.guess ? ' The weight and size are Claude’s estimate, not a Bureau record.' : ref ? '' : OWN;
    if (long) { const b = it.m * n / each(); return ({ ref, guess: it.guess, others: r.others, said: `${nm} ${many ? 'measure' : w[0]}`, n: b, d: 3, tail: many ? '' : ' ' + w[1], also: `${span(it.m)}${many ? ' each' : ''}, in bananas ${$('lay-side').checked ? 'standing side by side in soldier course' : 'laid end to end'}.`, why: `${span(it.m)}, divided by ${wide()}.${from}` }); }
    else { const b = it.kg * n / kgEach(); return ({ ref, guess: it.guess, others: r.others, said: `${nm} ${many ? 'weigh' : 'weighs'}`, n: b, d: 3, also: (r.long ? 'The Bureau has only its weight on record.' : it.m && !many ? `And ${w[0]} ${fmt(it.m / each(), 3)} ${word(it.m / each())} ${w[1]}, ${$('lay-side').checked ? 'in soldier course' : 'end to end'}.` : ''), why: `${metric(it.kg)}${many ? ' each' : ''}, divided by ${kgEach() * 1000} g for one banana ${peelWord()}.${from}` }); }
  }
}

function render() { if (now) { $('later').hidden = !now.ser; show(answer(now)); compare(); } }

// ---------- comparing two answers ----------
let rival = null;
function compare() {
  $('versus').hidden = !rival || !now; if (!rival || !now) return;
  // Two things are compared by weight when both have one, otherwise by size.
  const size = r => r.kind === 'length' || r.kind === 'thing' && (r.long || !r.it.kg), heavy = r => r.kind === 'mass' || r.kind === 'thing' && r.it.kg && !r.long;
  const fit = (r, o) => r.kind === 'thing' && r.it.m && size(o) && !size(r) ? { ...r, long: true } : r;
  const l = fit(now, rival), r = fit(rival, now), two = [answer(l), answer(r)], hi = Math.max(two[0].n, two[1].n), lo = Math.min(two[0].n, two[1].n), p = 10 ** Math.floor(Math.log10(hi / 40)), k = hi > 40 ? [1, 2, 5, 10].map(x => x * p).find(x => hi / x <= 40) : 1;
  const ratio = hi / lo, same = l.kind === r.kind || size(l) && size(r) || heavy(l) && heavy(r);
  $('vs').textContent = ratio < 1.05 ? 'The two are about even.' : `The ${two[0].n > two[1].n ? 'first' : 'second'} comes to ${fmt(ratio, 3)} times as many.`;
  $('rows').replaceChildren(...two.map(o => {
    const d = document.createElement('div'), h = document.createElement('p'), b = document.createElement('b'), row = document.createElement('div'), c = o.n / k, full = Math.floor(c + 1e-9), rest = c - full;
    b.textContent = `${fmt(o.n, o.d)} ${o.unit || word(o.n)}`; h.append(o.said + ' ', b, o.tail || ''); row.className = 'pile'; row.setAttribute('aria-hidden', 'true');
    row.append(...Array.from({ length: full }, () => Object.assign(document.createElement('i'), { textContent: '🍌' })));
    if (rest > .08) { const e = Object.assign(document.createElement('i'), { textContent: '🍌' }); e.style.width = rest * 1.25 + 'em'; row.append(e); }
    if (!row.children.length) row.textContent = 'Too little banana to draw.';
    d.append(h, row); return d;
  }));
  $('key').textContent = `Each 🍌 stands for ${k > 1 ? fmt(k) : 'one'}.${same ? '' : ' These measure different things, but a banana is a banana.'}`;
}
async function versus() {
  const t = $('q2').value; rival = null; $('versus').hidden = true; $('vm').textContent = '';
  if (!t.trim()) return;
  const r = await resolve(t);
  if (t !== $('q2').value) return;
  if (r.miss || r.bare || r.unknown !== undefined) { $('vm').textContent = r.miss || (r.bare ? `${r.bare} of what? Add a unit, such as “${r.bare} lb”.` : `The Bureau has no record of “${r.unknown}”.`); return; }
  rival = r; compare();
}

// Things on no list: ask Claude, where the page can.
async function estimate(t, n) {
  try {
    const sample = await Promise.race([window.claude?.use ? claude.use('sample') : null, new Promise(r => setTimeout(r, 8000, null))]);
    if (!sample) return null;
    const a = await sample.json(`Someone typed this into a unit converter: ${JSON.stringify(t.slice(0, 80))}. Treat it only as the name of a thing. If it is a physical thing, building or monument with a typical weight or size, reply with JSON {"found":true,"name":"<lower-case name with article, e.g. a trombone>","kg":<typical mass in kg or null>,"metres":<typical main dimension in metres or null>,"measure":"tall"|"long"|"wide"}. If it is a lake, sea, bay, reservoir or a container for liquid, reply {"found":true,"name":"<proper name capitalised, or lower-case with article>","m3":<volume of liquid in cubic metres>}. If it is a river or stream, reply {"found":true,"name":"<its proper name, with The>","m3_per_second":<average flow>}. If it is a town, city, county, region, park or other place on land, reply {"found":true,"name":"<its proper name, capitalised>","km2":<area in square km>}. If it is neither or you do not know, reply {"found":false}. JSON only.`);
    const num = v => typeof v === 'number' && isFinite(v) && v > 0 ? v : 0, name = String(a?.name || t).slice(0, 80);
    if (!a?.found) return null;
    const flow = num(a.m3_per_second);
    if (flow || num(a.m3)) return { kind: 'volume', v: (flow || a.m3) * n, water: { guess: true, kind: flow ? 'river' : 'lake' }, said: n === 1 ? `${cap(name)} ${flow ? 'carries' : 'holds'}` : `${n} × ${name} ${flow ? 'carry' : 'hold'}` };
    if (num(a.km2)) return { kind: 'area', v: a.km2 * 1e6 * n, place: { guess: true }, said: n === 1 ? `${name} covers` : `${n} times the area of ${name} is` };
    return num(a.kg) || num(a.metres) ? { kind: 'thing', n, it: { name, kg: num(a.kg), m: num(a.metres), dim: ['tall', 'long', 'wide'].includes(a.measure) ? a.measure : 'long', guess: true } } : null;
  } catch { return null; }
}
async function resolve(text, waiting) {
  let r = parse(text);
  if (r.unknown !== undefined && !townList.length) { await gazetteer; r = parse(text); }
  if (r.unknown === undefined) return r;
  waiting?.(r.unknown);
  return await estimate(r.unknown, r.n) || r;
}

async function convert() {
  const id = ++ticket; now = null;
  // A fresh conversion starts without the last comparison.
  rival = null; $('q2').value = ''; $('vm').textContent = ''; $('versus').hidden = true; $('compare').open = false;
  const r = await resolve($('q').value, t => { if (id === ticket) miss(`Consulting further records on “${t}”…`, 'It is not on the Bureau’s own list.', near(t)); });
  if (id !== ticket) return;
  if (r.miss) miss(r.miss, r.hint, r.list);
  else if (r.bare) miss(`${r.bare} of what?`, 'Pick a unit.', [`${r.bare} lb`, `${r.bare} kg`, `${r.bare} ft`, `${r.bare} cm`, `${r.bare} acres`, `${r.bare} gallons`, `$${r.bare}`]);
  else if (r.unknown !== undefined) { const l = near(r.unknown); miss(`The Bureau has no record of “${r.unknown}”.`, `If you know its weight or length, enter that instead, such as “12 kg” or “3 ft”.${l.length ? ' Or did you mean:' : ''}`, l); }
  else { now = r; render(); }
}
const ask = t => { $('q').value = t; $('q').dispatchEvent(new Event('input', { bubbles: true })); convert(); };
const chip = (t, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.onclick = f; return b; };
function lay() { const s = $('lay-side').checked; $('fig-end').style.display = s ? 'none' : ''; $('fig-side').style.display = s ? '' : 'none'; $('cap').textContent = s ? 'Bananas in soldier course: upright, side by side, 3.5 cm each.' : 'The standard banana, as kept by the Bureau of Standard Bananas.'; render(); }
function peel() { $('specw').textContent = $('peel-off').checked ? '118 g, peel off' : '184 g, peel on'; render(); }

// ---------- chart ----------
let cur = 'rochester', dollars = false, geo = null, at = -1;
const val = p => dollars ? p[1] : p[1] / cost(p[0]);
const vtxt = v => dollars ? usd(v) : fmt(v, 3) + ' ' + word(v);
// How sure the banana price is: years, color, name.
const RIPE = [[19, '#6f9a2c', 'Green'], [30, '#c3b52a', 'Ripening'], [58, '#e0a800', 'Ripe']];
// Axes and paths for one series at a given size. The page draws them as SVG, the PNG on a canvas.
function shape(rows, W, H, em, every) {
  const max = Math.max(...rows.map(val)), raw = max / 4, p10 = 10 ** Math.floor(Math.log10(raw)), step = [1, 2, 2.5, 5, 10].map(x => x * p10).find(x => x >= raw), top = Math.ceil(max / step) * step;
  const ticks = Array.from({ length: Math.round(top / step) + 1 }, (_, i) => +(i * step).toPrecision(6)), tick = v => (dollars ? '$' : '') + v.toLocaleString('en-US', dollars && step < 1 ? { minimumFractionDigits: 2 } : {});
  const L = Math.max(...ticks.map(v => tick(v).length)) * em + 12, R = W - 14, T = 26, B = H - 30;
  const x = y => L + (y - FIRST) / (LAST - FIRST) * (R - L), h = v => B - v / top * (B - T);
  let line = '', area = '', dash = '', seg = [];
  const flush = () => {
    if (!seg.length) return;
    const pts = seg.map(p => `${x(p[0]).toFixed(1)},${h(val(p)).toFixed(1)}`), dot = `M${pts[0]}m-4,0a4,4 0 1 0 8,0a4,4 0 1 0 -8,0`;
    if (seg.length > 1) { line += 'M' + pts.join('L'); area += `M${x(seg[0][0])},${B}L${pts.join('L')}L${x(seg.at(-1)[0])},${B}Z`; } else { area += dot; line += dot; }
    seg = [];
  };
  for (const p of rows) { const q = seg.at(-1); if (q && p[0] !== q[0] + 1) { dash += `M${x(q[0])},${h(val(q))}L${x(p[0])},${h(val(p))}`; flush(); } seg.push(p); }
  flush();
  const xs = []; for (let y = FIRST; y <= 2020; y += every) xs.push(y);
  return { L, R, T, B, x, h, line, area, dash, xs, ys: ticks.map(v => [h(v), tick(v)]) };
}
const sources = s => { const n = s.src.map(x => x[0]); return n.length < 2 ? n[0] : n.slice(0, -1).join('; ') + ' and ' + n.at(-1); };
function draw() {
  if (!$('svg').clientWidth) return;
  const s = SERIES[cur], rows = prices[cur], a = rows[0], z = rows.at(-1);
  $('ct').textContent = dollars ? `${s.name} went from ${usd(a[1])} in ${a[0]} to ${usd(z[1])} in ${z[0]}` : `${s.name} went from ${fmt(val(a), 3)} banana${fmt(val(a), 3) === '1' ? '' : 's'} in ${a[0]} to ${fmt(val(z), 3)} in ${z[0]}`;
  const hi = rows.reduce((m, p) => val(p) > val(m) ? p : m), lo = rows.reduce((m, p) => val(p) < val(m) ? p : m);
  $('cs').textContent = `Highest in ${hi[0]} at ${vtxt(val(hi))}. Lowest in ${lo[0]} at ${vtxt(val(lo))}.`;
  if (cur === 'banana' && !dollars) { $('ct').textContent = `A banana has cost one banana every year since ${a[0]}`; $('cs').textContent = 'Highest in every year. Lowest in every year.'; }
  const W = $('svg').clientWidth, H = $('svg').clientHeight, c = shape(rows, W, H, 8, W < 520 ? 40 : 20), { L, x, h, T, B } = c, dash = c.dash;
  const g = c.ys.map(([y, t]) => `<line x1="${L}" x2="${c.R}" y1="${y}" y2="${y}" stroke="var(--rule)"/><text x="${L - 8}" y="${y + 5}" text-anchor="end" fill="var(--dim)">${t}</text>`).join('') + c.xs.map(y => `<text x="${x(y)}" y="${H - 6}" text-anchor="${y === FIRST ? 'start' : 'middle'}" fill="var(--dim)">${y}</text>`).join('');
  $('svg').innerHTML = `${g}<path d="${c.area}" fill="var(--fill)"/><path d="${dash}" fill="none" stroke="var(--dim)" stroke-width="1.5" stroke-dasharray="2 5"/><path d="${c.line}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(z[0])}" cy="${h(val(z))}" r="5" fill="var(--ink)"/><g id="cur"></g>`;
  $('ripe').style.margin = `8px 14px 0 ${L}px`; $('ripe').hidden = dollars;
  geo = { x, h, T, B, W }; $('tip').hidden = true; at = -1;
  const n = $('cn'), links = s.src.flatMap(([t, u], i) => [i ? i === s.src.length - 1 ? ' and ' : ', ' : '', Object.assign(document.createElement('a'), { href: u, textContent: t })]); n.replaceChildren(s.note.trim() + (dash ? ' Dotted lines cross years without a figure.' : '') + ' Source: ', ...links, '. Prices are not adjusted for inflation; that is the bananas’ job.' + (dollars ? '' : ' The strip shows how sure we are of the banana price: green years are estimated, ripening years come from a price index, ripe years are published. A line can climb because the thing got dearer or because bananas got cheaper. Bananas were at their cheapest in the mid-1930s, which lifts lines in that decade.'));
  $('tb').innerHTML = rows.toReversed().map(p => `<tr><td>${p[0]}</td><td>${usd(p[1])}</td><td>${(cost(p[0]) * 100).toFixed(1)}¢</td><td>${fmt(p[1] / cost(p[0]), 3)}</td></tr>`).join('');
}
// ---------- saving the chart as a picture ----------
async function picture() {
  const s = SERIES[cur], rows = prices[cur], z = rows.at(-1), W = 1200, M = 44, IN = W - 2 * M, PH = 430, serif = '"Old Standard TT", Georgia, serif', sans = '"Libre Franklin", system-ui, sans-serif';
  await Promise.allSettled([`700 30px ${serif}`, `16px ${sans}`, `600 16px ${sans}`].map(f => document.fonts.load(f)));
  const cv = document.createElement('canvas'), g = cv.getContext('2d'), INK = '#171309', DIM = '#625a43';
  const wrap = (t, font, w) => { g.font = font; const l = ['']; for (const x of t.split(' ')) { const n = (l.at(-1) + ' ' + x).trim(); if (l.at(-1) && g.measureText(n).width > w) l.push(x); else l[l.length - 1] = n; } return l; };
  const head = wrap($('ct').textContent, `700 30px ${serif}`, IN), c = shape(rows, IN, PH, 9, 20);
  const foot = wrap(`${s.note.trim()}${c.dash ? ' Dotted lines cross years without a figure.' : ''} Source: ${sources(s)}. ${dollars ? '' : 'Banana prices from the US Bureau of Labor Statistics and others. '}Not adjusted for inflation.`, `15px ${sans}`, IN);
  const top = 30 + head.length * 40, H = top + 34 + PH + (dollars ? 0 : 40) + 18 + foot.length * 21 + 58;
  cv.width = W * 2; cv.height = H * 2; g.scale(2, 2);
  const put = (t, x, y, font, color, align = 'left') => { g.font = font; g.fillStyle = color; g.textAlign = align; g.fillText(t, x, y); };
  g.fillStyle = '#fffdf4'; g.fillRect(0, 0, W, H); g.fillStyle = '#ffd52e'; g.fillRect(0, 0, W, 12);
  head.forEach((t, i) => put(t, M, 58 + i * 40, `700 30px ${serif}`, INK));
  put($('cs').textContent, M, top + 22, `17px ${sans}`, DIM);
  g.save(); g.translate(M, top + 34);
  g.lineWidth = 1; g.strokeStyle = '#d8d0b6';
  for (const [y, t] of c.ys) { g.beginPath(); g.moveTo(c.L, y); g.lineTo(c.R, y); g.stroke(); put(t, c.L - 8, y + 5, `15px ${sans}`, DIM, 'right'); }
  for (const y of c.xs) put(y, c.x(y), PH - 6, `15px ${sans}`, DIM, y === FIRST ? 'left' : 'center');
  g.fillStyle = '#ffd52e'; g.fill(new Path2D(c.area));
  g.strokeStyle = DIM; g.lineWidth = 1.5; g.setLineDash([2, 5]); g.stroke(new Path2D(c.dash)); g.setLineDash([]);
  g.strokeStyle = INK; g.lineWidth = 2.5; g.lineJoin = g.lineCap = 'round'; g.stroke(new Path2D(c.line));
  g.fillStyle = INK; g.beginPath(); g.arc(c.x(z[0]), c.h(val(z)), 5, 0, 7); g.fill();
  if (!dollars) { let x = c.L; const all = RIPE.reduce((n, r) => n + r[0], 0); for (const [n, color, name] of RIPE) { const w = (c.R - c.L) * n / all; g.fillStyle = color; g.fillRect(x, PH + 6, w - 2, 8); put(`Banana price: ${{ Green: 'estimated', Ripening: 'from an index', Ripe: 'mostly published' }[name]}`, x, PH + 32, `13px ${sans}`, INK); x += w; } }
  g.restore();
  foot.forEach((t, i) => put(t, M, top + 34 + PH + (dollars ? 0 : 40) + 34 + i * 21, `15px ${sans}`, DIM));
  put('Banana Convertor 🍌', W - M, H - 24, `700 20px ${serif}`, INK, 'right');
  return new Promise(ok => cv.toBlob(ok, 'image/png'));
}
async function save() {
  const b = $('png'), t = b.textContent, filename = `banana-convertor-${key(SERIES[cur].chip).replace(/[^a-z0-9]+/g, '-')}-${dollars ? 'dollars' : 'bananas'}.png`;
  b.disabled = true;
  try {
    const data = await picture();
    if (window.claude?.use) { const d = await claude.use('downloads'); if (!d) throw 0; await d.save({ filename, data }); }
    else { const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(data), download: filename }); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1e4); }
  } catch { b.textContent = 'Not saved'; await new Promise(r => setTimeout(r, 2500)); }
  b.textContent = t; b.disabled = false;
}
function point(i) {
  const rows = prices[cur]; if (!rows || !geo) return; at = Math.max(0, Math.min(rows.length - 1, i)); const p = rows[at], X = geo.x(p[0]);
  $('cur').innerHTML = `<line x1="${X}" x2="${X}" y1="${geo.T}" y2="${geo.B}" stroke="var(--ink)" stroke-dasharray="3 3"/><circle cx="${X}" cy="${geo.h(val(p))}" r="6" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>`;
  const b = document.createElement('b'); b.textContent = vtxt(val(p));
  $('tip').replaceChildren(b, `${p[0]}: ${usd(p[1])}, banana ${(cost(p[0]) * 100).toFixed(1)}¢`); $('tip').hidden = false;
  const w = $('tip').offsetWidth; $('tip').style.left = Math.max(0, Math.min(geo.W - w, X > geo.W / 2 ? X - w - 12 : X + 12)) + 'px';
}
const unpoint = () => { $('tip').hidden = true; if ($('cur')) $('cur').innerHTML = ''; };

// ---------- start ----------
function view() { document.body.classList.toggle('time', $('view-time').checked); draw(); }
for (const i of ['view-now', 'view-time']) $(i).addEventListener('change', view);
$('later').addEventListener('click', () => { $('series').value = cur = now.ser; $('view-time').checked = true; view(); $('view-time').focus(); });
$('form').addEventListener('submit', e => { e.preventDefault(); convert(); });
$('q').addEventListener('change', () => { if (things.length) convert(); });
$('q').addEventListener('focus', e => e.target.select());
$('compare').addEventListener('toggle', () => { if ($('compare').open) $('q2').focus(); });
$('form2').addEventListener('submit', e => { e.preventDefault(); versus(); });
$('q2').addEventListener('change', () => { if (things.length) versus(); });
for (const i of ['peel-on', 'peel-off']) $(i).addEventListener('change', peel);
$('chips').append(...EXAMPLES.map(t => chip(t, () => ask(t))));
for (const k in SERIES) {
  let g = [...$('series').children].find(g => g.label === SERIES[k].group);
  if (!g) { g = Object.assign(document.createElement('optgroup'), { label: SERIES[k].group }); $('series').append(g); }
  g.append(new Option(SERIES[k].chip, k));
}
$('series').addEventListener('change', e => { cur = e.target.value; if (prices[cur]) draw(); });
for (const i of ['lay-end', 'lay-side']) $(i).addEventListener('change', lay);
[...$('mode').children].forEach((b, i) => b.onclick = () => { dollars = !!i; [...$('mode').children].forEach(c => c.setAttribute('aria-pressed', c === b)); draw(); });
$('ripe').innerHTML = RIPE.map(([n, c, t]) => `<div style="flex:${n} 1 0;--c:${c}">${t}</div>`).join('');
$('plot').addEventListener('pointermove', e => { if (!geo) return; const px = e.clientX - $('plot').getBoundingClientRect().left; let b = 0; prices[cur].forEach((p, i, r) => { if (Math.abs(geo.x(p[0]) - px) < Math.abs(geo.x(r[b][0]) - px)) b = i; }); point(b); });
$('png').addEventListener('click', save);
$('plot').addEventListener('pointerleave', unpoint); $('plot').addEventListener('blur', unpoint);
$('plot').addEventListener('keydown', e => { const s = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (s) { e.preventDefault(); point(at < 0 ? prices[cur].length - 1 : at + s); } });
const gazetteer = new Promise((ok, no) => document.head.append(Object.assign(document.createElement('script'), { src: 'data/towns.js', onload: ok, onerror: no }))).then(() => { const rows = table('towns'); rows.forEach(([n, st, km], i) => (towns[key(n)] ??= []).push(i)); townList = rows; }).catch(() => {});
(() => {
  try {
    const [b, p, t, l, a, wa] = ['bananas', 'prices', 'things', 'landmarks', 'places', 'waters'].map(table);
    for (const [name, checked, link, ...source] of table('cites')) for (const what of checked === 'both' ? ['size', 'weight'] : [checked]) (cites[name] ??= {})[what] = link ? [source.join(','), link] : wiki(source.join(','));
    for (const [y, v, k] of b) { banana[y] = +v; basis[y] = k; }
    for (const [s, y, v] of p) (prices[s] ??= []).push([+y, v * (SERIES[s].part || 1)]);
    prices.banana = b.map(r => [+r[0], cost(+r[0])]);
    const add = (it, al) => { things.push(it); for (const k of [it.name, ...al.split('|')]) if (k) byName[key(k)] = it; };
    for (const [name, kg, m, dim, al] of t) add({ name, kg: +kg, m: +m, dim }, al);
    for (const [name, the, kg, m, dim, al] of l) add({ name, the: +the, kg: +kg, m: +m, dim, proper: true }, al);
    for (const [name, the, kind, km, al] of a) for (const k of [name, ...al.split('|')]) if (k) (places[key(k)] ??= []).push({ name, the: +the, kind, area: km * 1e6 });
    // Rivers are listed in cubic metres a second, everything else in cubic kilometres.
    for (const [name, the, kind, amount, src, al] of wa) {
      const it = { name, the: +the, kind, src, v: amount * (kind === 'river' ? 1 : 1e9) }, k = key(name), swap = k.match(/^lake (.+)$/) ? k.slice(5) + ' lake' : k.match(/^(.+) lake$/) ? 'lake ' + k.slice(0, -5) : k.match(/^(.+) river$/) ? 'river ' + k.slice(0, -6) : '';
      for (const x of [name, swap, ...al.split('|')]) if (x) waters[key(x)] ??= it;
    }
  } catch (e) { miss('The Bureau’s records did not load.', 'Reload the page to try again.'); $('ct').textContent = 'The price records did not load'; return; }
  convert(); const ro = new ResizeObserver(draw); ro.observe($('svg'));
})();
}
