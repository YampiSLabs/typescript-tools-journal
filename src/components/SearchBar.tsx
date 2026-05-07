import { useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchBar({
  value,
  onChange,
  placeholder = 'Buscar por título, resumen o etiqueta...',
}: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setLocalValue(newValue);
      onChange(newValue);
    },
    [onChange]
  );

  const handleClear = () => {
    setLocalValue('');
    onChange('');
  };

  return (
    <div className="relative" role="search">
      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
        <Search size={18} />
      </span>
      <input
        type="text"
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        className="
          w-full pl-10 pr-10 py-2.5
          bg-bg-tertiary border border-border-subtle rounded-lg
          text-text-primary placeholder:text-text-muted
          focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent
          transition-colors
        "
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
          aria-label="Limpiar búsqueda"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}
