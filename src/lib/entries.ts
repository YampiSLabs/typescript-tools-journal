import { Entry, Category, Status } from '../types/journal';
import entriesData from '../data/entries.json';

const STORAGE_KEY = 'journal_entries';

/** Load entries from localStorage or seed from static JSON */
export function loadEntries(): Entry[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        return parsed as Entry[];
      }
    }
  } catch {
    // Fall back to seed data on parse error
  }
  const seed = entriesData as Entry[];
  saveEntries(seed);
  return seed;
}

/** Save entries to localStorage */
export function saveEntries(entries: Entry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // Silently fail if storage is full or unavailable
  }
}

/** Create a new entry and persist */
export function createEntry(entries: Entry[], newEntry: Entry): Entry[] {
  const updated = [newEntry, ...entries];
  saveEntries(updated);
  return updated;
}

/** Update an existing entry and persist */
export function updateEntry(entries: Entry[], updatedEntry: Entry): Entry[] {
  const updated = entries.map(entry =>
    entry.id === updatedEntry.id ? updatedEntry : entry
  );
  saveEntries(updated);
  return updated;
}

/** Delete an entry by id and persist */
export function deleteEntry(entries: Entry[], id: string): Entry[] {
  const updated = entries.filter(entry => entry.id !== id);
  saveEntries(updated);
  return updated;
}

/** Generate a deterministic id from date and title */
export function generateId(date: string, title: string): string {
  const slug = title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/^-+|-+$/g, '')
    .substring(0, 50);
  return `${date}-${slug || 'nueva-entrada'}`;
}

/** Create a blank entry template */
export function createBlankEntry(): Entry {
  const today = new Date().toISOString().split('T')[0];
  return {
    id: generateId(today, 'nueva-entrada'),
    date: today,
    title: '',
    summary: '',
    body: '',
    category: 'learnings' as Category,
    tools: [],
    models: [],
    tags: [],
    rating: 3,
    status: 'draft' as Status,
    lessons: [],
    links: [],
  };
}

/** Load all entries from the static JSON (legacy, for compatibility) */
export function getAllEntries(): Entry[] {
  return loadEntries();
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
    if (filters.category && entry.category !== filters.category) {
      return false;
    }
    if (filters.tags && filters.tags.length > 0) {
      const hasAllTags = filters.tags.every(tag => entry.tags.includes(tag));
      if (!hasAllTags) {
        return false;
      }
    }
    if (filters.rating !== undefined && entry.rating !== filters.rating) {
      return false;
    }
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
