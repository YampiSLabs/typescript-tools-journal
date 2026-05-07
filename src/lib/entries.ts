import { Entry, Category, Status } from '../types/journal';
import entriesData from '../data/entries.json';

/** Load all entries from the static JSON */
export function getAllEntries(): Entry[] {
  return entriesData as Entry[];
}

/** Filter entries by category, tags, rating, and/or status */
export interface FilterOptions {
  category?: Category;
  tags?: string[];
  rating?: number;
  status?: Status;
}

export function filterEntries(entries: Entry[], filters: FilterOptions): Entry[] {
  return entries.filter(entry => {
    // Category filter (exact match)
    if (filters.category && entry.category !== filters.category) {
      return false;
    }
    
    // Tags filter (AND logic - entry must have ALL specified tags)
    if (filters.tags && filters.tags.length > 0) {
      const hasAllTags = filters.tags.every(tag => entry.tags.includes(tag));
      if (!hasAllTags) {
        return false;
      }
    }
    
    // Rating filter (exact match or minimum)
    if (filters.rating !== undefined && entry.rating !== filters.rating) {
      return false;
    }
    
    // Status filter (exact match)
    if (filters.status && entry.status !== filters.status) {
      return false;
    }
    
    return true;
  });
}

/** Search entries by query in title, summary, and tags */
export function searchEntries(entries: Entry[], query: string): Entry[] {
  if (!query.trim()) {
    return entries;
  }
  
  const normalizedQuery = query.toLowerCase().trim();
  
  return entries.filter(entry => {
    const inTitle = entry.title.toLowerCase().includes(normalizedQuery);
    const inSummary = entry.summary.toLowerCase().includes(normalizedQuery);
    const inTags = entry.tags.some(tag => tag.toLowerCase().includes(normalizedQuery));
    
    return inTitle || inSummary || inTags;
  });
}

/** Validate an entry has all required fields */
export function validateEntry(entry: unknown): entry is Entry {
  if (typeof entry !== 'object' || entry === null) {
    return false;
  }
  
  const e = entry as Record<string, unknown>;
  
  const required = ['id', 'date', 'title', 'summary', 'body', 'category', 'tags', 'rating', 'status'];
  
  for (const field of required) {
    if (e[field] === undefined || e[field] === null) {
      return false;
    }
  }
  
  // Type checks
  if (typeof e.id !== 'string') return false;
  if (typeof e.date !== 'string') return false;
  if (typeof e.title !== 'string') return false;
  if (typeof e.summary !== 'string') return false;
  if (typeof e.body !== 'string') return false;
  if (typeof e.category !== 'string') return false;
  if (!Array.isArray(e.tags)) return false;
  if (typeof e.rating !== 'number') return false;
  if (typeof e.status !== 'string') return false;
  
  return true;
}

/** Get all unique tags from entries */
export function getAllTags(entries: Entry[]): string[] {
  const tagSet = new Set<string>();
  entries.forEach(entry => {
    entry.tags.forEach(tag => tagSet.add(tag));
  });
  return Array.from(tagSet).sort();
}

/** Get all unique categories from entries */
export function getAllCategories(entries: Entry[]): Category[] {
  const categorySet = new Set<Category>();
  entries.forEach(entry => {
    categorySet.add(entry.category);
  });
  return Array.from(categorySet).sort();
}
