import { useEffect, useRef } from 'react';

interface Props {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}

export default function SearchBar({ value, onChange, placeholder }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus on mount
  useEffect(() => { inputRef.current?.focus(); }, []);

  return (
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-base pointer-events-none">
        🔍
      </span>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder || 'ፈልግ... Search...'}
        className="w-full pl-11 pr-4 py-3.5 rounded-2xl text-base font-amharic
                   bg-white dark:bg-dark-700 border border-gray-200 dark:border-dark-600
                   text-gray-800 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-600
                   focus:outline-none focus:border-gold-500/60 focus:ring-2 focus:ring-gold-500/15
                   transition-all duration-200 shadow-sm"
      />
      {value && (
        <button onClick={() => onChange('')}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400
                     hover:text-gray-600 dark:hover:text-gray-200 transition-colors text-lg">
          ✕
        </button>
      )}
    </div>
  );
}
