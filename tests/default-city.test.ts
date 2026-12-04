import { describe, expect, it } from 'vitest';
import { CITY_MAPS } from '../src/maps';
import { pickDefaultCityId } from '../src/ui/lobby/defaultCity';

const ALL_IDS = CITY_MAPS.map((m) => m.id);

describe('pickDefaultCityId (permission-free lobby default city)', () => {
  it('picks the nearest supported city from IANA timezone without GPS', () => {
    expect(pickDefaultCityId({ locale: 'en', timeZone: 'Asia/Seoul', availableIds: ALL_IDS })).toBe('seoul');
    expect(pickDefaultCityId({ locale: 'en', timeZone: 'Asia/Tokyo', availableIds: ALL_IDS })).toBe('tokyo');
    expect(pickDefaultCityId({ locale: 'en', timeZone: 'Europe/Paris', availableIds: ALL_IDS })).toBe('paris');
    expect(pickDefaultCityId({ locale: 'en', timeZone: 'America/New_York', availableIds: ALL_IDS })).toBe('newyork');
    expect(pickDefaultCityId({ locale: 'en', timeZone: 'Australia/Sydney', availableIds: ALL_IDS })).toBe('sydney');
    expect(pickDefaultCityId({ locale: 'pt', timeZone: 'America/Sao_Paulo', availableIds: ALL_IDS })).toBe('saopaulo');
    expect(pickDefaultCityId({ locale: 'ar', timeZone: 'Africa/Cairo', availableIds: ALL_IDS })).toBe('cairo');
    expect(pickDefaultCityId({ locale: 'ar', timeZone: 'Africa/Casablanca', availableIds: ALL_IDS })).toBe('casablanca');
    expect(pickDefaultCityId({ locale: 'es', timeZone: 'America/Mexico_City', availableIds: ALL_IDS })).toBe('mexicocity');
  });

  it('falls back to locale representative city when timezone is unknown or unmapped', () => {
    expect(pickDefaultCityId({ locale: 'ja', timeZone: null, availableIds: ALL_IDS })).toBe('tokyo');
    expect(pickDefaultCityId({ locale: 'fr', timeZone: 'Etc/UTC', availableIds: ALL_IDS })).toBe('paris');
    expect(pickDefaultCityId({ locale: 'de', timeZone: 'UTC', availableIds: ALL_IDS })).toBe('berlin');
    expect(pickDefaultCityId({ locale: 'ar', timeZone: 'Etc/UTC', availableIds: ALL_IDS })).toBe('riyadh');
    expect(pickDefaultCityId({ locale: 'en', timeZone: 'Etc/UTC', availableIds: ALL_IDS })).toBe('london');
  });

  it('prefers locale city when `?lang=` is explicitly provided in the URL', () => {
    expect(
      pickDefaultCityId({
        locale: 'ja',
        timeZone: 'Asia/Seoul',
        availableIds: ALL_IDS,
        preferLocale: true,
      })
    ).toBe('tokyo');
    expect(
      pickDefaultCityId({
        locale: 'fr',
        timeZone: 'Asia/Seoul',
        availableIds: ALL_IDS,
        preferLocale: true,
      })
    ).toBe('paris');
  });

  it('always returns an available city id even on a restricted map list', () => {
    expect(
      pickDefaultCityId({
        locale: 'ja',
        timeZone: 'Asia/Tokyo',
        availableIds: ['seoul', 'london'],
      })
    ).toBe('seoul');
  });
});
