import { ENERGY_THRESHOLDS, SAFETY_THRESHOLDS } from '../types/game';

export function clampResource(val: number): number {
  return Math.max(0, Math.min(100, Math.round(val)));
}

export function deductEnergy(currentEnergy: number, cost: number): number {
  return clampResource(currentEnergy - cost);
}

export function applySafetyDelta(currentSafety: number, delta: number): number {
  return clampResource(currentSafety + delta);
}

export function canAfford(currentEnergy: number, cost: number): boolean {
  return currentEnergy >= cost;
}

export function isLowEnergy(energy: number): boolean {
  return energy < ENERGY_THRESHOLDS.WARNING;
}

export function isCriticalEnergy(energy: number): boolean {
  return energy < ENERGY_THRESHOLDS.CRITICAL;
}

export function isLowSafety(safety: number): boolean {
  return safety < SAFETY_THRESHOLDS.WARNING;
}

export function isCriticalSafety(safety: number): boolean {
  return safety < SAFETY_THRESHOLDS.CRITICAL;
}
