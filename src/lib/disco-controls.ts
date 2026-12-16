export function clampVolume(value: number) {
  return Math.min(1, Math.max(0, value));
}

export function volumeFromDrag(startVolume: number, verticalDistance: number) {
  return clampVolume(startVolume + verticalDistance / 160);
}

export function volumeAngle(volume: number) {
  return -135 + clampVolume(volume) * 270;
}

export function lastFiveTracks<T>(history: readonly T[]) {
  return history.slice(0, 5);
}