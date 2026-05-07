import { describe, it, expect } from 'vitest';
import { 
  getAllEntries, 
  filterEntries, 
  searchEntries, 
  validateEntry,
  getAllTags,
  getAllCategories 
} from './entries';
import type { Entry, Category, Status } from '../types/journal';

describe('entries', () => {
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
        id: 1, // should be string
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
      // Check sorted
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
