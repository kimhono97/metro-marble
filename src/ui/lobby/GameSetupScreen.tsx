import React, { useEffect, useState } from 'react';
import {
  BuildRule,
  CityMapSpec,
  LoopDirection,
  ReplayRecord,
  RuleOptions,
  TransferMode,
} from '../../core';
import { AiDifficulty } from '../../ai/localAi';
import { AVAILABLE_LOCALES, LocaleCode, useI18n } from '../../i18n';
import { CITY_MAPS, getCityMapById } from '../../maps';
import { RoomSeat, RoomSnapshot } from '../../multiplayer/protocol';
import {
  deleteReplayFromHistory,
  downloadReplayJson,
  formatShareableSummary,
  loadReplayHistory,
  parseReplayJson,
} from '../../storage/replayStorage';

export interface PlayerSlotConfig {
  id: string;
  name: string;
  color: string;
  kind: 'human' | 'ai';
  difficulty: AiDifficulty;
}

export type MarketVolatility = 'fixed' | 'standard' | 'dynamic';

export interface GameLaunchConfig {
  map: CityMapSpec;
  maxRounds: number;
  turnTimeoutSec: number;
  rules: Partial<RuleOptions>;
  slots: PlayerSlotConfig[];
}

export type LobbyTab = 'single' | 'host' | 'join' | 'history';

const AI_NAME_POOL = [
  '사자교통',
  '오즈메트로',
  '도로시철도',
  '한강레일',
  '남산트랜짓',
  '여의도익스프레스',
  '광화문철도',
  '잠실모빌리티',
  '서초메트로',
  '마포전철',
  '동대문운수',
  '청계라인',
];

export function pickRandomAiNames(count: number): string[] {
  const pool = [...AI_NAME_POOL];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

function createInitialSlots(): PlayerSlotConfig[] {
  const aiNames = pickRandomAiNames(3);
  return [
    { id: 'human', name: '서울메트로', color: '#ef4444', kind: 'human', difficulty: 'medium' },
    { id: 'ai-1', name: aiNames[0], color: '#f59e0b', kind: 'ai', difficulty: 'weak' },
    { id: 'ai-2', name: aiNames[1], color: '#22c55e', kind: 'ai', difficulty: 'medium' },
    { id: 'ai-3', name: aiNames[2], color: '#a855f7', kind: 'ai', difficulty: 'strong' },
  ];
}

const DIFF_OPTIONS: { value: AiDifficulty; label: string; desc: string }[] = [
  { value: 'beginner', label: '입문', desc: '공모·개발 미사용' },
  { value: 'weak', label: '약', desc: '기본 개발·입찰' },
  { value: 'medium', label: '중', desc: '공모·균형 투자' },
  { value: 'strong', label: '강', desc: '적극 담보·독점 개발' },
];

interface GameSetupScreenProps {
  initialConfig?: GameLaunchConfig | null;
  initialRoomCode?: string;
  onStartSingle: (config: GameLaunchConfig) => void;
  // Online Host props
  hostSnapshot: RoomSnapshot | null;
  hostConnStatus: string;
  onCreateHostRoom: (params: {
    hostName: string;
    mapId: string;
    maxRounds: number;
    turnTimeoutSec: number;
    rules: Partial<RuleOptions>;
  }) => void;
  onUpdateHostSeats: (seats: RoomSeat[], mapId: string, maxRounds: number) => void;
  onStartHostGame: () => void;
  onCloseHostRoom: () => void;
  // Online Guest props
  guestSnapshot: RoomSnapshot | null;
  guestConnStatus: string;
  guestClientId: string | null;
  onJoinRoom: (roomCode: string, playerName: string) => void;
  onLeaveGuestRoom: () => void;
  // Replay playback
  onPlayReplay: (replay: ReplayRecord) => void;
}

export const GameSetupScreen: React.FC<GameSetupScreenProps> = ({
  initialConfig,
  initialRoomCode,
  onStartSingle,
  hostSnapshot,
  hostConnStatus,
  onCreateHostRoom,
  onUpdateHostSeats,
  onStartHostGame,
  onCloseHostRoom,
  guestSnapshot,
  guestConnStatus,
  guestClientId,
  onJoinRoom,
  onLeaveGuestRoom,
  onPlayReplay,
}) => {
  const { t, locale, setLocale, mapName, mapSubtitle } = useI18n();
  const [tab, setTab] = useState<LobbyTab>(initialRoomCode ? 'join' : 'single');
  const [selectedMapId, setSelectedMapId] = useState(initialConfig?.map.id ?? CITY_MAPS[0].id);
  const [maxRounds, setMaxRounds] = useState(initialConfig?.maxRounds ?? 30);
  const [singleTimeoutSec, setSingleTimeoutSec] = useState(initialConfig?.turnTimeoutSec ?? 0);
  const [loopDirection, setLoopDirection] = useState<LoopDirection>(
    initialConfig?.rules?.loopDirection ?? 'cw'
  );
  const [transferMode, setTransferMode] = useState<TransferMode>(
    initialConfig?.rules?.transferMode ?? 'forced'
  );
  const [marketVolatility, setMarketVolatility] = useState<MarketVolatility>(() => {
    const beta = initialConfig?.rules?.marketBeta;
    if (beta === 0) return 'fixed';
    if (beta && beta >= 0.18) return 'dynamic';
    return 'standard';
  });
  const [startingCash, setStartingCash] = useState<number>(
    initialConfig?.rules?.startingCash ?? 1500
  );
  const [buildRule, setBuildRule] = useState<BuildRule>(
    initialConfig?.rules?.buildRule ?? 'monopoly'
  );
  const [settlementInterval, setSettlementInterval] = useState<number>(
    initialConfig?.rules?.settlementInterval ?? 5
  );
  const [enableTakeover, setEnableTakeover] = useState<boolean>(
    initialConfig?.rules?.enableTakeover ?? false
  );
  const [hostTimeoutSec, setHostTimeoutSec] = useState(45);
  const [history, setHistory] = useState<ReplayRecord[]>(() => loadReplayHistory());
  const [importError, setImportError] = useState<string>('');
  const [copiedReplayId, setCopiedReplayId] = useState<string | null>(null);
  const [slots, setSlots] = useState<PlayerSlotConfig[]>(
    initialConfig?.slots ? initialConfig.slots.map((s) => ({ ...s })) : createInitialSlots()
  );
  const [savedHumanName, setSavedHumanName] = useState<string>(
    initialConfig?.slots[0]?.kind === 'human' ? initialConfig.slots[0].name : '서울메트로'
  );

  // Guest join form state
  const [joinCode, setJoinCode] = useState(initialRoomCode ?? '');
  const [guestName, setGuestName] = useState('한강철도');
  const [copied, setCopied] = useState(false);
  const [copiedAgent, setCopiedAgent] = useState(false);

  useEffect(() => {
    if (initialRoomCode) {
      setTab('join');
      setJoinCode(initialRoomCode);
    }
  }, [initialRoomCode]);

  const selectedMap = CITY_MAPS.find((m) => m.id === selectedMapId) ?? CITY_MAPS[0];

  const updateSlot = (idx: number, patch: Partial<PlayerSlotConfig>) => {
    if (idx === 0 && patch.name !== undefined && slots[0].kind === 'human') {
      setSavedHumanName(patch.name);
    }
    setSlots((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
  };

  const setPrimarySlotKind = (kind: 'human' | 'ai') => {
    setSlots((prev) => {
      if (prev[0].kind === kind) return prev;
      if (kind === 'ai') {
        const usedNames = new Set(prev.slice(1).map((s) => s.name));
        const candidate =
          AI_NAME_POOL.find((n) => !usedNames.has(n)) ?? pickRandomAiNames(1)[0] ?? '서울철도';
        return prev.map((s, i) =>
          i === 0 ? { ...s, kind: 'ai', name: candidate } : s
        );
      }
      return prev.map((s, i) =>
        i === 0 ? { ...s, kind: 'human', name: savedHumanName || '서울메트로' } : s
      );
    });
  };

  const isSpectateMode = slots.every((s) => s.kind === 'ai');

  const buildRuleOptions = (): Partial<RuleOptions> => {
    const market =
      marketVolatility === 'fixed'
        ? { marketBeta: 0, marketMinFactor: 1, marketMaxFactor: 1 }
        : marketVolatility === 'dynamic'
        ? { marketBeta: 0.2, marketMinFactor: 0.6, marketMaxFactor: 1.4 }
        : { marketBeta: 0.1, marketMinFactor: 0.8, marketMaxFactor: 1.2 };
    const isCustom =
      loopDirection !== 'cw' ||
      transferMode !== 'forced' ||
      marketVolatility !== 'standard' ||
      startingCash !== 1500 ||
      buildRule !== 'monopoly' ||
      settlementInterval !== 5 ||
      enableTakeover;
    return {
      preset: isCustom ? 'custom' : 'classic',
      loopDirection,
      transferMode,
      buildRule,
      enableTakeover,
      startingCash,
      settlementInterval,
      maxRounds,
      ...market,
    };
  };

  const handleSingleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = slots.map((s, i) => ({
      ...s,
      name: s.name.trim() || (i === 0 ? '플레이어 1' : `AI 운영사 ${i}`),
    }));
    onStartSingle({
      map: selectedMap,
      maxRounds,
      turnTimeoutSec: singleTimeoutSec,
      rules: buildRuleOptions(),
      slots: cleaned,
    });
  };

  const handleCopyInvite = () => {
    if (!hostSnapshot) return;
    const url = `${window.location.origin}/?room=${hostSnapshot.roomId}`;
    void navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleCopyAgentPrompt = () => {
    if (!hostSnapshot) return;
    const origin = window.location.origin;
    const prompt = `${origin}/agent-help.md 를 읽고, Metro Marble 방 코드 "${hostSnapshot.roomId}" (서버: ${origin})에 너만의 한국어 철도 운영사 이름을 지어 참가한 뒤 게임이 끝날 때까지 전략적으로 플레이해줘.`;
    void navigator.clipboard?.writeText(prompt);
    setCopiedAgent(true);
    setTimeout(() => setCopiedAgent(false), 1800);
  };

  const allRemoteSeatsReady =
    hostSnapshot !== null &&
    hostSnapshot.seats.every((s) => s.kind !== 'remote' || (s.clientId !== null && s.connected));

  return (
    <div className="lobby-root">
      <div className="lobby-card">
        <header className="lobby-header">
          <div className="lobby-top-row">
            <div className="lobby-brand">
              <span className="lobby-logo">M</span>
              <div>
                <h1>METRO MARBLE</h1>
                <p>{t('lobby.subtitle')}</p>
              </div>
            </div>
            <label className="lang-picker" aria-label="Language">
              <span className="lang-picker-icon" aria-hidden="true">🌐</span>
              <select
                className="lang-select"
                value={locale}
                onChange={(e) => setLocale(e.target.value as LocaleCode)}
              >
                {AVAILABLE_LOCALES.map((opt) => (
                  <option key={opt.code} value={opt.code}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div className="lobby-tabs">
            <button
              type="button"
              className={`btn ${tab === 'single' ? 'btn-primary' : ''}`}
              onClick={() => setTab('single')}
            >
              싱글 플레이
            </button>
            <button
              type="button"
              className={`btn ${tab === 'host' ? 'btn-primary' : ''}`}
              onClick={() => setTab('host')}
            >
              🌐 온라인 방 만들기
            </button>
            <button
              type="button"
              className={`btn ${tab === 'join' ? 'btn-primary' : ''}`}
              onClick={() => setTab('join')}
            >
              🔗 방 코드로 참가
            </button>
            <button
              type="button"
              className={`btn ${tab === 'history' ? 'btn-primary' : ''}`}
              onClick={() => {
                setHistory(loadReplayHistory());
                setTab('history');
              }}
            >
              📜 전적 / 리플레이 ({history.length})
            </button>
          </div>
        </header>

        {/* ================= TAB 1: SINGLE PLAY ================= */}
        {tab === 'single' && (
          <form onSubmit={handleSingleSubmit} className="lobby-form-body">
            <section className="lobby-section">
              <h2>{t('lobby.section.map')}</h2>
              <div className="map-grid">
                {CITY_MAPS.map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    className={`map-tile ${selectedMapId === m.id ? 'selected' : ''}`}
                    onClick={() => setSelectedMapId(m.id)}
                  >
                    <div className="map-tile-title">{mapName(m)}</div>
                    <div className="map-tile-sub">{mapSubtitle(m)}</div>
                  </button>
                ))}
                <div className="map-tile disabled">
                  <div className="map-tile-title">도쿄 야마노테 (예정)</div>
                  <div className="map-tile-sub">야마노테선 순환 + 도쿄메트로</div>
                </div>
                <div className="map-tile disabled">
                  <div className="map-tile-title">모스크바 콜체바야 (예정)</div>
                  <div className="map-tile-sub">5호선 순환 + 방사형 노선망</div>
                </div>
              </div>
            </section>

            <section className="lobby-section">
              <h2>{t('lobby.section.settings')}</h2>
              <div className="settings-grid">
                <div className="setting-item">
                  <span className="setting-label">{t('lobby.setting.rounds')}</span>
                  <div className="picker-group">
                    {[20, 30, 40].map((r) => (
                      <button
                        type="button"
                        key={r}
                        className={`btn ${maxRounds === r ? 'btn-primary' : ''}`}
                        onClick={() => setMaxRounds(r)}
                      >
                        {t('common.roundsShort', { rounds: r })}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="setting-item">
                  <span className="setting-label">{t('lobby.setting.turnTimeout')}</span>
                  <div className="picker-group">
                    {[0, 30, 60].map((sec) => (
                      <button
                        type="button"
                        key={sec}
                        className={`btn ${singleTimeoutSec === sec ? 'btn-primary' : ''}`}
                        onClick={() => setSingleTimeoutSec(sec)}
                      >
                        {sec === 0 ? t('common.unlimited') : t('common.seconds', { sec })}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="setting-item">
                  <span className="setting-label">{t('lobby.setting.loopDirection')}</span>
                  <div className="picker-group">
                    {(['cw', 'ccw'] as LoopDirection[]).map((dir) => (
                      <button
                        type="button"
                        key={dir}
                        className={`btn ${loopDirection === dir ? 'btn-primary' : ''}`}
                        onClick={() => setLoopDirection(dir)}
                      >
                        {t(`lobby.setting.loopDirection.${dir}`)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="setting-item">
                  <span className="setting-label">{t('lobby.setting.transferMode')}</span>
                  <div className="picker-group">
                    {(['forced', 'choice', 'random'] as TransferMode[]).map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        className={`btn ${transferMode === mode ? 'btn-primary' : ''}`}
                        onClick={() => setTransferMode(mode)}
                      >
                        {t(`lobby.setting.transferMode.${mode}`)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="setting-item">
                  <span className="setting-label">{t('lobby.setting.marketVolatility')}</span>
                  <div className="picker-group">
                    {(['fixed', 'standard', 'dynamic'] as MarketVolatility[]).map((vol) => (
                      <button
                        type="button"
                        key={vol}
                        className={`btn ${marketVolatility === vol ? 'btn-primary' : ''}`}
                        onClick={() => setMarketVolatility(vol)}
                      >
                        {t(`lobby.setting.marketVolatility.${vol}`)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="setting-item">
                  <span className="setting-label">{t('lobby.setting.startingCash')}</span>
                  <div className="picker-group">
                    {[1000, 1500, 2200].map((cash) => (
                      <button
                        type="button"
                        key={cash}
                        className={`btn ${startingCash === cash ? 'btn-primary' : ''}`}
                        onClick={() => setStartingCash(cash)}
                      >
                        {cash.toLocaleString()}
                        {selectedMap.currencyUnit}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="setting-item">
                  <span className="setting-label">{t('lobby.setting.buildRule')}</span>
                  <div className="picker-group">
                    {(['monopoly', 'free'] as BuildRule[]).map((br) => (
                      <button
                        type="button"
                        key={br}
                        className={`btn ${buildRule === br ? 'btn-primary' : ''}`}
                        onClick={() => setBuildRule(br)}
                      >
                        {t(`lobby.setting.buildRule.${br}`)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="setting-item">
                  <span className="setting-label">{t('lobby.setting.settlementInterval')}</span>
                  <div className="picker-group">
                    {[5, 3].map((iv) => (
                      <button
                        type="button"
                        key={iv}
                        className={`btn ${settlementInterval === iv ? 'btn-primary' : ''}`}
                        onClick={() => setSettlementInterval(iv)}
                      >
                        {t(iv === 5 ? 'lobby.setting.settlementInterval.5' : 'lobby.setting.settlementInterval.3')}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="setting-item">
                  <span className="setting-label">{t('lobby.setting.takeover')}</span>
                  <div className="picker-group">
                    {[false, true].map((flag) => (
                      <button
                        type="button"
                        key={String(flag)}
                        className={`btn ${enableTakeover === flag ? 'btn-primary' : ''}`}
                        onClick={() => setEnableTakeover(flag)}
                      >
                        {t(flag ? 'lobby.setting.on' : 'lobby.setting.off')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="lobby-section">
              <div className="section-row">
                <h2>{t('lobby.section.players')}</h2>
                {isSpectateMode && (
                  <span className="spectate-pill">{t('lobby.spectateBadge')}</span>
                )}
              </div>

              <div className="roster-list">
                {slots.map((slot, idx) => (
                  <div key={slot.id} className="roster-row" style={{ borderLeftColor: slot.color }}>
                    <div className="roster-badge" style={{ background: slot.color }}>
                      P{idx + 1}
                    </div>
                    {idx === 0 ? (
                      <div className="role-switch" role="group" aria-label="P1 참가 유형">
                        <button
                          type="button"
                          className={`role-switch-btn ${slot.kind === 'human' ? 'active' : ''}`}
                          onClick={() => setPrimarySlotKind('human')}
                        >
                          나
                        </button>
                        <button
                          type="button"
                          className={`role-switch-btn ${slot.kind === 'ai' ? 'active' : ''}`}
                          onClick={() => setPrimarySlotKind('ai')}
                          title="4인 모두 AI로 두고 관전합니다"
                        >
                          로컬 AI
                        </button>
                      </div>
                    ) : (
                      <div className="roster-role">로컬 AI {idx}</div>
                    )}
                    {slot.kind === 'human' ? (
                      <input
                        type="text"
                        className="roster-input"
                        value={slot.name}
                        maxLength={14}
                        onChange={(e) => updateSlot(idx, { name: e.target.value })}
                        placeholder="운영사 이름"
                        aria-label={`P${idx + 1} 이름`}
                      />
                    ) : (
                      <div className="roster-ai-name" title="로컬 AI 이름은 랜덤 배정됩니다">
                        {slot.name}
                      </div>
                    )}
                    {slot.kind === 'human' ? (
                      <div className="roster-human-tag">직접 조종</div>
                    ) : (
                      <div className="diff-group">
                        {DIFF_OPTIONS.map((opt) => (
                          <button
                            type="button"
                            key={opt.value}
                            title={opt.desc}
                            className={`diff-btn ${slot.difficulty === opt.value ? 'active' : ''}`}
                            onClick={() => updateSlot(idx, { difficulty: opt.value })}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <footer className="lobby-footer">
              <div className="lobby-hints desktop-only-hints">
                <span>• 마우스 드래그: 회전 · 휠: 자유 확대/축소 · 우클릭: 이동</span>
                <span>• Space: 주사위/차례 끝 · M: 전체 전략 노선도</span>
              </div>
              <div className="lobby-hints touch-only-hints">
                <span>• 한 손 드래그: 회전 · 두 손 핀치: 확대/축소 · 역 터치: 상세</span>
              </div>
              <button type="submit" className="btn btn-primary btn-xl">
                {isSpectateMode ? '👁️ AI 관전 시작하기' : '🚇 싱글 게임 시작하기'}
              </button>
            </footer>
          </form>
        )}

        {/* ================= TAB 2: ONLINE HOST ROOM ================= */}
        {tab === 'host' && (
          <div className="lobby-form-body">
            {!hostSnapshot ? (
              <section className="lobby-section">
                <h2>온라인 멀티플레이 방 만들기</h2>
                <p className="muted" style={{ fontSize: 14, marginTop: 0 }}>
                  방을 만들면 6자리 방 코드와 초대 링크가 생성됩니다. 친구 브라우저나 외부 에이전트가 참가할 수 있습니다.
                </p>
                <div className="online-setup-row">
                  <label className="online-field">
                    <span>내 운영사 이름 (방장)</span>
                    <input
                      type="text"
                      className="roster-input"
                      value={slots[0].name}
                      maxLength={14}
                      onChange={(e) => updateSlot(0, { name: e.target.value })}
                    />
                  </label>
                  <div className="round-picker">
                    <div className="picker-group">
                      <span className="muted">라운드:</span>
                      {[20, 30, 40].map((r) => (
                        <button
                          type="button"
                          key={r}
                          className={`btn ${maxRounds === r ? 'btn-primary' : ''}`}
                          onClick={() => setMaxRounds(r)}
                        >
                          {r}R
                        </button>
                      ))}
                    </div>
                    <div className="picker-group">
                      <span className="muted">턴 제한:</span>
                      {[0, 30, 45, 60].map((sec) => (
                        <button
                          type="button"
                          key={sec}
                          className={`btn ${hostTimeoutSec === sec ? 'btn-primary' : ''}`}
                          onClick={() => setHostTimeoutSec(sec)}
                        >
                          {sec === 0 ? '무제한' : `${sec}초`}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: 18 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-xl"
                    onClick={() =>
                      onCreateHostRoom({
                        hostName: slots[0].name.trim() || '서울메트로',
                        mapId: selectedMapId,
                        maxRounds,
                        turnTimeoutSec: hostTimeoutSec,
                        rules: buildRuleOptions(),
                      })
                    }
                  >
                    🌐 온라인 방 열기
                  </button>
                </div>
              </section>
            ) : (
              <>
                <div className="room-code-banner">
                  <div>
                    <div className="muted" style={{ fontSize: 12 }}>
                      방 코드 (연결 상태: {hostConnStatus})
                    </div>
                    <div className="room-code-text">{hostSnapshot.roomId}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-primary" onClick={handleCopyInvite}>
                      {copied ? '✅ 초대 링크 복사됨!' : '🔗 초대 링크 복사'}
                    </button>
                    <button type="button" className="btn btn-success" onClick={handleCopyAgentPrompt}>
                      {copiedAgent ? '✅ 에이전트 프롬프트 복사됨!' : '🤖 에이전트 초대 프롬프트'}
                    </button>
                    <button type="button" className="btn btn-danger" onClick={onCloseHostRoom}>
                      방 닫기
                    </button>
                  </div>
                </div>

                <section className="lobby-section">
                  <h2>좌석 구성 (온라인 초대 / 로컬 AI 혼합 가능)</h2>
                  <div className="roster-list">
                    {hostSnapshot.seats.map((seat, idx) => (
                      <div key={seat.id} className="roster-row" style={{ borderLeftColor: seat.color }}>
                        <div className="roster-badge" style={{ background: seat.color }}>
                          P{idx + 1}
                        </div>
                        <div className="roster-role">
                          {seat.kind === 'host'
                            ? '방장 (나)'
                            : seat.kind === 'remote'
                            ? seat.connected
                              ? '🟢 온라인 참가'
                              : '⏳ 접속 대기'
                            : '로컬 AI'}
                        </div>
                        <div className="roster-ai-name">
                          {seat.kind === 'remote' && !seat.connected
                            ? '초대 코드로 참가 대기 중...'
                            : seat.name}
                        </div>
                        {seat.kind === 'host' ? (
                          <div className="roster-human-tag">방장</div>
                        ) : (
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                            <button
                              type="button"
                              className={`diff-btn ${seat.kind === 'remote' ? 'active' : ''}`}
                              onClick={() => {
                                const next = hostSnapshot.seats.map((s, i) =>
                                  i === idx
                                    ? {
                                        ...s,
                                        kind: 'remote' as const,
                                        clientId: null,
                                        connected: false,
                                      }
                                    : s
                                );
                                onUpdateHostSeats(next, hostSnapshot.mapId, hostSnapshot.maxRounds);
                              }}
                            >
                              온라인
                            </button>
                            <button
                              type="button"
                              className={`diff-btn ${seat.kind === 'local_ai' ? 'active' : ''}`}
                              onClick={() => {
                                const randName = pickRandomAiNames(1)[0];
                                const next = hostSnapshot.seats.map((s, i) =>
                                  i === idx
                                    ? {
                                        ...s,
                                        kind: 'local_ai' as const,
                                        name: randName,
                                        clientId: null,
                                        connected: true,
                                      }
                                    : s
                                );
                                onUpdateHostSeats(next, hostSnapshot.mapId, hostSnapshot.maxRounds);
                              }}
                            >
                              로컬 AI
                            </button>
                            {seat.kind === 'local_ai' && (
                              <select
                                className="select-btn"
                                value={seat.difficulty}
                                onChange={(e) => {
                                  const next = hostSnapshot.seats.map((s, i) =>
                                    i === idx ? { ...s, difficulty: e.target.value as AiDifficulty } : s
                                  );
                                  onUpdateHostSeats(next, hostSnapshot.mapId, hostSnapshot.maxRounds);
                                }}
                              >
                                {DIFF_OPTIONS.map((o) => (
                                  <option key={o.value} value={o.value}>
                                    {o.label}
                                  </option>
                                ))}
                              </select>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>

                <footer className="lobby-footer">
                  <div className="lobby-hints">
                    <span>
                      {allRemoteSeatsReady
                        ? '✅ 모든 좌석이 준비되었습니다! 게임을 시작할 수 있습니다.'
                        : '⏳ 빈 온라인 좌석에 상대가 들어오거나, 로컬 AI로 바꾸면 시작할 수 있습니다.'}
                    </span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-success btn-xl"
                    disabled={!allRemoteSeatsReady}
                    onClick={onStartHostGame}
                  >
                    🚇 온라인 게임 시작
                  </button>
                </footer>
              </>
            )}
          </div>
        )}

        {/* ================= TAB 3: JOIN ROOM (GUEST) ================= */}
        {tab === 'join' && (
          <div className="lobby-form-body">
            {!guestSnapshot ? (
              <section className="lobby-section">
                <h2>방 코드로 참가</h2>
                <p className="muted" style={{ fontSize: 14, marginTop: 0 }}>
                  방장에게 받은 6자리 방 코드를 입력하고 내 운영사 이름을 정해 입장하세요.
                </p>
                <div className="online-setup-row">
                  <label className="online-field">
                    <span>방 코드 (6자리)</span>
                    <input
                      type="text"
                      className="roster-input"
                      value={joinCode}
                      maxLength={8}
                      onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
                      placeholder="예: A7K2P9"
                    />
                  </label>
                  <label className="online-field">
                    <span>내 운영사 이름</span>
                    <input
                      type="text"
                      className="roster-input"
                      value={guestName}
                      maxLength={14}
                      onChange={(e) => setGuestName(e.target.value)}
                      placeholder="운영사 이름"
                    />
                  </label>
                </div>
                <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 12 }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-xl"
                    disabled={joinCode.trim().length < 4}
                    onClick={() => onJoinRoom(joinCode.trim().toUpperCase(), guestName.trim() || '원격철도')}
                  >
                    🔗 방 참가하기
                  </button>
                  {guestConnStatus && <span className="muted">연결 상태: {guestConnStatus}</span>}
                </div>
              </section>
            ) : (
              <>
                <div className="room-code-banner">
                  <div>
                    <div className="muted" style={{ fontSize: 12 }}>
                      참가 중인 방 (연결 상태: {guestConnStatus})
                    </div>
                    <div className="room-code-text">{guestSnapshot.roomId}</div>
                  </div>
                  <button type="button" className="btn btn-danger" onClick={onLeaveGuestRoom}>
                    방 나가기
                  </button>
                </div>

                <section className="lobby-section">
                  <h2>대기실 현황 — 방장이 게임을 시작하면 자동으로 입장합니다</h2>
                  <div className="roster-list">
                    {guestSnapshot.seats.map((seat, idx) => {
                      const isMe = seat.clientId === guestClientId;
                      return (
                        <div key={seat.id} className="roster-row" style={{ borderLeftColor: seat.color }}>
                          <div className="roster-badge" style={{ background: seat.color }}>
                            P{idx + 1}
                          </div>
                          <div className="roster-role">
                            {isMe
                              ? '⭐ 나'
                              : seat.kind === 'host'
                              ? '방장'
                              : seat.kind === 'remote'
                              ? seat.connected
                                ? '🟢 온라인'
                                : '⏳ 대기 중'
                              : '로컬 AI'}
                          </div>
                          <div className="roster-ai-name">
                            {seat.kind === 'remote' && !seat.connected ? '참가 대기 중...' : seat.name}
                          </div>
                          <div className="roster-human-tag">
                            {seat.kind === 'local_ai' ? `AI(${seat.difficulty})` : seat.connected ? '준비 완료' : '대기'}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              </>
            )}
          </div>
        )}

        {/* ================= TAB 4: HISTORY & REPLAYS ================= */}
        {tab === 'history' && (
          <div className="lobby-form-body">
            <section className="lobby-section">
              <div className="section-row">
                <h2>저장된 전적 &amp; 리플레이 (Local Storage)</h2>
                <label className="btn btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  📂 리플레이 파일 열기 (.mmreplay.json)
                  <input
                    type="file"
                    accept=".json,.mmreplay.json"
                    style={{ display: 'none' }}
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const text = await file.text();
                        const rec = parseReplayJson(text);
                        setImportError('');
                        onPlayReplay(rec);
                      } catch (err) {
                        setImportError(err instanceof Error ? err.message : String(err));
                      }
                    }}
                  />
                </label>
              </div>
              {importError && <div style={{ color: '#f87171', fontSize: 13, marginBottom: 10 }}>{importError}</div>}
              {history.length === 0 ? (
                <p className="muted" style={{ fontSize: 14 }}>
                  아직 완료된 경기가 없습니다. 경기를 끝까지 플레이하면 자동으로 여기에 저장되며, 체스 기보처럼 3D로 리플레이할 수 있습니다.
                </p>
              ) : (
                <div className="history-list">
                  {history.map((rec) => {
                    const m = getCityMapById(rec.mapId);
                    const winner = rec.ranking[0];
                    return (
                      <div key={rec.id} className="history-row">
                        <div>
                          <div style={{ fontWeight: 800, fontSize: 15 }}>
                            🥇 {winner?.name ?? '-'} ({winner?.worth.toLocaleString()}
                            {m.currencyUnit})
                            <span className="muted" style={{ fontWeight: 500, fontSize: 12, marginLeft: 8 }}>
                              {m.name} · {rec.rules.maxRounds}R · {rec.actions.length}수 ·{' '}
                              {new Date(rec.playedAt).toLocaleString('ko-KR')}
                            </span>
                          </div>
                          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
                            {rec.ranking.map((r) => `${r.rank}위 ${r.name}(${r.worth}${m.currencyUnit})`).join(' · ')}
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                          <button type="button" className="btn btn-primary" onClick={() => onPlayReplay(rec)}>
                            🎬 재생
                          </button>
                          <button
                            type="button"
                            className="btn"
                            onClick={() => {
                              void navigator.clipboard?.writeText(
                                formatShareableSummary(rec, m.name, m.currencyUnit)
                              );
                              setCopiedReplayId(rec.id);
                              setTimeout(() => setCopiedReplayId(null), 1500);
                            }}
                          >
                            {copiedReplayId === rec.id ? '✅ 복사됨' : '📋 공유'}
                          </button>
                          <button type="button" className="btn" onClick={() => downloadReplayJson(rec)}>
                            💾 저장
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => setHistory(deleteReplayFromHistory(rec.id))}
                          >
                            삭제
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
