/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Disc, Video, Cpu, Terminal, ArrowRight, Sparkles, FolderSearch, HardDrive } from 'lucide-react';

interface HeroProps {
  selectedPillar: string;
  setSelectedPillar: (pillar: string) => void;
  totalCount: number;
  setActiveTab: (tab: string) => void;
}

export function Hero({ selectedPillar, setSelectedPillar, totalCount, setActiveTab }: HeroProps) {
  const pillarCards = [
    { id: 'all', label: 'All Master Assets', count: totalCount, icon: Sparkles },
    { id: 'audio', label: 'Audio / Music Production', count: 9, icon: Disc },
    { id: 'video', label: 'Video / Visual Media', count: 12, icon: Video },
    { id: 'architecture', label: 'Architecture / Concept', count: 15, icon: Cpu },
    { id: 'technical', label: 'Technical Frameworks', count: 4, icon: Terminal },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 py-16 px-6 transition-colors">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-12">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-200/60 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-mono mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              SYNTHESIS & ARCHIVE OPERATIONAL
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6">
              Master Index & <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-900 via-slate-700 to-slate-500 dark:from-white dark:via-slate-300 dark:to-slate-500">
                Project Navigator
              </span>
            </h1>

            <p className="text-lg text-slate-600 dark:text-slate-400 font-normal leading-relaxed max-w-2xl">
              Cataloging and synthesizing historical project assets across Audio, Video, Architecture, and Technical Frameworks. Bridging conceptual design with autonomous engineering execution.
            </p>
          </div>

          {/* Quick Drive Scan CTA Banner */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-3xl border border-slate-700 shadow-xl lg:max-w-sm shrink-0">
            <div className="flex items-center gap-2.5 text-blue-400 font-mono text-xs font-bold mb-2">
              <FolderSearch className="w-4 h-4" />
              <span>DRIVE & EBOOK HARVESTER</span>
            </div>
            <h3 className="text-base font-bold mb-2">Scan Server & Phone Storage</h3>
            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              Gather PDFs, Ebooks (.epub), Markdown notes (.md), and master files instantly with AI auto-tagging.
            </p>
            <button
              onClick={() => setActiveTab('scanner')}
              className="w-full py-3 bg-white text-slate-900 hover:bg-slate-100 rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <HardDrive className="w-4 h-4" />
              <span>Launch Drive Scanner</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Pillar Filter Quick Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-4">
          {pillarCards.map((card) => {
            const Icon = card.icon;
            const isSelected = selectedPillar === card.id;
            return (
              <button
                key={card.id}
                onClick={() => setSelectedPillar(card.id)}
                className={`text-left p-4 rounded-xl border transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white shadow-md'
                    : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-white dark:text-slate-900' : 'text-slate-500 dark:text-slate-400'}`} />
                  <span className={`text-xs font-mono px-2 py-0.5 rounded ${isSelected ? 'bg-white/20 dark:bg-slate-900/20 text-white dark:text-slate-900' : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'}`}>
                    {card.count}
                  </span>
                </div>
                <div>
                  <div className="text-xs font-medium uppercase tracking-wider opacity-75 mb-0.5">Pillar</div>
                  <div className="text-sm font-bold truncate">{card.label}</div>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
