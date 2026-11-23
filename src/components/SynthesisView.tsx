/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { STRATEGIC_INTERDEPENDENCIES } from '../data/catalog';
import { Cpu, Disc, Video, Terminal, ArrowRight, Layers, Sparkles } from 'lucide-react';

export function SynthesisView() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm">
        
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Systemic Workflow Architecture
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Strategic Interdependencies & Synthesis
            </h2>
          </div>
        </div>

        <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-2xl font-normal">
          How conceptual architecture translates into audio-visual media production and automated technical build pipelines within FluidmotionTV.
        </p>

        {/* Workflow Pipeline Flow */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center font-bold mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Architecture & Conceptual Design
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Foundational master documents (*Digital Core Bio, Document Origin*) establishing narrative DNA and brand taxonomy.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
              Source DNA & Manifesto
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 flex items-center justify-center font-bold mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Audio & Video Production
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Translation into immersive sonic anthems (*Into Motion Anthem*) and 3D spatial portals (*Fluid Motion TV 3D Portal*).
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-purple-600 dark:text-purple-400 font-semibold">
              Sonic & Spatial Media
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-600 flex items-center justify-center font-bold mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                Technical Frameworks & Pipelines
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Automated build pipelines (*Python FFmpeg Visualizers, Android APK Compilation, EDL Dashboards*) distributing assets at scale.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-xs font-mono text-blue-600 dark:text-blue-400 font-semibold">
              Autonomous Distribution
            </div>
          </div>

        </div>

        {/* Detailed Interdependencies List */}
        <div className="space-y-4">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">Core Interdependency Pillars</h3>
          
          {STRATEGIC_INTERDEPENDENCIES.map((item, idx) => (
            <div key={idx} className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 flex items-center justify-center font-bold text-xs shrink-0">
                  {idx + 1}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </div>
              <span className="text-xs font-mono px-3 py-1 bg-slate-200/60 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-lg shrink-0">
                SYNTHESIS_ACTIVE
              </span>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
