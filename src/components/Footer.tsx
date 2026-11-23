/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-12 px-6 transition-colors mt-20">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 flex items-center justify-center font-bold text-sm">
            F
          </div>
          <div>
            <span className="text-sm font-bold text-slate-900 dark:text-white">FluidmotionTV</span>
            <p className="text-xs text-slate-500 dark:text-slate-400">Master Index & Project Navigator Archive</p>
          </div>
        </div>

        <div className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-right">
          <p>© {new Date().getFullYear()} FluidmotionTV. All rights reserved.</p>
          <p className="mt-1">Audio · Video · Architecture · Technical Frameworks</p>
        </div>
      </div>
    </footer>
  );
}
