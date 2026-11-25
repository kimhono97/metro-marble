import { CityMapSpec, LoopDirection, StationKind } from './types';

export interface LineArm {
  lineId: string;
  dir: 1 | -1;
  angle: number;
}

export interface WalkResult {
  stopStationId: string;
  arrivedLineId: string;
  arrivedDir: 1 | -1;
  nextLineId: string;
  nextDir: 1 | -1;
  path: string[];
}

export class MapGraph {
  readonly map: CityMapSpec;
  readonly loopDirection: LoopDirection;
  readonly cellIds: string[];
  readonly lineById: Map<string, CityMapSpec['lines'][number]>;
  readonly armsByCell: Map<string, LineArm[]>;
  readonly linesServingStation: Map<string, string[]>;

  constructor(map: CityMapSpec, loopDirection: LoopDirection = 'cw') {
    this.map = map;
    this.loopDirection = loopDirection;
    this.lineById = new Map(map.lines.map((l) => [l.id, l]));
    this.cellIds = Object.values(map.stations)
      .filter((s) => s.isCell)
      .map((s) => s.id);
    this.linesServingStation = new Map();
    for (const line of map.lines) {
      for (const stId of line.stations) {
        const list = this.linesServingStation.get(stId) ?? [];
        if (!list.includes(line.id)) list.push(line.id);
        this.linesServingStation.set(stId, list);
      }
    }
    this.armsByCell = new Map();
    for (const cellId of this.cellIds) {
      this.armsByCell.set(cellId, this.computeArms(cellId));
    }
  }

  private computeArms(cellId: string): LineArm[] {
    const origin = this.map.stations[cellId];
    const arms: LineArm[] = [];
    for (const line of this.map.lines) {
      const idx = line.stations.indexOf(cellId);
      if (idx === -1) continue;
      if (line.isLoop) {
        const nextSt = this.map.stations[line.stations[(idx + 1) % line.stations.length]];
        const prevSt = this.map.stations[line.stations[(idx - 1 + line.stations.length) % line.stations.length]];
        arms.push({
          lineId: line.id,
          dir: 1,
          angle: Math.atan2(nextSt.z - origin.z, nextSt.x - origin.x),
        });
        arms.push({
          lineId: line.id,
          dir: -1,
          angle: Math.atan2(prevSt.z - origin.z, prevSt.x - origin.x),
        });
      } else {
        if (idx + 1 < line.stations.length) {
          const nextSt = this.map.stations[line.stations[idx + 1]];
          arms.push({
            lineId: line.id,
            dir: 1,
            angle: Math.atan2(nextSt.z - origin.z, nextSt.x - origin.x),
          });
        }
        if (idx - 1 >= 0) {
          const prevSt = this.map.stations[line.stations[idx - 1]];
          arms.push({
            lineId: line.id,
            dir: -1,
            angle: Math.atan2(prevSt.z - origin.z, prevSt.x - origin.x),
          });
        }
      }
    }
    // Ascending screen-space angle (x right, z down)
    arms.sort((a, b) => a.angle - b.angle);
    return arms;
  }

  get loopForwardDir(): 1 | -1 {
    return this.loopDirection === 'cw' ? 1 : -1;
  }

  get loopBackwardDir(): 1 | -1 {
    return this.loopDirection === 'cw' ? -1 : 1;
  }

  private isLoopLine(lineId: string): boolean {
    return Boolean(this.lineById.get(lineId)?.isLoop);
  }

  /** All valid outgoing arms from a cell (excludes any loop line's reverse arm) */
  getValidOutgoingArms(cellId: string): LineArm[] {
    const arms = this.armsByCell.get(cellId) ?? [];
    return arms.filter(
      (a) => !(this.isLoopLine(a.lineId) && a.dir === this.loopBackwardDir)
    );
  }

  isFarEnd(cellId: string, lineId: string, dir: 1 | -1): boolean {
    const line = this.lineById.get(lineId);
    if (!line || line.isLoop) return false;
    const idx = line.stations.indexOf(cellId);
    if (idx === -1) return false;
    const nextIdx = idx + dir;
    return nextIdx < 0 || nextIdx >= line.stations.length;
  }

  /**
   * Classic Rule I10 (Forced Right-Turn in CW, Forced Left-Turn in CCW):
   * Arrival arm is (arrivedLineId, -arrivedDir).
   * In CW mode, sweep toward LOWER indices (clockwise on screen / right turn).
   * In CCW mode, sweep toward HIGHER indices (counter-clockwise on screen / left turn).
   * Pick the first arm of another line (excluding the loop's backward arm).
   */
  getExit(cellId: string, arrivedLineId: string, arrivedDir: 1 | -1): { lineId: string; dir: 1 | -1 } {
    const arms = this.armsByCell.get(cellId) ?? [];
    const n = arms.length;
    const arrivalArmIdx = arms.findIndex(
      (a) => a.lineId === arrivedLineId && a.dir === (-arrivedDir as 1 | -1)
    );

    const sweepSign = this.loopDirection === 'cw' ? -1 : 1;

    if (arrivalArmIdx !== -1 && n > 1) {
      for (let q = 1; q < n; q++) {
        const cand = arms[(arrivalArmIdx + sweepSign * q + n) % n];
        if (
          cand.lineId !== arrivedLineId &&
          !(this.isLoopLine(cand.lineId) && cand.dir === this.loopBackwardDir)
        ) {
          return { lineId: cand.lineId, dir: cand.dir };
        }
      }
    }

    if (!this.isLoopLine(arrivedLineId) && this.isFarEnd(cellId, arrivedLineId, arrivedDir)) {
      const servingLoop = this.map.lines.find(
        (l) => l.isLoop && l.stations.includes(cellId)
      );
      return { lineId: servingLoop?.id ?? this.map.loopLineId, dir: this.loopForwardDir };
    }
    return { lineId: arrivedLineId, dir: arrivedDir };
  }

  /** Single station step along current line; entering loop line or interior transfer at branch ends */
  stepOne(
    stationId: string,
    lineId: string,
    dir: 1 | -1
  ): { stationId: string; lineId: string; dir: 1 | -1; endedBranch: boolean; oldLineId: string; oldDir: 1 | -1 } {
    const line = this.lineById.get(lineId)!;
    const idx = line.stations.indexOf(stationId);
    if (line.isLoop) {
      const fDir = this.loopForwardDir;
      const nextIdx = (idx + fDir + line.stations.length) % line.stations.length;
      return {
        stationId: line.stations[nextIdx],
        lineId,
        dir: fDir,
        endedBranch: false,
        oldLineId: lineId,
        oldDir: dir,
      };
    }
    const nextIdx = idx + dir;
    const nextStationId = line.stations[nextIdx];
    if (nextIdx <= 0 || nextIdx >= line.stations.length - 1) {
      const servingLoop = this.map.lines.find(
        (l) => l.isLoop && l.stations.includes(nextStationId)
      );
      if (servingLoop) {
        return {
          stationId: nextStationId,
          lineId: servingLoop.id,
          dir: this.loopForwardDir,
          endedBranch: true,
          oldLineId: lineId,
          oldDir: dir,
        };
      }
      // Interior terminus (e.g. 샛강 on 신림선, 신사 on 신분당선, 서울역 on 공항철도):
      // seamlessly turn onto an intersecting line at this terminus.
      const exit = this.getExit(nextStationId, lineId, dir);
      return {
        stationId: nextStationId,
        lineId: exit.lineId,
        dir: exit.dir,
        endedBranch: true,
        oldLineId: lineId,
        oldDir: dir,
      };
    }
    return {
      stationId: nextStationId,
      lineId,
      dir,
      endedBranch: false,
      oldLineId: lineId,
      oldDir: dir,
    };
  }

  /** Walk `steps` stations from `startStationId` departing on `(departLineId, departDir)` */
  walk(startStationId: string, departLineId: string, departDir: 1 | -1, steps: number): WalkResult {
    let curStation = startStationId;
    let curLine = departLineId;
    let curDir = departDir;
    let arrivedLine = departLineId;
    let arrivedDir = departDir;
    const path: string[] = [startStationId];

    let n = 0;
    while (true) {
      const res = this.stepOne(curStation, curLine, curDir);
      curStation = res.stationId;
      curLine = res.lineId;
      curDir = res.dir;
      arrivedLine = res.endedBranch ? res.oldLineId : res.lineId;
      arrivedDir = res.endedBranch ? res.oldDir : res.dir;
      path.push(curStation);
      n += 1;
      if (n >= steps && this.map.stations[curStation].isCell) {
        break;
      }
      if (n > 200) break; // safety guard
    }

    const next = this.getExit(curStation, arrivedLine, arrivedDir);
    return {
      stopStationId: curStation,
      arrivedLineId: arrivedLine,
      arrivedDir,
      nextLineId: next.lineId,
      nextDir: next.dir,
      path,
    };
  }

  /** Teleport arrival direction per Rule I11 */
  getTeleportExit(stationId: string): { lineId: string; dir: 1 | -1 } {
    const serving = this.linesServingStation.get(stationId) ?? [this.map.loopLineId];
    const servingLoop = this.map.lines.find((l) => l.isLoop && serving.includes(l.id));
    if (servingLoop) {
      return this.getExit(stationId, servingLoop.id, this.loopForwardDir);
    }
    // First line in map.lines order entering forward (+1)
    for (const line of this.map.lines) {
      if (serving.includes(line.id)) {
        const idx = line.stations.indexOf(stationId);
        const dir: 1 | -1 = idx > 0 ? 1 : -1;
        return this.getExit(stationId, line.id, dir);
      }
    }
    return { lineId: this.map.loopLineId, dir: this.loopForwardDir };
  }

  /** Walk forward along current departure line until landing on a cell of target kind */
  walkToNearestKind(
    startStationId: string,
    departLineId: string,
    departDir: 1 | -1,
    kind: StationKind
  ): WalkResult {
    let curStation = startStationId;
    let curLine = departLineId;
    let curDir = departDir;
    let arrivedLine = departLineId;
    let arrivedDir = departDir;
    const path: string[] = [startStationId];

    for (let safety = 0; safety < 200; safety++) {
      const res = this.stepOne(curStation, curLine, curDir);
      curStation = res.stationId;
      curLine = res.lineId;
      curDir = res.dir;
      arrivedLine = res.endedBranch ? res.oldLineId : res.lineId;
      arrivedDir = res.endedBranch ? res.oldDir : res.dir;
      path.push(curStation);
      const st = this.map.stations[curStation];
      if (st.isCell && st.deed?.kind === kind) {
        break;
      }
    }
    const next = this.getExit(curStation, arrivedLine, arrivedDir);
    return {
      stopStationId: curStation,
      arrivedLineId: arrivedLine,
      arrivedDir,
      nextLineId: next.lineId,
      nextDir: next.dir,
      path,
    };
  }
}
