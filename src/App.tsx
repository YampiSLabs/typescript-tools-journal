import { useState, useMemo } from 'react';
import { Card } from './components/Card';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { EmptyState } from './components/EmptyState';
import { ErrorBoundary } from './components/ErrorBoundary';
import { getAllEntries, filterEntries, searchEntries, getAllTags, getAllCategories } from './lib/entries';
import type { Category, Status } from './types/journal';

function App() {
  // Load entries
  const allEntries = useMemo(() => getAllEntries(), []);
  const allTags = useMemo(() => getAllTags(allEntries), [allEntries]);
  const allCategories = useMemo(() => getAllCategories(allEntries), [allEntries]);

  // State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | undefined>();
  const [selectedStatus, setSelectedStatus] = useState<Status | undefined>();

  // Filter and search entries
  const filteredEntries = useMemo(() => {
    let entries = allEntries;
    
    // Apply filters
    entries = filterEntries(entries, {
      category: selectedCategory,
      tags: selectedTags,
      rating: selectedRating,
      status: selectedStatus,
    });
    
    // Apply search
    entries = searchEntries(entries, searchQuery);
    
    return entries;
  }, [allEntries, searchQuery, selectedCategory, selectedTags, selectedRating, selectedStatus]);

  // Handlers
  const handleTagClick = (tag: string) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategory(undefined);
    setSelectedTags([]);
    setSelectedRating(undefined);
    setSelectedStatus(undefined);
  };

  const hasActiveFilters = !!(selectedCategory || selectedTags.length > 0 || selectedRating || selectedStatus);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-bg-primary">
        {/* Header */}
        <header className="border-b border-border-subtle bg-bg-secondary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
              📓 Journal Técnico
            </h1>
            <p className="mt-2 text-text-secondary">
              Notas, pruebas y aprendizajes sobre LLMs, agentes y herramientas
            </p>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Toolbar */}
          <div className="mb-8 space-y-4">
            <SearchBar 
              value={searchQuery} 
              onChange={setSearchQuery} 
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Filters */}
              <div className="lg:col-span-1">
                <FilterBar
                  categories={allCategories}
                  tags={allTags}
                  selectedCategory={selectedCategory}
                  selectedTags={selectedTags}
                  selectedRating={selectedRating}
                  selectedStatus={selectedStatus}
                  onCategoryChange={setSelectedCategory}
                  onTagToggle={handleTagClick}
                  onRatingChange={setSelectedRating}
                  onStatusChange={setSelectedStatus}
                  onClearFilters={handleClearFilters}
                />
              </div>

              {/* Results */}
              <div className="lg:col-span-2">
                {/* Results count */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-text-secondary">
                    {filteredEntries.length} {filteredEntries.length === 1 ? 'entrada' : 'entradas'}
                    {hasActiveFilters && ' (con filtros)'}
                  </span>
                </div>

                {/* Entries grid */}
                {filteredEntries.length > 0 ? (
                  <div className="grid grid-cols-1 gap-6">
                    {filteredEntries.map(entry => (
                      <Card 
                        key={entry.id} 
                        entry={entry} 
                        onTagClick={handleTagClick}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState hasFilters={hasActiveFilters || searchQuery.length > 0} />
                )}
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-border-subtle bg-bg-secondary mt-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <p className="text-sm text-text-muted">
                © 2026 Journal Técnico — Datos versionados en Git
              </p>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:text-accent-hover"
              >
                Ver en GitHub →
              </a>
            </div>
          </div>
        </footer>
      </div>
    </ErrorBoundary>
  );
}

export default App;