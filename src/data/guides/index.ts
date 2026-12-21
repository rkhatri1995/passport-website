import batch1 from "./batch1.json";
import batch2 from "./batch2.json";
import batch3 from "./batch3.json";
import batch4 from "./batch4.json";
import batch5 from "./batch5.json";
import batch6 from "./batch6.json";

export interface Guide {
  slug: string;
  title: string;
  description: string;
  intro: string;
  sections: { h: string; b: string }[];
  faqs: { q: string; a: string }[];
  source: string;
}

export const GUIDES: Guide[] = [
  ...(batch1 as Guide[]),
  ...(batch2 as Guide[]),
  ...(batch3 as Guide[]),
  ...(batch4 as Guide[]),
  ...(batch5 as Guide[]),
  ...(batch6 as Guide[]),
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
