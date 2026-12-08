import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getPrayerTimesForDate,
  calculateQiblaBearing,
  calculateDistanceToKaabaKm,
  getBengaliDate,
  getHijriDate,
  calculateZakat,
  NISAB_SILVER_GRAMS,
} from '../src/index.js';

test('Prayer times: Hanafi Asr is later than Shafi Asr', () => {
  const date = new Date('2026-07-09T12:00:00Z');
  const shafi = getPrayerTimesForDate(date, 23.8103, 90.4125, 'shafi', 'Karachi');
  const hanafi = getPrayerTimesForDate(date, 23.8103, 90.4125, 'hanafi', 'Karachi');

  assert.ok(hanafi.asr.getTime() > shafi.asr.getTime(), 'Hanafi Asr should be later than Shafi Asr');
  assert.equal(shafi.isManuallyAdjusted, false);
});

test('Prayer times: manual adjustments shift prayer times and flag isManuallyAdjusted', () => {
  const date = new Date('2026-07-09T12:00:00Z');
  const base = getPrayerTimesForDate(date, 23.8103, 90.4125, 'hanafi', 'Karachi');
  const adjusted = getPrayerTimesForDate(date, 23.8103, 90.4125, 'hanafi', 'Karachi', { fajr: 5 });

  assert.equal(adjusted.fajr.getTime() - base.fajr.getTime(), 5 * 60000);
  assert.equal(adjusted.isManuallyAdjusted, true);
});

test('Qibla bearing and distance from Dhaka', () => {
  const bearing = calculateQiblaBearing(23.8103, 90.4125);
  const distance = calculateDistanceToKaabaKm(23.8103, 90.4125);

  assert.ok(bearing > 270 && bearing < 285, `Expected Dhaka Qibla ~277deg, got ${bearing}`);
  assert.ok(distance > 4800 && distance < 5500, `Expected Dhaka-Makkah ~5170km, got ${distance}`);
});

test('Hijri and Bengali date converters return formatted strings', () => {
  const date = new Date('2026-07-09T06:00:00Z');
  const bn = getBengaliDate(date);
  const hijri = getHijriDate(date);

  assert.ok(bn.includes('আষাঢ়'), `Expected Asharh in ${bn}`);
  assert.ok(hijri.includes('H.'), `Expected Hijri suffix in ${hijri}`);
});

test('Zakat calculator: below Nisab returns 0, above Nisab returns 2.5%', () => {
  const below = calculateZakat({
    cash: 10000,
    silverPricePerGram: 100,
    nisabStandard: 'silver',
  });
  assert.equal(below.isEligible, false);
  assert.equal(below.estimatedZakat, 0);

  const above = calculateZakat({
    cash: 100000,
    liabilities: 20000,
    silverPricePerGram: 100,
    nisabStandard: 'silver',
  });
  // Nisab = 612.36 * 100 = 61236. Net = 80000 >= 61236 -> 2.5% of 80000 = 2000
  assert.equal(above.nisabThreshold, NISAB_SILVER_GRAMS * 100);
  assert.equal(above.isEligible, true);
  assert.equal(above.estimatedZakat, 2000);
});
