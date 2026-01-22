export enum StressLevel {
  IDLE = 'IDLE',       // 0-10 chars
  HEAVY = 'HEAVY',     // 11-25 chars
  STRAINED = 'STRAINED', // 26-45 chars
  COLLAPSED = 'COLLAPSED' // 46+ chars
}

export interface StickmanProps {
  level: StressLevel;
}

export interface SearchProps {
  value: string;
  onChange: (val: string) => void;
  level: StressLevel;
}

export interface ComplexityMeterProps {
  length: number;
  max: number;
}
