import React, { useState, useRef, useEffect } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({ 
  onSearch, 
  placeholder = "Search products...", 
  className = "" 
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        inputRef.current?.blur();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <form onSubmit={handleSubmit} className={`relative ${className}`}>
      <div className={`relative flex items-center transition-all duration-200 ${
        isFocused 
          ? 'ring-2 ring-[#5BA4B0] ring-opacity-50' 
          : 'hover:ring-1 hover:ring-gray-300'
      } bg-white border border-gray-200 rounded-lg overflow-hidden`}>
        <div className="pl-4 pr-3">
          <Search className="w-5 h-5 text-[#718096]" />
        </div>
        
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="flex-1 py-3 px-2 text-[#2D3748] placeholder-[#718096] focus:outline-none bg-transparent"
        />
        
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="p-2 text-[#718096] hover:text-[#2D3748] transition-colors duration-200"
            title="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        
        <button
          type="submit"
          className="px-4 py-3 bg-[#5BA4B0] text-white hover:bg-[#4A8A94] transition-colors duration-200 font-medium"
          disabled={!query.trim()}
        >
          Search
        </button>
      </div>
    </form>
  );
};
