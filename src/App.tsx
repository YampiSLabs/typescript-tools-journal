import { useState, useMemo, useCallback } from 'react';
import { BookOpen, Plus, ArrowRight } from 'lucide-react';
import { Card } from './components/Card';
import { SearchBar } from './components/SearchBar';
import { FilterBar } from './components/FilterBar';
import { EmptyState } from './components/EmptyState';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EntryForm } from './components/EntryForm';
import {
  loadEntries,
  filterEntries,
  searchEntries,
  getAllTags,
  getAllCategories,
  createEntry,
  updateEntry,
  deleteEntry,
} from './lib/entries';
import type { Entry, Category, Status } from './types/journal';

function App() {
  // Load entries from localStorage
  const [entries, setEntries] = useState<Entry[]>(() => loadEntries());

  // UI State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | undefined>();
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedRating, setSelectedRating] = useState<number | undefined>();
  const [selectedStatus, setSelectedStatus] = useState<Status | undefined>();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<Entry | undefined>();

  // Derived state
  const allTags = useMemo(() => getAllTags(entries), [entries]);
  const allCategories = useMemo(() => getAllCategories(entries), [entries]);

  const filteredEntries = useMemo(() => {
    let result = entries;
    result = filterEntries(result, {
      category: selectedCategory,
      tags: selectedTags,
      rating: selectedRating,
      status: selectedStatus,
    });
    result = searchEntries(result, searchQuery);
    return result;
  }, [entries, searchQuery, selectedCategory, selectedTags, selectedRating, selectedStatus]);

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

  const handleCreate = useCallback(() => {
    setEditingEntry(undefined);
    setIsFormOpen(true);
  }, []);

  const handleEdit = useCallback((entry: Entry) => {
    setEditingEntry(entry);
    setIsFormOpen(true);
  }, []);

  const handleDelete = useCallback((id: string) => {
    setEntries(prev => deleteEntry(prev, id));
  }, []);

  const handleSave = useCallback((entry: Entry) => {
    setEntries(prev => {
      const exists = prev.some(e => e.id === entry.id);
      if (exists) {
        return updateEntry(prev, entry);
      }
      return createEntry(prev, entry);
    });
    setIsFormOpen(false);
    setEditingEntry(undefined);
  }, []);

  const handleCancel = useCallback(() => {
    setIsFormOpen(false);
    setEditingEntry(undefined);
  }, []);

  const hasActiveFilters = !!(selectedCategory || selectedTags.length > 0 || selectedRating || selectedStatus);

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-bg-primary">
        {/* Header */}
        <header className="border-b border-border-subtle bg-bg-secondary">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <BookOpen size={32} className="text-accent shrink-0" />
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-text-primary">
                    Journal Técnico
                  </h1>
                  <p className="mt-2 text-text-secondary">
                    Notas, pruebas y aprendizajes sobre LLMs, agentes y herramientas
                  </p>
                </div>
              </div>
              <button
                onClick={handleCreate}
                className="shrink-0 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-hover transition-colors font-medium text-sm inline-flex items-center gap-2"
              >
                <Plus size={16} />
                Nueva entrada
              </button>
            </div>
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
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                      />
                    ))}
                  </div>
                ) : (
                  <EmptyState
                    hasFilters={hasActiveFilters || searchQuery.length > 0}
                    onCreate={handleCreate}
                  />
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
                className="text-sm text-accent hover:text-accent-hover inline-flex items-center gap-1"
              >
                Ver en GitHub
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </footer>

        {/* Entry Form Modal */}
        {isFormOpen && (
          <EntryForm
            entry={editingEntry}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
