import { describe, it, expect, beforeEach } from 'vitest';
import {
  getAllEntries,
  loadEntries,
  saveEntries,
  createEntry,
  updateEntry,
  deleteEntry,
  generateId,
  createBlankEntry,
  filterEntries,
  searchEntries,
  validateEntry,
  getAllTags,
  getAllCategories,
} from './entries';
import type { Entry, Category, Status } from '../types/journal';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => { store[key] = value; },
    removeItem: (key: string) => { delete store[key]; },
    clear: () => { store = {}; },
  };
})();

Object.defineProperty(globalThis, 'localStorage', {
  value: localStorageMock,
});

describe('entries', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  describe('loadEntries', () => {
    it('should seed from JSON when localStorage is empty', () => {
      const entries = loadEntries();
      expect(entries).toBeDefined();
      expect(Array.isArray(entries)).toBe(true);
      expect(entries.length).toBeGreaterThan(0);
      // Should have saved to localStorage
      expect(localStorageMock.getItem('journal_entries')).toBeTruthy();
    });

    it('should load from localStorage when data exists', () => {
      const mockData: Entry[] = [{
        id: 'test-1',
        date: '2026-01-01',
        title: 'Test',
        summary: 'Summary',
        body: 'Body',
        category: 'tools',
        tags: ['test'],
        rating: 3,
        status: 'draft',
        tools: [],
        models: [],
        lessons: [],
        links: [],
      }];
      localStorageMock.setItem('journal_entries', JSON.stringify(mockData));
      const entries = loadEntries();
      expect(entries).toHaveLength(1);
      expect(entries[0].title).toBe('Test');
    });

    it('should fall back to seed on parse error', () => {
      localStorageMock.setItem('journal_entries', 'invalid json');
      const entries = loadEntries();
      expect(entries.length).toBeGreaterThan(0);
    });
  });

  describe('saveEntries', () => {
    it('should save entries to localStorage', () => {
      const mockData: Entry[] = [{
        id: 'test-1',
        date: '2026-01-01',
        title: 'Test',
        summary: 'Summary',
        body: 'Body',
        category: 'tools',
        tags: ['test'],
        rating: 3,
        status: 'draft',
        tools: [],
        models: [],
        lessons: [],
        links: [],
      }];
      saveEntries(mockData);
      const stored = localStorageMock.getItem('journal_entries');
      expect(stored).toBeTruthy();
      expect(JSON.parse(stored!)).toHaveLength(1);
    });
  });

  describe('createEntry', () => {
    it('should add entry to the beginning and persist', () => {
      const existing: Entry[] = [{
        id: 'existing',
        date: '2026-01-01',
        title: 'Existing',
        summary: 'Summary',
        body: 'Body',
        category: 'tools',
        tags: ['test'],
        rating: 3,
        status: 'draft',
        tools: [],
        models: [],
        lessons: [],
        links: [],
      }];
      const newEntry: Entry = {
        id: 'new',
        date: '2026-01-02',
        title: 'New',
        summary: 'Summary',
        body: 'Body',
        category: 'prompts',
        tags: ['new'],
        rating: 5,
        status: 'published',
        tools: [],
        models: [],
        lessons: [],
        links: [],
      };
      const result = createEntry(existing, newEntry);
      expect(result).toHaveLength(2);
      expect(result[0].id).toBe('new');
      expect(localStorageMock.getItem('journal_entries')).toContain('new');
    });
  });

  describe('updateEntry', () => {
    it('should update matching entry and persist', () => {
      const existing: Entry[] = [{
        id: 'test-1',
        date: '2026-01-01',
        title: 'Old',
        summary: 'Summary',
        body: 'Body',
        category: 'tools',
        tags: ['test'],
        rating: 3,
        status: 'draft',
        tools: [],
        models: [],
        lessons: [],
        links: [],
      }];
      const updated: Entry = {
        id: 'test-1',
        date: '2026-01-01',
        title: 'New',
        summary: 'Summary',
        body: 'Body',
        category: 'tools',
        tags: ['test'],
        rating: 3,
        status: 'draft',
        tools: [],
        models: [],
        lessons: [],
        links: [],
      };
      const result = updateEntry(existing, updated);
      expect(result[0].title).toBe('New');
      expect(localStorageMock.getItem('journal_entries')).toContain('New');
    });

    it('should not modify non-matching entries', () => {
      const existing: Entry[] = [
        {
          id: 'a',
          date: '2026-01-01',
          title: 'A',
          summary: 'Summary',
          body: 'Body',
          category: 'tools',
          tags: ['test'],
          rating: 3,
          status: 'draft',
          tools: [],
          models: [],
          lessons: [],
          links: [],
        },
        {
          id: 'b',
          date: '2026-01-01',
          title: 'B',
          summary: 'Summary',
          body: 'Body',
          category: 'tools',
          tags: ['test'],
          rating: 3,
          status: 'draft',
          tools: [],
          models: [],
          lessons: [],
          links: [],
        },
      ];
      const updated: Entry = {
        id: 'a',
        date: '2026-01-01',
        title: 'Updated',
        summary: 'Summary',
        body: 'Body',
        category: 'tools',
        tags: ['test'],
        rating: 3,
        status: 'draft',
        tools: [],
        models: [],
        lessons: [],
        links: [],
      };
      const result = updateEntry(existing, updated);
      expect(result[1].title).toBe('B');
    });
  });

  describe('deleteEntry', () => {
    it('should remove entry by id and persist', () => {
      const existing: Entry[] = [
        {
          id: 'a',
          date: '2026-01-01',
          title: 'A',
          summary: 'Summary',
          body: 'Body',
          category: 'tools',
          tags: ['test'],
          rating: 3,
          status: 'draft',
          tools: [],
          models: [],
          lessons: [],
          links: [],
        },
        {
          id: 'b',
          date: '2026-01-01',
          title: 'B',
          summary: 'Summary',
          body: 'Body',
          category: 'tools',
          tags: ['test'],
          rating: 3,
          status: 'draft',
          tools: [],
          models: [],
          lessons: [],
          links: [],
        },
      ];
      const result = deleteEntry(existing, 'a');
      expect(result).toHaveLength(1);
      expect(result[0].id).toBe('b');
      expect(localStorageMock.getItem('journal_entries')).not.toContain('"id":"a"');
    });
  });

  describe('generateId', () => {
    it('should generate id with date and slugified title', () => {
      const id = generateId('2026-05-08', 'Mi Experiencia');
      expect(id).toBe('2026-05-08-mi-experiencia');
    });

    it('should remove special characters', () => {
      const id = generateId('2026-05-08', '¡Hola! Mundo @#$%');
      expect(id).toBe('2026-05-08-hola-mundo');
    });

    it('should replace spaces with hyphens', () => {
      const id = generateId('2026-05-08', 'Hola   mundo');
      expect(id).toBe('2026-05-08-hola-mundo');
    });

    it('should truncate long titles', () => {
      const longTitle = 'a'.repeat(100);
      const id = generateId('2026-05-08', longTitle);
      expect(id.length).toBeLessThanOrEqual(61); // date(10) + hyphen(1) + slug(50)
    });
  });

  describe('createBlankEntry', () => {
    it('should create entry with default values', () => {
      const entry = createBlankEntry();
      expect(entry.title).toBe('');
      expect(entry.summary).toBe('');
      expect(entry.body).toBe('');
      expect(entry.category).toBe('learnings');
      expect(entry.rating).toBe(3);
      expect(entry.status).toBe('draft');
      expect(entry.tags).toEqual([]);
      expect(entry.tools).toEqual([]);
      expect(entry.models).toEqual([]);
      expect(entry.lessons).toEqual([]);
      expect(entry.links).toEqual([]);
      expect(entry.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    });
  });

  describe('getAllEntries', () => {
    it('should return all entries', () => {
      const entries = getAllEntries();
      expect(entries).toBeDefined();
      expect(Array.isArray(entries)).toBe(true);
      expect(entries.length).toBeGreaterThan(0);
    });
  });

  describe('filterEntries', () => {
    const mockEntries: Entry[] = [
      {
        id: '1',
        date: '2026-01-01',
        title: 'Test 1',
        summary: 'Summary 1',
        body: 'Body 1',
        category: 'prompts' as Category,
        tags: ['test', 'prompt'],
        rating: 5,
        status: 'published' as Status,
        tools: [],
        models: [],
        lessons: [],
        links: []
      },
      {
        id: '2',
        date: '2026-01-02',
        title: 'Test 2',
        summary: 'Summary 2',
        body: 'Body 2',
        category: 'tools' as Category,
        tags: ['test', 'tool'],
        rating: 3,
        status: 'draft' as Status,
        tools: [],
        models: [],
        lessons: [],
        links: []
      }
    ];

    it('should filter by category', () => {
      const result = filterEntries(mockEntries, { category: 'prompts' });
      expect(result).toHaveLength(1);
      expect(result[0].category).toBe('prompts');
    });

    it('should filter by tags with AND logic', () => {
      const result = filterEntries(mockEntries, { tags: ['test'] });
      expect(result).toHaveLength(2);

      const result2 = filterEntries(mockEntries, { tags: ['test', 'prompt'] });
      expect(result2).toHaveLength(1);
      expect(result2[0].tags).toContain('prompt');
    });

    it('should filter by rating', () => {
      const result = filterEntries(mockEntries, { rating: 5 });
      expect(result).toHaveLength(1);
      expect(result[0].rating).toBe(5);
    });

    it('should filter by status', () => {
      const result = filterEntries(mockEntries, { status: 'draft' });
      expect(result).toHaveLength(1);
      expect(result[0].status).toBe('draft');
    });

    it('should combine filters with AND logic', () => {
      const result = filterEntries(mockEntries, {
        category: 'prompts',
        rating: 5
      });
      expect(result).toHaveLength(1);
      expect(result[0].category).toBe('prompts');
      expect(result[0].rating).toBe(5);
    });

    it('should return all entries when no filters provided', () => {
      const result = filterEntries(mockEntries, {});
      expect(result).toHaveLength(2);
    });
  });

  describe('searchEntries', () => {
    const mockEntries: Entry[] = [
      {
        id: '1',
        date: '2026-01-01',
        title: 'Prompt Engineering Guide',
        summary: 'A guide about prompts',
        body: 'Body',
        category: 'prompts' as Category,
        tags: ['guide', 'prompt'],
        rating: 5,
        status: 'published' as Status,
        tools: [],
        models: [],
        lessons: [],
        links: []
      },
      {
        id: '2',
        date: '2026-01-02',
        title: 'Tool Review',
        summary: 'Review of testing tools',
        body: 'Body',
        category: 'tools' as Category,
        tags: ['review', 'test'],
        rating: 3,
        status: 'draft' as Status,
        tools: [],
        models: [],
        lessons: [],
        links: []
      }
    ];

    it('should search in title', () => {
      const result = searchEntries(mockEntries, 'prompt');
      expect(result).toHaveLength(1);
      expect(result[0].title).toContain('Prompt');
    });

    it('should search in summary', () => {
      const result = searchEntries(mockEntries, 'testing');
      expect(result).toHaveLength(1);
      expect(result[0].summary).toContain('testing');
    });

    it('should search in tags', () => {
      const result = searchEntries(mockEntries, 'guide');
      expect(result).toHaveLength(1);
    });

    it('should be case insensitive', () => {
      const result = searchEntries(mockEntries, 'PROMPT');
      expect(result).toHaveLength(1);
    });

    it('should return all entries when query is empty', () => {
      const result = searchEntries(mockEntries, '');
      expect(result).toHaveLength(2);
    });

    it('should return empty array when no matches', () => {
      const result = searchEntries(mockEntries, 'nonexistent');
      expect(result).toHaveLength(0);
    });
  });

  describe('validateEntry', () => {
    it('should return true for valid entry', () => {
      const validEntry = {
        id: '1',
        date: '2026-01-01',
        title: 'Test',
        summary: 'Summary',
        body: 'Body',
        category: 'prompts',
        tags: ['test'],
        rating: 5,
        status: 'published'
      };
      expect(validateEntry(validEntry)).toBe(true);
    });

    it('should return false for null', () => {
      expect(validateEntry(null)).toBe(false);
    });

    it('should return false for missing required fields', () => {
      expect(validateEntry({})).toBe(false);
      expect(validateEntry({ id: '1' })).toBe(false);
    });

    it('should return false for wrong types', () => {
      expect(validateEntry({
        id: 1,
        date: '2026-01-01',
        title: 'Test',
        summary: 'Summary',
        body: 'Body',
        category: 'prompts',
        tags: ['test'],
        rating: 5,
        status: 'published'
      })).toBe(false);
    });
  });

  describe('getAllTags', () => {
    it('should return all unique tags sorted', () => {
      const entries = getAllEntries();
      const tags = getAllTags(entries);
      expect(Array.isArray(tags)).toBe(true);
      expect(tags.length).toBeGreaterThan(0);
      expect(tags).toEqual([...tags].sort());
    });
  });

  describe('getAllCategories', () => {
    it('should return all unique categories sorted', () => {
      const entries = getAllEntries();
      const categories = getAllCategories(entries);
      expect(Array.isArray(categories)).toBe(true);
      expect(categories.length).toBeGreaterThan(0);
    });
  });
});
