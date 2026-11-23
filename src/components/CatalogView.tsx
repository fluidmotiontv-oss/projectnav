/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CatalogItem } from '../data/catalog';
import { Disc, Video, Cpu, Terminal, ArrowUpRight, Search, SlidersHorizontal, Sparkles } from 'lucide-react';

interface CatalogViewProps {
  items: CatalogItem[];
  selectedPillar: string;
  setSelectedPillar: (p: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  onSelectItem: (item: CatalogItem) => void;
}

export function CatalogView({
  items,
  selectedPillar,
  setSelectedPillar,
  searchQuery,
  setSearchQuery,
  onSelectItem
}: CatalogViewProps) {
  const [sortBy, setSortBy] = useState<'date-desc' | 'date-asc' | 'title'>('date-desc');

  const filteredItems = items.filter((item) => {
    const matchesPillar = selectedPillar === 'all' || item.pillar === selectedPillar;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesPillar && matchesSearch;
  });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return sortBy === 'date-desc' ? dateB - dateA : dateA - dateB;
  });

  const getPillarIcon = (pillar: string) => {
    switch (pillar) {
      case 'audio':
        return <Disc className="w-4 h-4 text-purple-500" />;
      case 'video':
        return <Video className="w-4 h-4 text-blue-500" />;
      case 'architecture':
        return <Cpu className="w-4 h-4 text-emerald-500" />;
      case 'technical':
        return <Terminal className="w-4 h-4 text-amber-500" />;
      default:
        return <Sparkles className="w-4 h-4 text-slate-500" />;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      
      {/* Controls & Filter Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-200 dark:border-slate-800">
        
        {/* Pillar Filter Tabs (Interactive buttons) */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800">
          {[
            { id: 'all', label: 'All Assets' },
            { id: 'audio', label: 'Audio' },
            { id: 'video', label: 'Video' },
            { id: 'architecture', label: 'Architecture' },
            { id: 'technical', label: 'Technical' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedPillar(tab.id)}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                selectedPillar === tab.id
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Sort & Results Count */}
        <div className="flex items-center gap-4">
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Showing <strong className="text-slate-900 dark:text-white font-bold">{sortedItems.length}</strong> assets
          </span>

          <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800">
            <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-xs text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
            >
              <option value="date-desc">Newest First</option>
              <option value="date-asc">Oldest First</option>
              <option value="title">Alphabetical</option>
            </select>
          </div>
        </div>

      </div>

      {/* Asset Grid */}
      {sortedItems.length === 0 ? (
        <div className="text-center py-24 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <Search className="w-10 h-10 text-slate-400 mx-auto mb-4" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">No matching assets found</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Try adjusting your search query or pillar filter.</p>
          <button
            onClick={() => { setSelectedPillar('all'); setSearchQuery(''); }}
            className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-lg"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectItem(item)}
              className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 hover:border-slate-400 dark:hover:border-slate-600 transition-all cursor-pointer flex flex-col justify-between shadow-xs hover:shadow-md"
            >
              <div>
                {/* Header Metadata (Zero-Pill Discipline with Unboxed Text & Separators) */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                      {getPillarIcon(item.pillar)}
                      {item.pillarLabel.split('/')[0].trim()}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.date}</span>
                  </div>
                  {item.featured && (
                    <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded font-bold">
                      Featured
                    </span>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors mb-2 flex items-center justify-between">
                  <span>{item.title}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-slate-400 shrink-0" />
                </h3>

                {/* Summary */}
                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-3 mb-6 font-normal">
                  {item.summary}
                </p>
              </div>

              {/* Tags & Footer Metadata */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/60 flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 flex-wrap">
                  {item.tags.slice(0, 3).map((tag, idx) => (
                    <span key={idx} className="hover:text-slate-900 dark:hover:text-white transition-colors">
                      #{tag}
                    </span>
                  ))}
                </div>
                {item.audioPreview && (
                  <span className="text-xs font-mono text-purple-600 dark:text-purple-400 font-medium">
                    {item.audioPreview.duration} · {item.audioPreview.bpm} BPM
                  </span>
                )}
                {item.visualPreview && (
                  <span className="text-xs font-mono text-blue-600 dark:text-blue-400 font-medium">
                    {item.visualPreview.resolution}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
