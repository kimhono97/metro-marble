import React from 'react';
import { CityMapSpec } from '../../core';
import { useI18n } from '../../i18n';

/**
 * Third-party data credits for the current map (e.g. OpenStreetMap-derived river lines,
 * which ODbL requires to be credited where users see the map). Renders nothing for maps
 * built only from project-owned data.
 */
export const MapAttribution: React.FC<{ map: CityMapSpec; className?: string }> = ({ map, className }) => {
  const { t } = useI18n();
  const credits = map.attributions ?? [];
  if (credits.length === 0) return null;
  return (
    <p className={`map-attribution ${className ?? ''}`.trim()}>
      {t('credits.mapData')}:{' '}
      {credits.map((c, i) => (
        <React.Fragment key={c.url}>
          {i > 0 && ' · '}
          <a href={c.url} target="_blank" rel="noopener noreferrer">
            {c.text}
          </a>
          {c.license ? ` (${c.license})` : ''}
        </React.Fragment>
      ))}
    </p>
  );
};
