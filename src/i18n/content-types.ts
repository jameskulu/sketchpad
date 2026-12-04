import type { Locale } from "./locales";

export interface HomeSection {
  heading: string;
  paragraphs: string[];
  list?: string[];
  ordered?: boolean;
}

export interface PageContent {
  htmlLang: string;

  // SEO
  seoTitle: string;
  seoDescription: string;
  seoKeywords?: string;

  // Home app page (SeoContent equivalent)
  home: {
    h1: string;
    intro: string[];
    toolsHeading: string;
    tools: string[];
    rankingHeading: string;
    ranking: string[];
    kidsHeading: string;
    kids: string[];
    /** Optional long-form sections rendered between the overview blocks and the FAQ. */
    sections?: HomeSection[];
    faqHeading: string;
    faq: Array<{ q: string; a: string }>;
    closing: string[];
    toolLinksHeading: string;
  };

  // About
  about: {
    h1: string;
    intro: string[];
    missionHeading?: string;
    mission?: string[];
    teamHeading?: string;
    team?: string[];
    techHeading?: string;
    tech?: string[];
    whatHeading: string;
    what: string[];
    privacyHeading: string;
    privacy: string[];
    contactHeading: string;
    contact: string[];
  };

  // Contact
  contact: {
    h1: string;
    intro: string[];
    emailTitle: string;
    emailDesc: string;
    responseHeading?: string;
    responseDesc?: string;
    supportHeading?: string;
    supportList?: string[];
  };

  // Privacy
  privacy: {
    h1: string;
    updated: string;
    shortHeading: string;
    short: string[];
    storeHeading: string;
    store: string[];
    storeList: string[];
    notHeading: string;
    notList: string[];
    cookiesHeading: string;
    cookies: string[];
    ccpaHeading?: string;
    ccpa?: string[];
    gdprHeading?: string;
    gdpr?: string[];
    changesHeading: string;
    changes: string[];
    contactHeading: string;
    contact: string[];
  };

  // Terms
  terms: {
    h1: string;
    updated: string;
    sections: Array<{ title: string; body: string[] }>;
  };

  // Disclaimer
  disclaimer: {
    h1: string;
    updated: string;
    sections: Array<{ title: string; body: string[] }>;
  };
}

export type Content = Record<Locale, PageContent>;
