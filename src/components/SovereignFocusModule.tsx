/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Shield, CheckCircle2, Clock } from 'lucide-react';

export function SovereignFocusModule() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState<'deep' | 'shortBreak' | 'longBreak'>('deep');
  const [sessionCount, setSessionCount] = useState(0);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      if (mode === 'deep') {
        setSessionCount((prev) => prev + 1);
      }
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, mode]);

  const switchMode = (newMode: 'deep' | 'shortBreak' | 'longBreak') => {
    setMode(newMode);
    setIsRunning(false);
    if (newMode === 'deep') setTimeLeft(25 * 60);
    if (newMode === 'shortBreak') setTimeLeft(5 * 60);
    if (newMode === 'longBreak') setTimeLeft(15 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress =
    mode === 'deep'
      ? ((25 * 60 - timeLeft) / (25 * 60)) * 100
      : mode === 'shortBreak'
      ? ((5 * 60 - timeLeft) / (5 * 60)) * 100
      : ((15 * 60 - timeLeft) / (15 * 60)) * 100;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm">
        
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Productivity & Psychological Focus Framework
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Sovereign Focus Module
            </h2>
          </div>
        </div>

        <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-xl font-normal">
          Structured cognitive protocol combining timeboxing, environmental sensory isolation, and task decomposition to achieve uninterrupted flow states.
        </p>

        {/* Mode Switcher */}
        <div className="flex items-center justify-center gap-2 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-2xl max-w-md mx-auto mb-10">
          <button
            onClick={() => switchMode('deep')}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'deep'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Deep Work (25m)
          </button>
          <button
            onClick={() => switchMode('shortBreak')}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'shortBreak'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Short Break (5m)
          </button>
          <button
            onClick={() => switchMode('longBreak')}
            className={`flex-1 py-2.5 text-xs font-bold rounded-xl transition-all ${
              mode === 'longBreak'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Long Break (15m)
          </button>
        </div>

        {/* Timer Display */}
        <div className="flex flex-col items-center justify-center mb-10">
          <div className="text-6xl sm:text-8xl font-black font-mono tracking-tighter text-slate-900 dark:text-white mb-6">
            {formatTime(timeLeft)}
          </div>

          {/* Progress bar */}
          <div className="w-full max-w-md h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-8">
            <div
              className="h-full bg-emerald-500 transition-all duration-1000"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-2xl font-bold text-sm hover:opacity-90 transition-opacity shadow-md"
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              <span>{isRunning ? 'Pause Session' : 'Start Focus Session'}</span>
            </button>
            <button
              onClick={() => {
                setIsRunning(false);
                switchMode(mode);
              }}
              className="p-4 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              title="Reset Timer"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950">
            <CheckCircle2 className="w-6 h-6 text-emerald-500" />
            <div>
              <div className="text-xs font-mono text-slate-500">Completed Deep Sessions</div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">{sessionCount} Sessions</div>
            </div>
          </div>
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950">
            <Clock className="w-6 h-6 text-blue-500" />
            <div>
              <div className="text-xs font-mono text-slate-500">Total Focus Time</div>
              <div className="text-lg font-bold text-slate-900 dark:text-white">{sessionCount * 25} Minutes</div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
