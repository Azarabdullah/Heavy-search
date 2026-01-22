import { StressLevel } from './types';

export const THRESHOLDS = {
  HEAVY: 11,
  STRAINED: 26,
  COLLAPSED: 46
};

export const getStressLevel = (length: number): StressLevel => {
  if (length >= THRESHOLDS.COLLAPSED) return StressLevel.COLLAPSED;
  if (length >= THRESHOLDS.STRAINED) return StressLevel.STRAINED;
  if (length >= THRESHOLDS.HEAVY) return StressLevel.HEAVY;
  return StressLevel.IDLE;
};
