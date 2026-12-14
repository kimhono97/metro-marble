import React from 'react';
import { UiIcon, UiIconName } from '../icons';

export interface AuctionVisualData {
  stage: 'start' | 'bid' | 'won' | 'nosale';
  stationName: string;
  bidAmount?: number;
  bidText?: string;
  currencyUnit?: string;
  /**
   * Collapsed AI-only auction (ISS-106): count the amount up from this value to `bidAmount`,
   * formatting each frame with `formatAmount`, so the skipped raises still read as a rise.
   */
  countFrom?: number;
  formatAmount?: (n: number) => string;
}

const COUNT_UP_MS = 700;

const CountUpAmount: React.FC<{ from: number; to: number; format: (n: number) => string }> = ({
  from,
  to,
  format,
}) => {
  const [value, setValue] = React.useState(from);
  React.useEffect(() => {
    const reduce =
      typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce || from >= to) {
      setValue(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_UP_MS);
      const eased = 1 - (1 - t) ** 3;
      setValue(t >= 1 ? to : Math.round(from + (to - from) * eased));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [from, to]);
  return <>{format(value)}</>;
};

export interface TradeVisualData {
  stage: 'proposed' | 'accepted' | 'rejected';
  leftName: string;
  leftColor: string;
  leftSummary: string;
  rightName: string;
  rightColor: string;
  rightSummary: string;
}

export interface CenterFeedbackItem {
  id: number;
  kind: 'dice' | 'card' | 'money' | 'build' | 'auction' | 'trade' | 'alert';
  actorName: string;
  actorColor: string;
  title: string;
  /** Optional SVG icon rendered before the title */
  icon?: UiIconName;
  subtitle?: string;
  dice?: [number, number];
  isDouble?: boolean;
  auctionVisual?: AuctionVisualData;
  tradeVisual?: TradeVisualData;
  amountText?: string;
  positive?: boolean;
}

const PIP_POSITIONS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [
    [28, 28],
    [72, 72],
  ],
  3: [
    [28, 28],
    [50, 50],
    [72, 72],
  ],
  4: [
    [28, 28],
    [72, 28],
    [28, 72],
    [72, 72],
  ],
  5: [
    [28, 28],
    [72, 28],
    [50, 50],
    [28, 72],
    [72, 72],
  ],
  6: [
    [28, 24],
    [72, 24],
    [28, 50],
    [72, 50],
    [28, 76],
    [72, 76],
  ],
};

const DieFace: React.FC<{ value: number }> = ({ value }) => (
  <svg viewBox="0 0 100 100" className="die-svg">
    <rect x="4" y="4" width="92" height="92" rx="18" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="4" />
    {(PIP_POSITIONS[value] ?? []).map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="9.5" fill={value === 1 ? '#dc2626' : '#0f172a'} />
    ))}
  </svg>
);

const AuctionGavelGraphic: React.FC<{ data: AuctionVisualData; accentColor: string }> = ({
  data,
  accentColor,
}) => {
  const isWon = data.stage === 'won';
  const isNoSale = data.stage === 'nosale';
  return (
    <div className={`cf-auction-stage stage-${data.stage}`}>
      <div className="cf-gavel-wrap">
        <svg viewBox="0 0 120 90" className={`gavel-svg stage-${data.stage}`}>
          {/* Impact shockwave rings */}
          {!isNoSale && (
            <>
              <circle
                cx="42"
                cy="68"
                r="14"
                fill="none"
                stroke={isWon ? '#facc15' : accentColor}
                strokeWidth="3"
                className="gavel-ring"
              />
              <circle
                cx="42"
                cy="68"
                r="24"
                fill="none"
                stroke={isWon ? '#fde047' : '#38bdf8'}
                strokeWidth="2"
                className="gavel-ring delayed"
              />
            </>
          )}
          {/* Sound block */}
          <rect x="20" y="68" width="48" height="10" rx="4" fill="#78350f" stroke="#f59e0b" strokeWidth="2" />
          <rect x="26" y="63" width="36" height="6" rx="2" fill="#b45309" />
          {/* Gavel head + handle at exact 90-degree right angle */}
          <g className="gavel-arm">
            <g transform="translate(44, 42)">
              {/* Handle extending horizontally to the right (exact 90° to vertical head) */}
              <line x1="10" y1="0" x2="58" y2="0" stroke="#b45309" strokeWidth="9" strokeLinecap="round" />
              <line x1="10" y1="-1" x2="56" y2="-1" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
              {/* Gavel head (vertical cylinder; bottom cap strikes sound block squarely) */}
              <rect x="-11" y="-18" width="22" height="36" rx="4" fill="#d97706" stroke="#fef08a" strokeWidth="2" />
              <rect x="-13" y="-21" width="26" height="6" rx="2.5" fill="#fde047" />
              <rect x="-13" y="15" width="26" height="6" rx="2.5" fill="#fde047" />
            </g>
          </g>
        </svg>
      </div>
      <div className="cf-auction-meta">
        <span className="cf-station-pill">{data.stationName}</span>
        {((data.bidAmount !== undefined && data.bidAmount > 0) || data.bidText) && (
          <span className="cf-bid-amount" style={{ color: isWon ? '#fde047' : '#38bdf8' }}>
            {data.countFrom !== undefined && data.formatAmount && data.bidAmount !== undefined ? (
              <CountUpAmount from={data.countFrom} to={data.bidAmount} format={data.formatAmount} />
            ) : (
              data.bidText ?? `${(data.bidAmount ?? 0).toLocaleString()}${data.currencyUnit ?? ''}`
            )}
          </span>
        )}
      </div>
    </div>
  );
};

const TradeExchangeGraphic: React.FC<{ data: TradeVisualData }> = ({ data }) => {
  const isAccepted = data.stage === 'accepted';
  const isRejected = data.stage === 'rejected';
  return (
    <div className={`cf-trade-stage stage-${data.stage}`}>
      <div className="cf-trade-side left" style={{ borderColor: data.leftColor }}>
        <div className="cf-trade-name" style={{ color: data.leftColor }}>
          {data.leftName}
        </div>
        <div className="cf-trade-items">{data.leftSummary}</div>
      </div>

      <div className={`cf-trade-center stage-${data.stage}`}>
        {isRejected ? (
          <svg viewBox="0 0 60 60" className="trade-icon-svg">
            <circle cx="30" cy="30" r="24" fill="rgba(239,68,68,0.2)" stroke="#ef4444" strokeWidth="3" />
            <line x1="20" y1="20" x2="40" y2="40" stroke="#f87171" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="40" y1="20" x2="20" y2="40" stroke="#f87171" strokeWidth="4.5" strokeLinecap="round" />
          </svg>
        ) : (
          <svg viewBox="0 0 60 60" className="trade-icon-svg">
            <circle
              cx="30"
              cy="30"
              r="24"
              fill={isAccepted ? 'rgba(34,197,94,0.22)' : 'rgba(56,189,248,0.18)'}
              stroke={isAccepted ? '#4ade80' : '#38bdf8'}
              strokeWidth="3"
            />
            {/* Top arrow right */}
            <path
              d="M17 24 H41 M35 18 L42 24 L35 30"
              fill="none"
              stroke={isAccepted ? '#86efac' : '#7dd3fc'}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Bottom arrow left */}
            <path
              d="M43 36 H19 M25 30 L18 36 L25 42"
              fill="none"
              stroke={isAccepted ? '#fde047' : '#bae6fd'}
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>

      <div className="cf-trade-side right" style={{ borderColor: data.rightColor }}>
        <div className="cf-trade-name" style={{ color: data.rightColor }}>
          {data.rightName}
        </div>
        <div className="cf-trade-items">{data.rightSummary}</div>
      </div>
    </div>
  );
};

export const CenterFeedbackOverlay: React.FC<{ item: CenterFeedbackItem | null }> = ({ item }) => {
  if (!item) return null;

  return (
    <div key={item.id} className="center-feedback-wrap">
      <div className={`center-feedback-card kind-${item.kind}`} style={{ borderColor: item.actorColor }}>
        <div className="cf-actor" style={{ color: item.actorColor }}>
          {item.actorName}
        </div>

        {item.kind === 'dice' && item.dice && (
          <div className="cf-dice-row">
            <DieFace value={item.dice[0]} />
            <DieFace value={item.dice[1]} />
            <div className="cf-dice-sum">
              <span>{item.dice[0] + item.dice[1]}</span>
              {item.isDouble && <em className="double-tag">DOUBLE!</em>}
            </div>
          </div>
        )}

        {item.kind === 'auction' && item.auctionVisual && (
          <AuctionGavelGraphic data={item.auctionVisual} accentColor={item.actorColor} />
        )}

        {item.kind === 'trade' && item.tradeVisual && <TradeExchangeGraphic data={item.tradeVisual} />}

        <div className="cf-title">
          {item.icon && <UiIcon name={item.icon} />}
          {item.title}
        </div>
        {item.subtitle && <div className="cf-sub">{item.subtitle}</div>}
        {item.amountText && (
          <div className={`cf-amount ${item.positive ? 'pos' : 'neg'}`}>{item.amountText}</div>
        )}
      </div>
    </div>
  );
};
