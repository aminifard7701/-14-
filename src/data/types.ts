export interface NarrativeBlock {
  heading: string;
  paragraphs: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export interface FactItem {
  label: string;
  value: string;
}

export interface QuoteItem {
  arabic: string;
  translation: string;
  simpleMeaning: string;
}

export interface GlossaryItem {
  term: string;
  meaning: string;
}

export interface Chapter {
  id: string;
  number: number;
  name: string;
  honorific: string;
  subtitle: string;
  dates: string;
  era: string;
  color: string; // accent hex
  narrative: NarrativeBlock[];
  timeline: TimelineEvent[];
  facts: FactItem[];
  quotes: QuoteItem[];
  keyPoints: string[];
  glossary: GlossaryItem[];
  summary: string;
  // computed
  startPage?: number;
  sectionPages?: Record<string, number>;
}

export interface SectionDef {
  key: string;
  title: string;
}


export const CHAPTER_SECTIONS: SectionDef[] = [
  { key: "facts", title: "مشخصات و اطلاعات" },
  { key: "narrative", title: "زندگی‌نامه و سیره" },
  { key: "timeline", title: "خط زمانی زندگی" },
  { key: "quotes", title: "سخنان و مفهوم ساده" },
  { key: "keypoints", title: "نکات کلیدی" },
  { key: "glossary", title: "واژه‌نامه" },
  { key: "summary", title: "جمع‌بندی" },
];
