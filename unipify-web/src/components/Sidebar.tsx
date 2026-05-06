import React, { useState } from 'react';
import { Search } from 'lucide-react';

interface SidebarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  };

  return (
    <aside className="w-full md:w-64 flex-shrink-0 bg-surface-container-lowest dark:bg-surface-container-lowest h-auto md:h-screen sticky top-24 flex flex-col gap-2 p-6 border border-outline-variant dark:border-outline rounded-xl md:border-t-0 md:border-b-0 md:border-l-0 md:rounded-none md:border-r">
      <div className="mb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="material-symbols-outlined text-on-surface-variant">tune</span>
          <h2 className="text-[18px] font-semibold text-on-surface">AI Search</h2>
        </div>
        <p className="text-[14px] text-on-surface-variant">Find events using AI</p>
      </div>

      <form onSubmit={handleSubmit} className="mb-6 flex flex-col gap-2">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-outline" />
          <input 
            type="text" 
            placeholder="e.g. tech events in bengaluru next week" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-outline-variant rounded-lg text-[14px] focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
          />
        </div>
        <button 
          type="submit" 
          disabled={isLoading}
          className="w-full bg-primary text-on-primary py-2 rounded-lg text-[14px] font-semibold hover:bg-primary-container hover:text-on-primary-container transition-colors disabled:opacity-50"
        >
          {isLoading ? 'Searching...' : 'Search with AI'}
        </button>
      </form>

      {/* Static categories for display, keeping the UI intact */}
      <nav className="flex flex-col gap-1 mb-6">
        <a className="flex items-center gap-3 px-3 py-2 text-primary dark:text-primary-fixed-dim font-bold bg-surface-container-high dark:bg-surface-variant rounded-lg transition-all duration-200" href="#">
          <span className="material-symbols-outlined">event_note</span>
          <span className="text-[12px] font-semibold uppercase tracking-wider">All Events</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-lg transition-all duration-200" href="#">
          <span className="material-symbols-outlined">music_note</span>
          <span className="text-[12px] font-semibold uppercase tracking-wider">Music</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-lg transition-all duration-200" href="#">
          <span className="material-symbols-outlined">terminal</span>
          <span className="text-[12px] font-semibold uppercase tracking-wider">Tech</span>
        </a>
        <a className="flex items-center gap-3 px-3 py-2 text-on-surface-variant dark:text-outline-variant hover:bg-surface-container-high dark:hover:bg-surface-variant rounded-lg transition-all duration-200" href="#">
          <span className="material-symbols-outlined">brush</span>
          <span className="text-[12px] font-semibold uppercase tracking-wider">Workshops</span>
        </a>
      </nav>

      <hr className="border-outline-variant my-2"/>

      {/* Mock Advanced Filters */}
      <div className="flex flex-col gap-6 overflow-y-auto pr-2 pb-10">
        <div>
          <h3 className="text-[12px] font-semibold uppercase tracking-wider text-on-surface-variant mb-2">Location</h3>
          <div className="flex flex-col gap-2">
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" defaultChecked className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 bg-surface-container-lowest" />
              <span className="text-[14px] text-on-surface group-hover:text-primary transition-colors">Bengaluru</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer group">
              <input type="checkbox" className="rounded border-outline-variant text-primary focus:ring-primary w-4 h-4 bg-surface-container-lowest" />
              <span className="text-[14px] text-on-surface group-hover:text-primary transition-colors">Remote</span>
            </label>
          </div>
        </div>
      </div>
    </aside>
  );
};
