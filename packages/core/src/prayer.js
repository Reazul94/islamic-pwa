import { Coordinates, CalculationMethod, PrayerTimes, Madhab } from 'adhan';

export const CALCULATION_METHODS = [
  { id: 'Karachi', label: 'University of Islamic Sciences, Karachi' },
  { id: 'MuslimWorldLeague', label: 'Muslim World League (MWL)' },
  { id: 'Egyptian', label: 'Egyptian General Authority of Survey' },
  { id: 'UmmAlQura', label: 'Umm Al-Qura University, Makkah' },
  { id: 'Dubai', label: 'Dubai' },
  { id: 'Qatar', label: 'Qatar' },
  { id: 'Kuwait', label: 'Kuwait' },
  { id: 'Singapore', label: 'Singapore (MUIS)' },
  { id: 'NorthAmerica', label: 'ISNA (North America)' },
  { id: 'Tehran', label: 'Institute of Geophysics, Tehran (Jafari)' },
];

function resolveCalculationParams(methodId, madhhab) {
  let params;
  if (madhhab === 'jafari' && !methodId) {
    params = CalculationMethod.Tehran();
  } else {
    switch (methodId) {
      case 'MuslimWorldLeague':
        params = CalculationMethod.MuslimWorldLeague();
        break;
      case 'Egyptian':
        params = CalculationMethod.Egyptian();
        break;
      case 'UmmAlQura':
        params = CalculationMethod.UmmAlQura();
        break;
      case 'Dubai':
        params = CalculationMethod.Dubai();
        break;
      case 'Qatar':
        params = CalculationMethod.Qatar();
        break;
      case 'Kuwait':
        params = CalculationMethod.Kuwait();
        break;
      case 'Singapore':
        params = CalculationMethod.Singapore();
        break;
      case 'NorthAmerica':
        params = CalculationMethod.NorthAmerica();
        break;
      case 'Tehran':
        params = CalculationMethod.Tehran();
        break;
      case 'Karachi':
      default:
        params = CalculationMethod.Karachi();
        break;
    }
  }

  params.madhab = madhhab === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  return params;
}

function addMinutes(date, minutes) {
  if (!minutes) return date;
  return new Date(date.getTime() + minutes * 60000);
}

/**
 * Calculate prayer times for a given date, coordinates, madhhab, calculation method, and optional manual adjustments.
 */
export function getPrayerTimesForDate(
  date,
  latitude,
  longitude,
  madhhab = 'shafi',
  methodId = 'Karachi',
  adjustments = {}
) {
  const coords = new Coordinates(latitude, longitude);
  const params = resolveCalculationParams(methodId, madhhab);
  const prayerTimes = new PrayerTimes(coords, date, params);

  const hasAdjustments = Object.values(adjustments || {}).some((val) => Number(val) !== 0);

  return {
    fajr: addMinutes(prayerTimes.fajr, adjustments?.fajr || 0),
    sunrise: addMinutes(prayerTimes.sunrise, adjustments?.sunrise || 0),
    dhuhr: addMinutes(prayerTimes.dhuhr, adjustments?.dhuhr || 0),
    asr: addMinutes(prayerTimes.asr, adjustments?.asr || 0),
    maghrib: addMinutes(prayerTimes.maghrib, adjustments?.maghrib || 0),
    isha: addMinutes(prayerTimes.isha, adjustments?.isha || 0),
    currentPrayer: prayerTimes.currentPrayer(),
    nextPrayer: prayerTimes.nextPrayer(),
    isManuallyAdjusted: hasAdjustments,
  };
}
