/**
 * Legal pages (privacy, cookies, terms, accessibility) are long, structured
 * documents, so they live here rather than in the flat translation files.
 * One file per language; LegalDocument renders whichever matches the UI.
 */
export interface LegalTable {
  head: string[];
  rows: string[][];
}

export interface LegalSection {
  title: string;
  paragraphs?: string[];
  items?: string[];
  table?: LegalTable;
  /** Text shown after the list or table. */
  after?: string[];
}

export interface LegalDoc {
  title: string;
  subtitle: string;
  sections: LegalSection[];
}

export interface LegalContent {
  lastUpdatedLabel: string;
  lastUpdated: string;
  backToHome: string;
  questionsTitle: string;
  questionsText: string;
  contactButton: string;
  cookieSettingsButton: string;
  privacy: LegalDoc;
  cookies: LegalDoc;
  terms: LegalDoc;
  accessibility: LegalDoc;
}

export type LegalDocKey = 'privacy' | 'cookies' | 'terms' | 'accessibility';
