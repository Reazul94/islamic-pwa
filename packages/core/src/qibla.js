export const KAABA_COORDS = {
  latitude: 21.4225,
  longitude: 39.8262,
};

function toRad(deg) {
  return (deg * Math.PI) / 180;
}

function toDeg(rad) {
  return (rad * 180) / Math.PI;
}

/**
 * Calculate Qibla bearing in degrees clockwise from True North (0 - 360).
 */
export function calculateQiblaBearing(latitude, longitude) {
  const phiK = toRad(KAABA_COORDS.latitude);
  const lambdaK = toRad(KAABA_COORDS.longitude);
  const phi = toRad(latitude);
  const lambda = toRad(longitude);

  const deltaLambda = lambdaK - lambda;
  const y = Math.sin(deltaLambda) * Math.cos(phiK);
  const x =
    Math.cos(phi) * Math.sin(phiK) -
    Math.sin(phi) * Math.cos(phiK) * Math.cos(deltaLambda);

  const bearing = (toDeg(Math.atan2(y, x)) + 360) % 360;
  return Number(bearing.toFixed(2));
}

/**
 * Calculate great-circle distance to the Kaaba in kilometers using Haversine formula.
 */
export function calculateDistanceToKaabaKm(latitude, longitude) {
  const R = 6371;
  const dLat = toRad(KAABA_COORDS.latitude - latitude);
  const dLon = toRad(KAABA_COORDS.longitude - longitude);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(latitude)) *
      Math.cos(toRad(KAABA_COORDS.latitude)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}
