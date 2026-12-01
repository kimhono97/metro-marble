import type { SubwayLineSegmentSpec, SubwayLineSpec, TransitMode } from '../core/types';

/** A stretch of a line drawn in one colour */
export interface LineRun {
  key: string;
  color: string;
  /** Station ids in order; a closed loop repeats its first station at the end */
  stations: string[];
  /** How the run is drawn: the segment's mode, else the line's, else `metro` */
  mode: TransitMode;
}

function segmentStarts(line: SubwayLineSpec): number[] {
  return (line.segments ?? []).map((s) => line.stations.indexOf(s.from));
}

/**
 * Splits a line into colour runs. A plain line is one run (closed for a loop); a loop stitched from
 * several real lines (`segments`) gets one run per segment, each ending on the next segment's first
 * station so the runs join without a gap.
 */
export function lineRuns(line: SubwayLineSpec): LineRun[] {
  const segs = line.segments;
  const n = line.stations.length;
  if (!segs || segs.length === 0 || n === 0) {
    const stations = line.isLoop && n > 0 ? [...line.stations, line.stations[0]] : line.stations;
    return [{ key: line.id, color: line.color, stations, mode: line.mode ?? 'metro' }];
  }
  const starts = segmentStarts(line);
  return segs.map((seg, k) => {
    const end = starts[(k + 1) % segs.length];
    const ids: string[] = [];
    let i = starts[k];
    for (let guard = 0; guard <= n; guard++) {
      ids.push(line.stations[i]);
      if (ids.length > 1 && i === end) break;
      if (!line.isLoop && i === n - 1) break;
      i = (i + 1) % n;
    }
    return { key: `${line.id}:${seg.id}`, color: seg.color, stations: ids, mode: seg.mode ?? line.mode ?? 'metro' };
  });
}

/** The segment that owns the track from station index `i` to `i + 1` */
function segmentOfEdge(line: SubwayLineSpec, i: number): SubwayLineSegmentSpec | undefined {
  const segs = line.segments;
  if (!segs || segs.length === 0) return undefined;
  const n = line.stations.length;
  const starts = segmentStarts(line);
  let best = 0;
  let bestOffset = Infinity;
  starts.forEach((s, k) => {
    const offset = (i - s + n) % n;
    if (s >= 0 && offset < bestOffset) {
      bestOffset = offset;
      best = k;
    }
  });
  return segs[best];
}

function asLine(line: SubwayLineSpec, seg: SubwayLineSegmentSpec | undefined): SubwayLineSpec {
  return seg ? { ...line, name: seg.name, i18n: seg.i18n, color: seg.color, mode: seg.mode ?? line.mode } : line;
}

/**
 * How a line should be labelled for a train at `stationId` heading `dir`: the segment it is about
 * to run on for a stitched loop, otherwise the line itself.
 */
export function lineViewAt(
  line: SubwayLineSpec | undefined,
  stationId: string | null | undefined,
  dir: 1 | -1 = 1
): SubwayLineSpec | undefined {
  if (!line?.segments?.length || !stationId) return line;
  const n = line.stations.length;
  const i = line.stations.indexOf(stationId);
  if (i === -1) return line;
  return asLine(line, segmentOfEdge(line, dir === -1 ? (i - 1 + n) % n : i));
}

/** Every line label that serves `stationId`: both segments at a joint of a stitched loop */
export function lineViewsServing(line: SubwayLineSpec, stationId: string): SubwayLineSpec[] {
  if (!line.segments?.length) return [line];
  const n = line.stations.length;
  const i = line.stations.indexOf(stationId);
  if (i === -1) return [line];
  const ahead = segmentOfEdge(line, i);
  const behind = segmentOfEdge(line, (i - 1 + n) % n);
  return ahead === behind ? [asLine(line, ahead)] : [asLine(line, behind), asLine(line, ahead)];
}
