/**
 * HQ scan for a city map (docs/NEW_CITY_GUIDE.md): runs scripts/balance-benchmark.ts on one map
 * with a different HQ candidate set, without editing the map file.
 *
 *   npx tsx scripts/hq-scan.ts --map berlin --games 380                  # every ordinary loop street
 *   npx tsx scripts/hq-scan.ts --map berlin --hqs westhafen,neukoelln,… --games 200 --seed 1
 *
 * Without --hqs every street-deed cell on the map's loop line(s) becomes a candidate, so pick a
 * --games multiple of the candidate count (HQs are assigned round-robin). Every other flag
 * (--scenarios, --seed, --json, --progress) goes to the benchmark; --maps is set to --map.
 * Run it in the background and read the progress file (default docs/qa/balance-progress.txt).
 */
import { getCityMapById } from '../src/maps';

const argv = process.argv.slice(2);
const take = (flag: string): string | undefined => {
  const i = argv.indexOf(flag);
  if (i < 0) return undefined;
  const [, value] = argv.splice(i, 2);
  return value;
};

const mapId = take('--map');
if (!mapId) {
  console.error('Usage: npx tsx scripts/hq-scan.ts --map <id> [--hqs a,b,c] [benchmark flags]');
  process.exit(1);
}
const hqs = take('--hqs');
take('--maps');

const map = getCityMapById(mapId);
const loopStations = map.lines.filter((l) => l.isLoop).flatMap((l) => l.stations);
map.hqCandidates = hqs
  ? hqs.split(',').map((s) => s.trim()).filter(Boolean)
  : [...new Set(loopStations)].filter((id) => map.stations[id]?.deed?.kind === 'street');
for (const id of map.hqCandidates) {
  if (!map.stations[id]?.isCell) throw new Error(`HQ candidate ${id} is not a cell on ${mapId}`);
}
console.log(`HQ candidates on ${mapId} (${map.hqCandidates.length}): ${map.hqCandidates.join(', ')}`);

process.argv = [process.argv[0], process.argv[1], '--maps', mapId, ...argv];
await import('./balance-benchmark.ts');
