import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { coverageCell } from '../src/ui/suggestionCoverage.js';

const root = new URL('../', import.meta.url);
const cameras = readdirSync(new URL('config/', root))
  .filter((name) => /^cctv_sources\..+\.json$/.test(name))
  .map((name) => `config/${name}`);
const read = (path) => JSON.parse(readFileSync(new URL(path, root), 'utf8'));
// God's Eye View Canada: a camera list is an array of cameras, or a camera
// pack ({ format: 'gev-cctv-pack/1', cameras: [...] }, server/providers/cctv/catalog.js).
const cameraList = (data) =>
  Array.isArray(data) ? data : Array.isArray(data?.cameras) ? data.cameras : [];
const cells = (points) =>
  [...new Set(points.map(coverageCell).filter(Boolean))].sort();
const coverage = {
  global: [
    'ais-live-vessels',
    'flights',
    'local-firms',
    'recent-imagery',
    'satellites',
    'wind',
  ],
  cctv: cells([
    ...cameras.flatMap((path) => cameraList(read(path))),
    // God's Eye View Canada carries no Québec pack (public/quebec-cameras.json):
    // its cameras are the config lists above.
    ...(existsSync(new URL('public/quebec-cameras.json', root))
      ? read('public/quebec-cameras.json').cameras
      : []),
  ]),
  'street-level': [
    ...new Set(
      Object.values(
        read('config/street-level-suggestion-coverage.json').cities,
      ).flat(),
    ),
  ].sort(),
};
const output = JSON.stringify(coverage) + '\n';
// God's Eye View Canada: its camera lists hold about 200,000 cameras (upstream's
// a few thousand), 18,000-odd camera cells, about 48 kB gzipped; coarser cells
// would suggest cameras up to ~150 km off, which the 50 km camera area cannot show.
if (gzipSync(output).length >= 50_000)
  throw new Error('Suggestion coverage exceeds 50 kB gzipped');
const generated = new URL('src/ui/suggestionCoverage.json', root);
if (process.argv.includes('--check')) {
  if (readFileSync(generated, 'utf8') !== output)
    throw new Error(
      'Run node scripts/generate-suggestion-coverage.mjs to update the bundled coverage',
    );
} else writeFileSync(generated, output);
