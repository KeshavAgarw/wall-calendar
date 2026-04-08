export type DateTuple = [year: number, month: number, day: number];

export interface Theme {
  id: string;
  label: string;
  accent: string;
  accentLight: string;
  accentDark: string;
  accentEnd: string;
  noteDot: string;
  dotColor: string;
  images: string[]; // 12 images, one per month
}

export interface SavedNote {
  key: string;
  rangeLabel: string;
  text: string;
  createdAt: number;
}

export type NotesStore = Record<string, string>;
