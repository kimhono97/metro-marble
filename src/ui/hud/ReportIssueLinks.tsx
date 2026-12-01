import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MessageKey, useI18n } from '../../i18n';
import { UiIcon, UiIconName } from '../icons';
import { detectDeviceGraphicsProfile } from '../scene/graphicsPrefs';
import { buildIssueReportUrl, IssueDeviceInfo, IssueReportKind } from '../issueReport';
import { usePopoverPosition } from './usePopoverPosition';

const KINDS: readonly { kind: IssueReportKind; icon: UiIconName; label: MessageKey }[] = [
  { kind: 'bug', icon: 'bug', label: 'report.bug' },
  { kind: 'translation', icon: 'language', label: 'report.translation' },
  { kind: 'question', icon: 'question', label: 'report.question' },
];

function collectDeviceInfo(): IssueDeviceInfo {
  const profile = detectDeviceGraphicsProfile();
  let installed = false;
  try {
    installed = window.matchMedia?.('(display-mode: standalone)').matches ?? false;
  } catch {
    installed = false;
  }
  return {
    viewport: `${window.innerWidth}x${window.innerHeight}`,
    pixelRatio: window.devicePixelRatio || 1,
    installed,
    webgl: !profile.webglSupported ? 'unavailable' : profile.softwareRenderer ? 'software' : 'ok',
    userAgent: navigator.userAgent,
  };
}

interface ReportIssueLinksProps {
  /** City map id being played or selected */
  mapId?: string;
  /** Where the links are shown, for the maintainers (English, not shown to players) */
  source: string;
  className?: string;
}

/**
 * Bug / translation / question links into the GitHub issue forms, opened in a new tab with the
 * version, city, language and device filled in (P-016). The URL is built when the link is pressed
 * so the screen size is the current one.
 */
export const ReportIssueLinks: React.FC<ReportIssueLinksProps> = ({ mapId, source, className }) => {
  const { t, locale } = useI18n();
  return (
    <div className={`report-issue ${className ?? ''}`.trim()}>
      <div className="report-issue-links">
        {KINDS.map(({ kind, icon, label }) => (
          <a
            key={kind}
            className="btn report-issue-link"
            href={buildIssueReportUrl(kind, { appVersion: __APP_VERSION__, mapId, locale, source })}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              e.currentTarget.href = buildIssueReportUrl(kind, {
                appVersion: __APP_VERSION__,
                mapId,
                locale,
                source,
                device: collectDeviceInfo(),
              });
            }}
          >
            <UiIcon name={icon} />
            {t(label)}
          </a>
        ))}
      </div>
      <p className="report-issue-hint muted">{t('report.hint')}</p>
    </div>
  );
};

/** Icon button for the lobby header that opens the report links in a popover. */
export const ReportIssueButton: React.FC<{ mapId?: string }> = ({ mapId }) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const coords = usePopoverPosition(open, wrapRef, popoverRef);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: PointerEvent) => {
      const target = e.target as Node;
      if (wrapRef.current?.contains(target) || popoverRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('pointerdown', onOutside);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onOutside);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="audio-ctrl-wrap">
      <button
        type="button"
        className={`btn audio-toggle-btn ${open ? 'btn-primary' : ''}`}
        aria-label={t('report.label')}
        aria-expanded={open}
        title={t('report.label')}
        onClick={() => setOpen((v) => !v)}
      >
        <UiIcon name="report" pos="solo" />
      </button>

      {open &&
        createPortal(
          <div
            ref={popoverRef}
            className="audio-popover report-popover popover-portal"
            style={coords ? { top: coords.top, left: coords.left } : { top: 0, left: 0, visibility: 'hidden' }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="audio-popover-title">{t('report.label')}</div>
            <ReportIssueLinks mapId={mapId} source="lobby" />
          </div>,
          document.body
        )}
    </div>
  );
};
