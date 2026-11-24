import React, { useEffect, useState } from 'react';
import { CityMapSpec } from '../../core';
import { AiDifficulty } from '../../ai/localAi';
import { CITY_MAPS } from '../../maps';
import { RoomSeat, RoomSnapshot } from '../../multiplayer/protocol';

export interface PlayerSlotConfig {
  id: string;
  name: string;
  color: string;
  kind: 'human' | 'ai';
  difficulty: AiDifficulty;
}

export interface GameLaunchConfig {
  map: CityMapSpec;
  maxRounds: number;
  slots: PlayerSlotConfig[];
}

export type LobbyTab = 'single' | 'host' | 'join';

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
  onCreateHostRoom: (params: { hostName: string; mapId: string; maxRounds: number }) => void;
  onUpdateHostSeats: (seats: RoomSeat[], mapId: string, maxRounds: number) => void;
  onStartHostGame: () => void;
  onCloseHostRoom: () => void;
  // Online Guest props
  guestSnapshot: RoomSnapshot | null;
  guestConnStatus: string;
  guestClientId: string | null;
  onJoinRoom: (roomCode: string, playerName: string) => void;
  onLeaveGuestRoom: () => void;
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
}) => {
  const [tab, setTab] = useState<LobbyTab>(initialRoomCode ? 'join' : 'single');
  const [selectedMapId, setSelectedMapId] = useState(initialConfig?.map.id ?? CITY_MAPS[0].id);
  const [maxRounds, setMaxRounds] = useState(initialConfig?.maxRounds ?? 30);
  const [slots, setSlots] = useState<PlayerSlotConfig[]>(
    initialConfig?.slots ? initialConfig.slots.map((s) => ({ ...s })) : createInitialSlots()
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
    setSlots((prev) => prev.map((s, i) => (i === idx ? { ...s, ...patch } : s)));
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
    const prompt = `http://localhost:5174/help 를 읽고, Metro Marble 방 코드 "${hostSnapshot.roomId}"에 너만의 한국어 철도 운영사 이름을 지어 POST /join 으로 참가한 뒤 게임이 끝날 때까지 /wait → /act 로 전략적으로 플레이해줘.`;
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
          <div className="lobby-brand">
            <span className="lobby-logo">M</span>
            <div>
              <h1>METRO MARBLE</h1>
              <p>실제 도시 순환선 기반 3D 지하철 역세권 보드게임</p>
            </div>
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
          </div>
        </header>

        {/* ================= TAB 1: SINGLE PLAY ================= */}
        {tab === 'single' && (
          <form onSubmit={handleSingleSubmit} className="lobby-form-body">
            <section className="lobby-section">
              <h2>1. 도시 맵 선택</h2>
              <div className="map-grid">
                {CITY_MAPS.map((m) => (
                  <button
                    type="button"
                    key={m.id}
                    className={`map-tile ${selectedMapId === m.id ? 'selected' : ''}`}
                    onClick={() => setSelectedMapId(m.id)}
                  >
                    <div className="map-tile-title">{m.name}</div>
                    <div className="map-tile-sub">{m.subtitle}</div>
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
              <div className="section-row">
                <h2>2. 참가 운영사 설정</h2>
                <div className="round-picker">
                  <span className="muted">라운드 길이:</span>
                  {[20, 30, 40].map((r) => (
                    <button
                      type="button"
                      key={r}
                      className={`btn ${maxRounds === r ? 'btn-primary' : ''}`}
                      onClick={() => setMaxRounds(r)}
                    >
                      {r}라운드
                    </button>
                  ))}
                </div>
              </div>

              <div className="roster-list">
                {slots.map((slot, idx) => (
                  <div key={slot.id} className="roster-row" style={{ borderLeftColor: slot.color }}>
                    <div className="roster-badge" style={{ background: slot.color }}>
                      P{idx + 1}
                    </div>
                    <div className="roster-role">
                      {slot.kind === 'human' ? '플레이어 (나)' : `로컬 AI ${idx}`}
                    </div>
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
              <div className="lobby-hints">
                <span>• 마우스 드래그: 회전 · 휠: 자유 확대/축소 · 우클릭: 이동</span>
                <span>• Space: 주사위/차례 끝 · M: 전체 전략 노선도</span>
              </div>
              <button type="submit" className="btn btn-primary btn-xl">
                🚇 싱글 게임 시작하기
              </button>
            </footer>
          </form>
        )}

        {/* ================= TAB 2: ONLINE HOST ROOM ================= */}
        {tab === 'host' && (
          <div className="lobby-form-body">
            {!hostSnapshot ? (
              <section className="lobby-section">
                <h2>온라인 멀티플레이 방 생성 (Ably Realtime)</h2>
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
                    <span className="muted">라운드:</span>
                    {[20, 30, 40].map((r) => (
                      <button
                        type="button"
                        key={r}
                        className={`btn ${maxRounds === r ? 'btn-primary' : ''}`}
                        onClick={() => setMaxRounds(r)}
                      >
                        {r}라운드
                      </button>
                    ))}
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
                      방 코드 (Ably 상태: {hostConnStatus})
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
                      참가 중인 방 (Ably 상태: {guestConnStatus})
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
      </div>
    </div>
  );
};
