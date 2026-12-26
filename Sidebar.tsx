import { Search, X, LayoutGrid } from 'lucide-react';
import { CATEGORIES } from '@/config';

interface SidebarProps {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Sidebar({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
}: SidebarProps) {
  return (
    <aside aria-label="Category navigation" className="lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-900">
          <LayoutGrid className="h-4 w-4 text-rose-500" />
          Browse Categories
        </h2>

        <div className="mt-4">
          <label htmlFor="offer-search" className="sr-only">
            Search offers
          </label>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              id="offer-search"
              type="search"
              value={searchQuery}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search offers..."
              className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-rose-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-rose-200"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <nav className="mt-4 space-y-1" aria-label="Offer categories">
          <button
            onClick={() => onSelectCategory(null)}
            aria-pressed={selectedCategory === null}
            className={`block w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
              selectedCategory === null
                ? 'bg-rose-500 text-white shadow-sm shadow-rose-200'
                : 'text-slate-600 hover:bg-rose-50 hover:text-rose-600'
            }`}
          >
            All Offers
          </button>
          {CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              aria-pressed={selectedCategory === category}
              className={`block w-full rounded-xl px-4 py-2.5 text-left text-sm font-semibold transition-colors ${
                selectedCategory === category
                  ? 'bg-rose-500 text-white shadow-sm shadow-rose-200'
                  : 'text-slate-600 hover:bg-rose-50 hover:text-rose-600'
              }`}
            >
              {category}
            </button>
          ))}
        </nav>
      </div>
    </aside>
  );
}
