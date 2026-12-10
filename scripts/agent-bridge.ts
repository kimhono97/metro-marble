import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import Ably from 'ably';
import {
  CityMapSpec,
  DomainEvent,
  GameSession,
  GameState,
  PlayerAction,
  PlayerInit,
  PlayerPort,
  PlayerView,
  getCurrentPrice,
  getPlayerNetWorth,
} from '../src/core';
import { AiDifficulty, LocalAiAdapter } from '../src/ai/localAi';
import { getCityMapById } from '../src/maps';
import {
  ABLY_MSG,
  DecisionRequestMsg,
  GameEventsMsg,
  PlayerActionMsg,
  RoomSeat,
  RoomSnapshot,
  SeatJoinRequestMsg,
  generateClientId,
  generateRoomCode,
  roomChannelName,
} from '../src/multiplayer/protocol';
import { RemotePlayerAdapter } from '../src/multiplayer/remotePlayerAdapter';

// Load .env.local for ABLY_API_KEY
function loadEnvLocal(): void {
  const envPath = path.resolve(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim();
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();
const ABLY_API_KEY = process.env.ABLY_API_KEY;
const METRO_BASE_URL = (process.env.METRO_BASE_URL || 'https://metro-marble.vercel.app').replace(/\/$/, '');

function createBridgeAblyClient(clientId: string): Ably.Realtime {
  if (ABLY_API_KEY) {
    return new Ably.Realtime({ key: ABLY_API_KEY, clientId });
  }
  return new Ably.Realtime({
    authUrl: `${METRO_BASE_URL}/api/ably-token?clientId=${encodeURIComponent(clientId)}`,
    clientId,
  });
}

const PORT = Number(process.env.AGENT_BRIDGE_PORT || 5174);

function describeAction(action: PlayerAction, state: PlayerView, map: CityMapSpec): string {
  const st = (id: string) => map.stations[id]?.name ?? id;
  switch (action.type) {
    case 'CHOOSE_HQ':
      return `본사 선택: ${st(action.stationId)} (230억)`;
    case 'ROLL':
      return '주사위 굴리기';
    case 'PAY_BAIL':
      return `운행 정지 해제 (${state.rules.bailAmount}억)`;
    case 'USE_RELEASE_CARD':
      return '운행 재개권 사용';
    case 'BUY_STATION': {
      const id = state.pendingBuyStationId!;
      return `${st(id)} 운영권 인수 (${getCurrentPrice(state as never, map, id)}억)`;
    }
    case 'START_AUCTION': {
      const id = state.pendingBuyStationId!;
      return `${st(id)} 입찰로 넘기기`;
    }
    case 'BID':
      return `${action.amount}억 입찰`;
    case 'FOLD_AUCTION':
      return '입찰 포기';
    case 'PUBLIC_OFFERING_BUY':
      return `공모 인수: ${st(action.stationId)} (${getCurrentPrice(state as never, map, action.stationId)}억)`;
    case 'PUBLIC_OFFERING_SKIP':
      return '공모 건너뛰기';
    case 'BUILD_FACILITY':
      return `시설 개발: ${st(action.stationId)} (${map.stations[action.stationId].deed?.houseCost ?? 0}억)`;
    case 'SELL_FACILITY':
      return `시설 매각: ${st(action.stationId)}`;
    case 'MORTGAGE':
      return `담보 대출: ${st(action.stationId)}`;
    case 'REDEEM':
      return `담보 해제: ${st(action.stationId)}`;
    case 'DECLARE_BANKRUPT':
      return '파산 선언';
    case 'END_TURN':
      return '차례 끝';
  }
}

function summarizeViewForAgent(
  view: PlayerView,
  legalActions: PlayerAction[],
  map: CityMapSpec,
  recentLog: string[]
) {
  const me = view.players[view.viewerIndex];
  const myStations = Object.values(view.cells)
    .filter((c) => c.ownerIndex === me.index)
    .map((c) => {
      const s = map.stations[c.stationId];
      return {
        id: c.stationId,
        name: s.name,
        zone: s.deed?.groupId ?? s.deed?.kind,
        level: c.level,
        mortgaged: c.mortgaged,
      };
    });

  const zoneProgress = map.zones
    .map((z) => {
      const owned = z.stations.filter((id) => view.cells[id]?.ownerIndex === me.index);
      if (owned.length === 0) return null;
      const missing = z.stations
        .filter((id) => view.cells[id]?.ownerIndex !== me.index)
        .map((id) => ({
          id,
          name: map.stations[id].name,
          owner:
            view.cells[id]?.ownerIndex !== null
              ? view.players[view.cells[id].ownerIndex!].name
              : '미분양',
        }));
      return {
        zoneId: z.id,
        zoneName: z.name,
        owned: owned.length,
        total: z.stations.length,
        monopoly: owned.length === z.stations.length,
        missing,
      };
    })
    .filter(Boolean);

  const buildableStationIds = legalActions
    .filter((a): a is Extract<PlayerAction, { type: 'BUILD_FACILITY' }> => a.type === 'BUILD_FACILITY')
    .map((a) => a.stationId);
  const mortgageableStationIds = legalActions
    .filter((a): a is Extract<PlayerAction, { type: 'MORTGAGE' }> => a.type === 'MORTGAGE')
    .map((a) => a.stationId);

  return {
    round: view.round,
    maxRounds: view.rules.maxRounds,
    phase: view.phase,
    me: {
      index: me.index,
      name: me.name,
      cash: me.cash,
      worth: getPlayerNetWorth(view as never, map, me.index),
      station: me.stationId ? map.stations[me.stationId]?.name : null,
      hq: me.hqStationId ? map.stations[me.hqStationId]?.name : null,
      turnsUntilSettlement: me.turnsUntilSettlement,
      suspended: me.suspended,
      releaseCards: me.releaseCards,
      ownedCount: myStations.length,
      ownedStations: myStations,
      zoneProgress,
      buildableStationIds,
      mortgageableStationIds,
    },
    opponents: view.players
      .filter((p) => p.index !== me.index)
      .map((p) => ({
        index: p.index,
        name: p.name,
        cash: p.cash,
        worth: getPlayerNetWorth(view as never, map, p.index),
        station: p.stationId ? map.stations[p.stationId]?.name : null,
        bankrupt: p.bankrupt,
        ownedCount: Object.values(view.cells).filter((c) => c.ownerIndex === p.index).length,
      })),
    auction: view.auction
      ? {
          station: map.stations[view.auction.stationId]?.name,
          currentBid: view.auction.currentBid,
          highestBidder:
            view.auction.highestBidder !== null ? view.players[view.auction.highestBidder].name : null,
        }
      : null,
    recentLog: recentLog.slice(-8),
    legalActions: legalActions.map((a, idx) => ({
      index: idx,
      type: a.type,
      label: describeAction(a, view, map),
      ...(a.type === 'CHOOSE_HQ' ||
      a.type === 'PUBLIC_OFFERING_BUY' ||
      a.type === 'BUILD_FACILITY' ||
      a.type === 'SELL_FACILITY' ||
      a.type === 'MORTGAGE' ||
      a.type === 'REDEEM'
        ? { stationId: a.stationId }
        : {}),
      ...(a.type === 'BID' ? { amount: a.amount } : {}),
    })),
  };
}

// =========================================================================
// 1. AGENT CLIENT CONNECTIONS (joins any Ably room as a remote player)
// =========================================================================
interface AgentClientRecord {
  agentId: string;
  roomId: string;
  name: string;
  ably: Ably.Realtime;
  channel: Ably.RealtimeChannel;
  latestSnapshot: RoomSnapshot | null;
  pendingReq: DecisionRequestMsg | null;
  waiters: Array<() => void>;
  recentLog: string[];
  gameOver: boolean;
  finalState: GameState | null;
}

const agents = new Map<string, AgentClientRecord>();

function notifyWaiters(rec: AgentClientRecord): void {
  const list = rec.waiters.splice(0, rec.waiters.length);
  for (const w of list) w();
}

async function joinAsAgent(roomIdRaw: string, name: string): Promise<AgentClientRecord> {
  const roomId = roomIdRaw.trim().toUpperCase();
  const agentId = generateClientId('agent');
  const ably = createBridgeAblyClient(agentId);
  const channel = ably.channels.get(roomChannelName(roomId));

  const rec: AgentClientRecord = {
    agentId,
    roomId,
    name: name.trim() || '에이전트철도',
    ably,
    channel,
    latestSnapshot: null,
    pendingReq: null,
    waiters: [],
    recentLog: [],
    gameOver: false,
    finalState: null,
  };

  await channel.attach();
  await channel.presence.enter({ role: 'agent', name: rec.name });

  await channel.subscribe(ABLY_MSG.ROOM_SNAPSHOT, (msg) => {
    const snap = msg.data as RoomSnapshot;
    rec.latestSnapshot = snap;
    if (snap.state?.phase === 'GAME_OVER') {
      rec.gameOver = true;
      rec.finalState = snap.state;
      notifyWaiters(rec);
    }
  });

  await channel.subscribe(ABLY_MSG.GAME_EVENTS, (msg) => {
    const data = msg.data as GameEventsMsg;
    const map = getCityMapById(data.state.mapId);
    for (const ev of data.events) {
      rec.recentLog.push(formatShortEvent(ev, data.state, map));
    }
    if (rec.recentLog.length > 30) rec.recentLog = rec.recentLog.slice(-30);
    if (data.state.phase === 'GAME_OVER') {
      rec.gameOver = true;
      rec.finalState = data.state;
      notifyWaiters(rec);
    }
  });

  await channel.subscribe(ABLY_MSG.DECISION_REQ, (msg) => {
    const req = msg.data as DecisionRequestMsg;
    if (req.targetClientId === agentId) {
      rec.pendingReq = req;
      notifyWaiters(rec);
    }
  });

  const joinReq: SeatJoinRequestMsg = { clientId: agentId, name: rec.name };
  await channel.publish(ABLY_MSG.SEAT_JOIN_REQ, joinReq);
  await channel.publish(ABLY_MSG.SYNC_REQ, { clientId: agentId });

  agents.set(agentId, rec);
  return rec;
}

function formatShortEvent(ev: DomainEvent, state: GameState, map: CityMapSpec): string {
  const p = (i: number) => state.players[i]?.name ?? `P${i + 1}`;
  const s = (id: string) => map.stations[id]?.name ?? id;
  switch (ev.type) {
    case 'HQ_CHOSEN':
      return `${p(ev.playerIndex)} 본사→${s(ev.stationId)}`;
    case 'DICE_ROLLED':
      return `${p(ev.playerIndex)} 주사위 ${ev.dice[0]}+${ev.dice[1]}${ev.isDouble ? '(더블)' : ''}`;
    case 'TRAIN_MOVED':
      return `${p(ev.playerIndex)}→${s(ev.toStationId)}`;
    case 'STATION_BOUGHT':
      return `${p(ev.playerIndex)} ${s(ev.stationId)} 인수(${ev.price}억)`;
    case 'PUBLIC_OFFERING_BOUGHT':
      return `${p(ev.playerIndex)} ${s(ev.stationId)} 공모(${ev.price}억)`;
    case 'AUCTION_ENDED':
      return ev.winnerIndex !== null
        ? `${p(ev.winnerIndex)} ${s(ev.stationId)} 낙찰(${ev.price}억)`
        : `${s(ev.stationId)} 유찰`;
    case 'RENT_PAID':
      return `${p(ev.payerIndex)}→${p(ev.ownerIndex)} 사용료 ${ev.amount}억(${s(ev.stationId)})`;
    case 'FACILITY_BUILT':
      return `${p(ev.playerIndex)} ${s(ev.stationId)} Lv${ev.newLevel}`;
    case 'SETTLEMENT_PAID':
      return `${p(ev.playerIndex)} 정산 +${ev.amount}억`;
    case 'CARD_DRAWN':
      return `${p(ev.playerIndex)} 카드「${ev.title}」`;
    case 'SUSPENDED':
      return `${p(ev.playerIndex)} 운행정지`;
    case 'PLAYER_BANKRUPT':
      return `${p(ev.playerIndex)} 파산`;
    case 'GAME_ENDED':
      return `게임종료 1위:${p(ev.ranking[0])}`;
    default:
      return ev.type;
  }
}

// =========================================================================
// 2. HEADLESS ABLY HOST ROOM (for Agent vs Agent vs AI matches)
// =========================================================================
interface HeadlessHostRecord {
  roomId: string;
  hostClientId: string;
  ably: Ably.Realtime;
  channel: Ably.RealtimeChannel;
  snapshot: RoomSnapshot;
  remoteAdapters: RemotePlayerAdapter[];
  session: GameSession | null;
  comments: Array<{ round: number; player: string; comment: string }>;
  transcript: string[];
}

const hostedRooms = new Map<string, HeadlessHostRecord>();

async function createHeadlessHostRoom(params: {
  mapId?: string;
  maxRounds?: number;
  remoteSeats?: number;
  aiDifficulties?: AiDifficulty[];
  seed?: number;
}): Promise<HeadlessHostRecord> {
  const roomId = generateRoomCode();
  const hostClientId = generateClientId('bridge-host');
  const mapId = params.mapId ?? 'seoul';
  const maxRounds = params.maxRounds ?? 20;
  const remoteSeats = Math.max(1, Math.min(4, params.remoteSeats ?? 2));
  const aiDiffs = params.aiDifficulties ?? ['medium', 'strong'];
  const colors = ['#ef4444', '#f59e0b', '#22c55e', '#a855f7'];
  const aiNames = ['오즈메트로', '도로시철도', '한강레일', '사자교통'];

  const seats: RoomSeat[] = [];
  for (let i = 0; i < 4; i++) {
    if (i < remoteSeats) {
      seats.push({
        index: i,
        id: `seat-${i}`,
        name: `에이전트 ${i + 1}`,
        color: colors[i],
        kind: 'remote',
        difficulty: 'medium',
        clientId: null,
        connected: false,
      });
    } else {
      const aiIdx = i - remoteSeats;
      seats.push({
        index: i,
        id: `seat-${i}`,
        name: aiNames[aiIdx % aiNames.length],
        color: colors[i],
        kind: 'local_ai',
        difficulty: aiDiffs[aiIdx] ?? 'medium',
        clientId: null,
        connected: true,
      });
    }
  }

  const ably = createBridgeAblyClient(hostClientId);
  const channel = ably.channels.get(roomChannelName(roomId));
  await channel.attach();
  await channel.presence.enter({ role: 'host', name: 'BridgeHost' });

  const rec: HeadlessHostRecord = {
    roomId,
    hostClientId,
    ably,
    channel,
    snapshot: {
      roomId,
      hostClientId,
      hostEpoch: 1,
      status: 'lobby',
      mapId,
      maxRounds,
      seats,
      seq: 0,
      state: null,
    },
    remoteAdapters: [],
    session: null,
    comments: [],
    transcript: [],
  };

  const publishSnapshot = async () => {
    await channel.publish(ABLY_MSG.ROOM_SNAPSHOT, rec.snapshot);
  };

  await channel.subscribe(ABLY_MSG.SYNC_REQ, () => {
    void publishSnapshot();
  });

  await channel.subscribe(ABLY_MSG.SEAT_JOIN_REQ, (msg) => {
    const req = msg.data as SeatJoinRequestMsg;
    const existing = rec.snapshot.seats.find((s) => s.kind === 'remote' && s.clientId === req.clientId);
    if (existing) {
      existing.connected = true;
      if (req.name.trim()) existing.name = req.name.trim();
      void publishSnapshot();
      return;
    }
    if (rec.snapshot.status !== 'lobby') {
      void publishSnapshot();
      return;
    }
    const open = rec.snapshot.seats.find((s) => s.kind === 'remote' && !s.clientId);
    if (open) {
      open.clientId = req.clientId;
      open.name = req.name.trim() || `에이전트 ${open.index + 1}`;
      open.connected = true;
      void publishSnapshot();

      // Auto-start when all remote seats are filled!
      const allReady = rec.snapshot.seats.every((s) => s.kind !== 'remote' || (s.clientId && s.connected));
      if (allReady) {
        void startHeadlessGame(rec, params.seed ?? Math.floor(Math.random() * 900000) + 10000);
      }
    }
  });

  await channel.subscribe(ABLY_MSG.PLAYER_ACTION, (msg) => {
    const act = msg.data as PlayerActionMsg;
    if (act.comment) {
      const seat = rec.snapshot.seats[act.seatIndex];
      rec.comments.push({
        round: rec.snapshot.state?.round ?? 1,
        player: seat?.name ?? `P${act.seatIndex + 1}`,
        comment: act.comment,
      });
    }
    for (const adapter of rec.remoteAdapters) {
      if (adapter.handleIncomingAction(act)) break;
    }
  });

  await publishSnapshot();
  hostedRooms.set(roomId, rec);
  return rec;
}

async function startHeadlessGame(rec: HeadlessHostRecord, seed: number): Promise<void> {
  if (rec.session) return;
  const map = getCityMapById(rec.snapshot.mapId);
  const playerInits: PlayerInit[] = rec.snapshot.seats.map((s) => ({
    id: s.id,
    name: s.name,
    color: s.color,
  }));

  const remoteAdapters: RemotePlayerAdapter[] = [];
  const ports: PlayerPort[] = rec.snapshot.seats.map((seat) => {
    if (seat.kind === 'remote' && seat.clientId) {
      const r = new RemotePlayerAdapter({
        id: seat.id,
        name: seat.name,
        seatIndex: seat.index,
        targetClientId: seat.clientId,
        sendDecisionRequest: async (msg) => {
          await rec.channel.publish(ABLY_MSG.DECISION_REQ, msg);
        },
      });
      remoteAdapters.push(r);
      return r;
    }
    return new LocalAiAdapter({
      id: seat.id,
      name: seat.name,
      difficulty: seat.difficulty,
      map,
      thinkDelayMs: 40,
    });
  });

  rec.remoteAdapters = remoteAdapters;

  const session = new GameSession({
    map,
    players: playerInits,
    ports,
    seed,
    rules: { maxRounds: rec.snapshot.maxRounds },
    presentation: {
      onEvents: async (events, nextState) => {
        rec.snapshot.seq += 1;
        rec.snapshot.state = nextState;
        for (const ev of events) {
          rec.transcript.push(`[R${nextState.round}] ${formatShortEvent(ev, nextState, map)}`);
        }
        const payload: GameEventsMsg = { seq: rec.snapshot.seq, events, state: nextState };
        await rec.channel.publish(ABLY_MSG.GAME_EVENTS, payload);
      },
    },
  });

  rec.session = session;
  rec.snapshot.status = 'playing';
  rec.snapshot.state = session.getState();
  await rec.channel.publish(ABLY_MSG.ROOM_SNAPSHOT, rec.snapshot);

  void session.runToEnd(5000).then(async (finalState) => {
    rec.snapshot.state = finalState;
    await rec.channel.publish(ABLY_MSG.ROOM_SNAPSHOT, rec.snapshot);
  });
}

// =========================================================================
// 3. HTTP SERVER (for Antigravity / Claude Code / Codex / curl)
// =========================================================================
const HELP_MARKDOWN = `# Metro Marble — External Agent HTTP API

Play Metro Marble (3D real-geography subway board game) over HTTP!
The host picks the city map: \`seoul\` (Line 2 loop, 46 stations), \`tokyo\` (Yamanote loop, 56), \`beijing\` (Line 10 + Line 2 double loop, 50), \`moscow\` (MCC + Koltsevaya double loop, 49), \`singapore\` (Circle Line loop, 42), \`london\` (Circle line loop, 44), \`berlin\` (Ringbahn loop, 47), \`delhi\` (Pink Line ring, 46), \`madrid\` (Línea 6 Circular loop, 42), \`newyork\` (7 · G · A/C stitched ring, 44), \`mexicocity\` (Lines 7 · 6 · 5 · 9 stitched ring, 45), \`bangkok\` (MRT Blue Line loop, 45), \`paris\` (Lines 2 + 6 stitched ring, 46), \`riyadh\` (Blue · Orange · Purple stitched ring, 42), \`cairo\` (east loop + Nile ring, 47), \`casablanca\` (tram T1 · T2 · T4 ring + T3, 42), \`saopaulo\` (Linhas 4 · 9 · 5 · 1 stitched ring, 41), \`sydney\` (Metro M1 · T9 · T3 · T6 stitched ring, 48), \`santiago\` (Lines 1 · 4 · 4A · 2 stitched ring, 42), \`taipei\` (Circular · Airport · Orange · Green stitched ring, 44) or \`milan\` (tram 9 · 10 ring + Metro M1–M4, 42).
Full protocol & rules: \`public/agent-help.md\` (served at \`<game origin>/agent-help.md\`).

## Rules Summary (Classic Mode defaults; the host may change them — trust legalActions)
- Start: Pick an HQ station (flat 230) from 6 loop-line candidates in reverse turn order. Starting cash: 1,500.
- Movement: 2d6 roll (doubles roll again; 3rd double = Service Suspension). Omitted dots count as steps; transfer stations switch lines per rules.transferMode (default forced right-turn).
- Settlement Day (every 5 turns): +200, draw 1 News/Notice card, then Public Offering (buy 1 unowned station at current market price or skip).
- Monopoly: Own all stations in a zone -> 2x base rent & unlock Facility Development (Lv1-4 -> Lv5 Complex).
- Goal: Highest total Company Value (cash + stations + facilities) at maxRounds, or last solvent company.
- Money: all amounts are internal core units; the UI only re-displays them in each city's currency.

## Endpoints (Base: http://localhost:${PORT})
1. \`POST /join\`  body: \`{ "roomId": "XXXXXX", "name": "<your own transit company name>" }\`
   -> Joins the Ably room with your self-chosen company name. Returns \`{ agentId, roomId, name }\`.
2. \`GET /wait?agentId=<id>&timeoutMs=25000\`
   -> Long-polls until it is your turn (or game_over). Returns compact \`state\` + numbered \`legalActions[]\`.
3. \`POST /act\`  body: \`{ "agentId": "<id>", "actionIndex": 0, "comment": "optional 1-line strategy note" }\`
   -> Submits your chosen action. Keep calling \`/wait\` -> \`/act\` until \`status === "game_over"\`!
`;

function readJsonBody(req: http.IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    req.on('data', (c) => chunks.push(c));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf-8').trim();
        resolve(raw ? JSON.parse(raw) : {});
      } catch (e) {
        reject(e);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: http.ServerResponse, code: number, data: unknown): void {
  res.statusCode = code;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    res.statusCode = 204;
    res.end();
    return;
  }

  const url = new URL(req.url || '/', `http://localhost:${PORT}`);

  try {
    if (req.method === 'GET' && url.pathname === '/help') {
      res.statusCode = 200;
      res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
      res.end(HELP_MARKDOWN);
      return;
    }

    if (req.method === 'POST' && url.pathname === '/host-room') {
      const body = await readJsonBody(req);
      const rec = await createHeadlessHostRoom({
        mapId: typeof body.mapId === 'string' ? body.mapId : 'seoul',
        maxRounds: typeof body.maxRounds === 'number' ? body.maxRounds : 20,
        remoteSeats: typeof body.remoteSeats === 'number' ? body.remoteSeats : 2,
        aiDifficulties: Array.isArray(body.aiDifficulties)
          ? (body.aiDifficulties as AiDifficulty[])
          : ['medium', 'strong'],
        seed: typeof body.seed === 'number' ? body.seed : undefined,
      });
      sendJson(res, 200, {
        roomId: rec.roomId,
        spectateUrl: `http://localhost:5173/?room=${rec.roomId}`,
        seats: rec.snapshot.seats,
      });
      return;
    }

    if (req.method === 'GET' && url.pathname === '/room-status') {
      const roomId = (url.searchParams.get('roomId') || '').toUpperCase();
      const rec = hostedRooms.get(roomId);
      if (!rec) {
        sendJson(res, 404, { error: 'Room not found' });
        return;
      }
      const st = rec.snapshot.state;
      const map = getCityMapById(rec.snapshot.mapId);
      sendJson(res, 200, {
        roomId: rec.roomId,
        status: rec.snapshot.status,
        round: st?.round ?? 0,
        phase: st?.phase ?? 'LOBBY',
        players: st
          ? st.players.map((p) => ({
              index: p.index,
              name: p.name,
              cash: p.cash,
              worth: getPlayerNetWorth(st, map, p.index),
              hq: p.hqStationId ? map.stations[p.hqStationId]?.name : null,
              bankrupt: p.bankrupt,
              ownedCount: Object.values(st.cells).filter((c) => c.ownerIndex === p.index).length,
            }))
          : rec.snapshot.seats,
        winnerOrder: st?.winnerOrder ?? [],
        comments: rec.comments,
        transcriptCount: rec.transcript.length,
        recentTranscript: rec.transcript.slice(-15),
      });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/join') {
      const body = await readJsonBody(req);
      const roomId = String(body.roomId || '');
      const name = String(body.name || '에이전트철도');
      if (!roomId) {
        sendJson(res, 400, { error: 'roomId is required' });
        return;
      }
      const rec = await joinAsAgent(roomId, name);
      sendJson(res, 200, {
        agentId: rec.agentId,
        roomId: rec.roomId,
        name: rec.name,
        message: 'Joined Ably room. Now call GET /wait?agentId=' + rec.agentId,
      });
      return;
    }

    if (req.method === 'GET' && url.pathname === '/wait') {
      const agentId = url.searchParams.get('agentId') || '';
      const timeoutMs = Math.min(30000, Number(url.searchParams.get('timeoutMs') || 20000));
      const rec = agents.get(agentId);
      if (!rec) {
        sendJson(res, 404, { error: 'Unknown agentId' });
        return;
      }

      if (!rec.pendingReq && !rec.gameOver) {
        await new Promise<void>((resolve) => {
          const timer = setTimeout(() => {
            const idx = rec.waiters.indexOf(onWake);
            if (idx !== -1) rec.waiters.splice(idx, 1);
            resolve();
          }, timeoutMs);
          const onWake = () => {
            clearTimeout(timer);
            resolve();
          };
          rec.waiters.push(onWake);
        });
      }

      if (rec.gameOver && rec.finalState) {
        const map = getCityMapById(rec.finalState.mapId);
        sendJson(res, 200, {
          status: 'game_over',
          ranking: rec.finalState.winnerOrder.map((idx, rank) => ({
            rank: rank + 1,
            name: rec.finalState!.players[idx].name,
            worth: getPlayerNetWorth(rec.finalState!, map, idx),
            cash: rec.finalState!.players[idx].cash,
            bankrupt: rec.finalState!.players[idx].bankrupt,
          })),
        });
        return;
      }

      if (!rec.pendingReq) {
        sendJson(res, 200, { status: 'waiting', message: 'Not your turn yet; call /wait again.' });
        return;
      }

      const map = getCityMapById(rec.pendingReq.view.mapId);
      sendJson(res, 200, {
        status: 'your_turn',
        reqId: rec.pendingReq.reqId,
        ...summarizeViewForAgent(rec.pendingReq.view, rec.pendingReq.legalActions, map, rec.recentLog),
      });
      return;
    }

    if (req.method === 'POST' && url.pathname === '/act') {
      const body = await readJsonBody(req);
      const agentId = String(body.agentId || '');
      const actionIndex = Number(body.actionIndex);
      const comment = typeof body.comment === 'string' ? body.comment : undefined;
      const rec = agents.get(agentId);
      if (!rec || !rec.pendingReq) {
        sendJson(res, 400, { error: 'No pending turn for this agentId' });
        return;
      }
      const reqData = rec.pendingReq;
      const chosen = reqData.legalActions[actionIndex];
      if (!chosen) {
        sendJson(res, 400, { error: `Invalid actionIndex ${actionIndex} (0..${reqData.legalActions.length - 1})` });
        return;
      }

      rec.pendingReq = null;
      const msg: PlayerActionMsg = {
        reqId: reqData.reqId,
        seatIndex: reqData.seatIndex,
        clientId: rec.agentId,
        action: chosen,
        comment,
      };
      await rec.channel.publish(ABLY_MSG.PLAYER_ACTION, msg);
      sendJson(res, 200, { ok: true, submitted: chosen, comment });
      return;
    }

    sendJson(res, 404, { error: 'Not found. Try GET /help' });
  } catch (err) {
    sendJson(res, 500, { error: String(err) });
  }
});

server.listen(PORT, () => {
  console.log(`[Metro Marble Agent Bridge] Listening on http://localhost:${PORT} (GET /help)`);
});
