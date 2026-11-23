/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CatalogItem } from '../data/catalog';
import { X, Disc, Video, Cpu, Terminal, Play, Pause, Copy, Check, Sparkles, ExternalLink } from 'lucide-react';

interface ItemModalProps {
  item: CatalogItem | null;
  onClose: () => void;
}

export function ItemModal({ item, onClose }: ItemModalProps) {
  if (!item) return null;

  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeSimulationTab, setActiveSimulationTab] = useState<'overview' | 'simulate'>('overview');

  const handleCopy = () => {
    navigator.clipboard.writeText(`${item.title} - ${item.summary} (${item.date})`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getPillarIcon = (pillar: string) => {
    switch (pillar) {
      case 'audio':
        return <Disc className="w-5 h-5 text-purple-500" />;
      case 'video':
        return <Video className="w-5 h-5 text-blue-500" />;
      case 'architecture':
        return <Cpu className="w-5 h-5 text-emerald-500" />;
      case 'technical':
        return <Terminal className="w-5 h-5 text-amber-500" />;
      default:
        return <Sparkles className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
              {getPillarIcon(item.pillar)}
            </div>
            <div>
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                {item.pillarLabel}
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                {item.title}
              </h2>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex items-center gap-2 px-6 pt-3 bg-slate-50 dark:bg-slate-950/50 border-b border-slate-200 dark:border-slate-800">
          <button
            onClick={() => setActiveSimulationTab('overview')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all ${
              activeSimulationTab === 'overview'
                ? 'border-slate-900 dark:border-white text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            Project Overview & Details
          </button>
          <button
            onClick={() => setActiveSimulationTab('simulate')}
            className={`px-4 py-2 text-xs font-semibold border-b-2 transition-all flex items-center gap-1.5 ${
              activeSimulationTab === 'simulate'
                ? 'border-slate-900 dark:border-white text-slate-900 dark:text-white'
                : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-500" />
            <span>Interactive Sandbox / Simulation</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {activeSimulationTab === 'overview' ? (
            <>
              {/* Metadata strip */}
              <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-slate-400 pb-4 border-b border-slate-100 dark:border-slate-800">
                <span>Created: {item.date}</span>
                <span aria-hidden="true">·</span>
                <span>ID: {item.id}</span>
                {item.featured && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">Featured Asset</span>
                  </>
                )}
              </div>

              {/* Summary & Details */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Executive Summary</h4>
                <p className="text-base text-slate-800 dark:text-slate-200 font-medium leading-relaxed mb-4">
                  {item.summary}
                </p>

                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Technical & Conceptual Specifications</h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.details}
                </p>
              </div>

              {/* Tags */}
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">Associated Tags</h4>
                <div className="flex flex-wrap gap-2">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-lg font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="space-y-6 py-2">
              {item.pillar === 'audio' && (
                <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col items-center text-center shadow-lg">
                  <div className="w-16 h-16 rounded-full bg-purple-600/30 flex items-center justify-center mb-4 border border-purple-500/50">
                    <Disc className="w-8 h-8 text-purple-400 animate-spin-slow" />
                  </div>
                  <h3 className="text-lg font-bold mb-1">{item.title}</h3>
                  <p className="text-xs font-mono text-purple-300 mb-6">
                    {item.audioPreview?.genre} · {item.audioPreview?.bpm} BPM
                  </p>

                  {/* Simulated Audio Waveform Visualizer */}
                  <div className="flex items-center gap-1 h-12 w-full max-w-sm justify-center mb-6">
                    {[40, 70, 30, 90, 60, 100, 45, 80, 60, 35, 85, 95, 50, 75, 40, 60].map((h, i) => (
                      <div
                        key={i}
                        className={`w-1.5 rounded-full transition-all duration-300 ${isPlaying ? 'bg-purple-400 animate-pulse' : 'bg-slate-700'}`}
                        style={{ height: isPlaying ? `${Math.max(15, (h * Math.random() + 20))}px` : `${h * 0.3}px` }}
                      ></div>
                    ))}
                  </div>

                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-bold transition-all shadow-md"
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isPlaying ? 'Pause Audio Preview' : 'Play Simulated Audio Track'}</span>
                  </button>
                </div>
              )}

              {item.pillar === 'video' && (
                <div className="bg-slate-950 text-white p-6 rounded-2xl flex flex-col items-center text-center border border-slate-800">
                  <div className="w-full aspect-video rounded-xl bg-gradient-to-br from-blue-900/40 via-slate-900 to-slate-950 flex flex-col items-center justify-center relative overflow-hidden mb-4 border border-blue-500/30">
                    <Video className="w-12 h-12 text-blue-400 mb-2 animate-bounce" />
                    <span className="text-sm font-bold">{item.title}</span>
                    <span className="text-xs font-mono text-blue-300 mt-1">
                      {item.visualPreview?.resolution} · {item.visualPreview?.fps} FPS ({item.visualPreview?.aspectRatio})
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-4">
                    WebGL / Three.js spatial viewport preview simulation active. Renders realtime vertex shaders and lighting passes.
                  </p>
                  <button
                    onClick={() => alert(`Launching 3D spatial viewport for ${item.title}`)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Launch Fullscreen 3D Portal</span>
                  </button>
                </div>
              )}

              {(item.pillar === 'architecture' || item.pillar === 'technical') && (
                <div className="bg-slate-900 text-slate-200 p-6 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-emerald-400 font-bold">SYSTEM SPECIFICATION / SCRIPT</span>
                    <span className="text-xs font-mono text-slate-400">{item.date}</span>
                  </div>
                  <pre className="p-4 bg-slate-950 rounded-xl text-xs font-mono text-slate-300 overflow-x-auto border border-slate-800/80">
                    {`# FluidmotionTV Sovereign Asset Protocol
ASSET_ID: ${item.id}
TITLE: "${item.title}"
PILLAR: "${item.pillar.toUpperCase()}"
SUMMARY: "${item.summary}"
METADATA_STATUS: VERIFIED_IMMUTABLE
CORE_THEME: ${item.tags.join(', ')}`}
                  </pre>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-slate-400">Ready for autonomous deployment or pipeline ingestion.</span>
                    <button
                      onClick={handleCopy}
                      className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold transition-colors"
                    >
                      {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? 'Copied to Clipboard' : 'Copy Manifest Record'}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>FluidmotionTV Archive Record</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-lg hover:opacity-90 transition-opacity"
          >
            Close Navigator
          </button>
        </div>

      </div>
    </div>
  );
}
