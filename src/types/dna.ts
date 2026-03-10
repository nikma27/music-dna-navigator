export type RhythmType = 'any' | 'straight-4-4' | 'broken-syncopated';

export interface DNAFilterState {
  valence: number;
  energy: number;
  complexity: number;
  rhythmType: RhythmType;
  country: string;
  microgenre: string;
}

export const RHYTHM_OPTIONS: { value: RhythmType; label: string }[] = [
  { value: 'any', label: 'Any' },
  { value: 'straight-4-4', label: 'Straight 4-4' },
  { value: 'broken-syncopated', label: 'Broken-Syncopated' },
];
