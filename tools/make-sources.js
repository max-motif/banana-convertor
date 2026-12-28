// Rewrites SOURCES.md from the app and its data. Run: node tools/make-sources.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const box = { window: {} };
vm.createContext(box);
for (const f of ['bananas', 'prices', 'things', 'landmarks', 'places', 'waters', 'cites']) vm.runInContext(read(`data/${f}.js`), box);
const app = read('app.js'), start = app.indexOf('const HS ='), end = app.indexOf('\n};', app.indexOf('const SERIES = {')) + 3;
const SERIES = vm.runInContext(`(() => { ${app.slice(start, end)} return SERIES; })()`, box);
const table = f => box.window.DATA[f].trim().split('\n').slice(1).map(l => l.split(','));
const wiki = t => `[${t}](https://en.wikipedia.org/wiki/${encodeURIComponent(t.replace(/ /g, '_')).replace(/\(/g, '%28').replace(/\)/g, '%29')})`;
const link = ([name, url]) => `[${name.replace(/^the /, '')}](${url.replace(/\(/g, '%28').replace(/\)/g, '%29')})`;
const cites = {}, missing = [];
for (const [name, checked, url, ...source] of table('cites')) for (const what of checked === 'both' ? ['size', 'weight'] : [checked]) (cites[name] ??= {})[what] = url ? link([source.join(','), url]) : wiki(source.join(','));
const cited = (name, what) => cites[name]?.[what] || (missing.push(`${name} (${what})`), 'no source');

const out = [`# Sources

Where every figure in the app comes from. This file is generated from the app itself: run \`node tools/make-sources.js\` after changing the data.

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
`];
let group = '';
for (const [key, s] of Object.entries(SERIES)) {
  if (key === 'banana') continue;
  if (s.group !== group) out.push(`\n### ${group = s.group}\n`);
  const years = table('prices').filter(r => r[0] === key).map(r => +r[1]);
  out.push(`- **${s.chip}** (${Math.min(...years)} to ${Math.max(...years)}, ${years.length} figures). ${s.note.trim()} Sources: ${s.src.map(link).join('; ')}.`);
}

out.push(`
## Places

- US states and towns, land area: [US Census Bureau Gazetteer Files](https://www.census.gov/geographies/reference-files/time-series/geo/gazetteer-files.html)
- Countries, total area: ${wiki('List of countries and dependencies by area')}
- Cities and boroughs: ${table('places').filter(r => r[2] === 'city').map(r => cited(r[0], 'size')).join(', ')}

## Water
`);
const waters = table('waters'), names = src => waters.filter(r => r[4] === src).map(r => r[0]).join(', ');
for (const [src, by] of [['noaa', '[NOAA, World Ocean Volumes](https://www.ncei.noaa.gov/sites/default/files/2023-01/World%20Ocean%20Volumes.pdf)'], ['wiki', wiki('List of lakes by volume')], ['wikires', wiki('List of reservoirs by volume')], ['lubbers', '[LakeLubbers](https://www.lakelubbers.com/)'], ['ucsd', '[UC San Diego, river discharge table](https://geowiki.ucsd.edu/sio15/topics/topic13.html)'], ['wikius', wiki('List of rivers of the United States by discharge')]]) out.push(`- ${by}: ${names(src)}`);
const rest = waters.filter(r => r[4] === 'typical');
out.push(`- One source each: ${rest.map(r => `${r[0]} (${cited(r[0], 'size')})`).join(', ')}`);

for (const [title, file, kg, m] of [['Landmarks', 'landmarks', 2, 3], ['Things', 'things', 1, 2]]) {
  out.push(`\n## ${title}\n\nRounded. Where only a weight or only a size is given, that is the only one the app holds.\n`, '| Name | Size | Weight |', '|---|---|---|');
  for (const r of table(file)) out.push(`| ${r[0]} | ${+r[m] ? cited(r[0], 'size') : ''} | ${+r[kg] ? cited(r[0], 'weight') : ''} |`);
}
if (missing.length) { console.error('No source in data/cites.js for:', missing.join(', ')); process.exitCode = 1; }
fs.writeFileSync(path.join(root, 'SOURCES.md'), out.join('\n') + '\n');
