import React from 'react';

export interface CenterFeedbackItem {
  id: number;
  kind: 'dice' | 'card' | 'money' | 'build' | 'auction' | 'alert';
  actorName: string;
  actorColor: string;
  title: string;
  subtitle?: string;
  dice?: [number, number];
  isDouble?: boolean;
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

        <div className="cf-title">{item.title}</div>
        {item.subtitle && <div className="cf-sub">{item.subtitle}</div>}
        {item.amountText && (
          <div className={`cf-amount ${item.positive ? 'pos' : 'neg'}`}>{item.amountText}</div>
        )}
      </div>
    </div>
  );
};
