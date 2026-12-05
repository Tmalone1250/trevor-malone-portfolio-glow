import type { PublicationStatus } from "./research";

export interface PublishableItem {
  id: string;
  slug: string;
  title: string;
  publicationStatus: PublicationStatus;
}

export function validateAndFilterPublished<T extends PublishableItem>(
  items: T[]
): T[] {
  const seenSlugs = new Set<string>();
  const seenIds = new Set<string>();

  for (const item of items) {
    if (!item.id?.trim() || !item.slug?.trim() || !item.title?.trim()) {
      throw new Error(`Invalid publication metadata for item: ${item.id || "unknown"}`);
    }
    if (seenSlugs.has(item.slug)) {
      throw new Error(`Duplicate publication slug detected: ${item.slug}`);
    }
    if (seenIds.has(item.id)) {
      throw new Error(`Duplicate publication id detected: ${item.id}`);
    }
    seenSlugs.add(item.slug);
    seenIds.add(item.id);
  }

  return items.filter((item) => item.publicationStatus === "published");
}
