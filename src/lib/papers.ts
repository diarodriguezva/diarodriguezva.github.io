import { getCollection, type CollectionEntry } from 'astro:content';

export type Paper = CollectionEntry<'papers'>;

export const TYPE_LABEL: Record<Paper['data']['type'], string> = {
  journal: 'Journal',
  conference: 'Conference',
  workshop: 'Conference',
  patent: 'Patent',
};

/** All papers, newest first; within a year journals and first-author papers lead. */
export async function allPapers(): Promise<Paper[]> {
  const papers = await getCollection('papers');
  const rank = (p: Paper) => (p.data.authors[0] === 'D. Rodriguez' ? 0 : 1);
  return papers.sort((a, b) => b.data.year - a.data.year || rank(a) - rank(b) || a.data.title.localeCompare(b.data.title));
}

export const ME = 'D. Rodriguez';
