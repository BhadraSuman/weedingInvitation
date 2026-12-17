import { CulturalTemplate, EventCategory } from '../../types/wedding';

export interface EventSlugEntry {
  slug: string;
  title: string;
  coupleNames: string;
  category: EventCategory;
  cultureType: string;
  cultureName: string;
  badgeEmoji: string;
  template: CulturalTemplate;
  previewImage: string;
}

// Backward compatibility alias
export type WeddingSlugEntry = EventSlugEntry;

// Registry for live client & showcase slugs — add fresh demos here
export const weddingsRegistry: Record<string, EventSlugEntry> = {};

export const getWeddingBySlug = (slug: string): EventSlugEntry | null => {
  if (!slug) return null;
  const cleanSlug = slug.toLowerCase().trim();

  if (cleanSlug in weddingsRegistry) {
    return weddingsRegistry[cleanSlug];
  }

  return null;
};
