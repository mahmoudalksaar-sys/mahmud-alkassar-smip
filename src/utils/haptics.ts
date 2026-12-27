/**
 * Subtle tactile haptic feedback for supported mobile devices.
 * Silently no-ops on desktop or browsers without Vibration API.
 */
export function triggerHaptic(pattern: number | number[] = 10): void {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    // Ignore unsupported or blocked vibration calls
  }
}
