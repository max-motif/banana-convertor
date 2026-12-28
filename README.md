# Banana Convertor 🍌

A unit converter with one unit. Give it a weight, a length, an area, an amount of liquid, a price or the name of a thing, and it answers in standard bananas.

![The price of a tractor, in bananas, 1935 to 2014](docs/tractor.png)

A horse is 2,720 bananas. The Eiffel Tower is 54.9 million. Texas takes 38.7 trillion banana peels.

## What it does

**Static conversion**

| You type | You get |
|---|---|
| `180 lb`, `2 tons`, `horse` | bananas by weight, peel on or off |
| `6 ft 2 in`, `Eiffel Tower height` | bananas laid end to end, or upright side by side in soldier course |
| `5 acres`, `Texas`, `Ithaca, NY` | banana peels, opened flat |
| `3 gallons`, `Lake Superior`, `Nile` | banana smoothies, by the second for rivers |
| `$40 in 1975`, `movie ticket in 1980` | bananas at that year’s banana price |

It knows about 380 landmarks, 190 everyday things, 130 bodies of water, every country and US state, and about 36,000 US towns. Any answer can be compared with a second one.

**Prices over time**

About fifty charts of US prices, some from 1920, in bananas or in plain dollars: tuition, rent, cars, horses, groceries, fruit, doctor visits, haircuts, gold and more. Every chart lists its sources, has a table of its figures, and downloads as a PNG.

## Run it

Open `index.html` in a browser. There is nothing to install or build, and it works straight from a folder on your disk.

To put it online with GitHub Pages, go to **Settings → Pages**, choose **Deploy from a branch**, then your main branch and the root folder.

## The standard banana

| | |
|---|---|
| Weight | 184 g with the peel, 118 g peeled |
| Length | 19 cm |
| Width | 3.5 cm |
| Peel, opened flat | 175 cm² |
| As a smoothie | 124 ml |

A price becomes bananas by dividing it by the price of one whole 184 g banana in the same year. No figure is adjusted for inflation, because the banana does that job.

## How far to trust it

- **Banana prices** are published US averages for 1965, 1969 to 1977, and 1980 on. Other years back to 1939 come from a price index and are good to about 10%. Before 1939 they are estimated from New York prices.
- **Bananas were at their cheapest in the 1930s.** Many charts have a hump there. It is the banana that moved.
- **Some price series are estimates** or join two different measures. The note under each chart says so.
- **Things and landmarks** each have a published source, linked with the answer. Most are Wikipedia articles, and the rest are makers’ specifications, official sites, shops and the USDA. Figures are rounded. Where a source gives a range, the figure is one value inside it. A kind of thing is stood in for by one breed or model: a Holstein for a cow, a Honda Accord for a sedan.
- **The area of a peel** is good to about 15%.

[SOURCES.md](SOURCES.md) lists the source of every figure.

## Files

| File | Holds |
|---|---|
| `index.html`, `style.css` | the page |
| `app.js` | the converter, the charts, and the name, note and sources of each price series |
| `data/bananas.js`, `data/prices.js` | banana prices and all other prices, by year |
| `data/things.js`, `data/landmarks.js` | weights and sizes |
| `data/places.js`, `data/towns.js` | areas |
| `data/waters.js` | volumes and river flows |
| `data/cites.js` | the source of each weight, size and volume |
| `tools/make-sources.js` | rebuilds `SOURCES.md` |

The data files are plain comma-separated rows inside a small script, so that the page also works when opened from disk.

**To add a thing**, add a row to `data/things.js`: name, kilograms, metres, what the metres measure, and other names split by `|`. Then add its source to `data/cites.js`: name, what the source covers (`size`, `weight` or `both`), a link and the source’s name. Leave the link empty for a Wikipedia article and give its title.

**To add a price series**, add its rows to `data/prices.js` and one entry to `SERIES` in `app.js`. Then run `node tools/make-sources.js`.

## Privacy

There are no accounts, cookies, analytics or server. What you type stays in your browser. The page loads its two typefaces from Google Fonts, so Google receives the request for them. Remove the font link in `index.html` to avoid that, and the page falls back to system fonts.

When the app runs as a page on claude.ai it can also ask Claude to estimate a thing it has no record of, and it labels the answer as an estimate. Anywhere else that step is skipped and the app says it has no record.

## Credits

- Data: US Bureau of Labor Statistics, US Census Bureau, US Department of Agriculture, NOAA, Wikipedia and the others listed in [SOURCES.md](SOURCES.md). Wikipedia’s text is available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
- Typefaces: [Libre Franklin](https://fonts.google.com/specimen/Libre+Franklin) and [Old Standard TT](https://fonts.google.com/specimen/Old+Standard+TT), both under the SIL Open Font License.
- Built with [Claude](https://claude.ai).

The Bureau of Standard Bananas is fictional. Product, company and institution names are used only to say what a price is for, and none of them is connected with this project.

## License

The code is under the [MIT License](LICENSE).
