/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Calculator, Check, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export function DealCalculator() {
  const [selectedTier, setSelectedTier] = useState<'creator' | 'pro' | 'enterprise'>('pro');
  const [includeSpatialAddon, setIncludeSpatialAddon] = useState(true);
  const [includeAudioMaster, setIncludeAudioMaster] = useState(false);
  const [teamSeats, setTeamSeats] = useState(3);

  const tierBasePrices = {
    creator: 29,
    pro: 79,
    enterprise: 249
  };

  const basePrice = tierBasePrices[selectedTier];
  const spatialPrice = includeSpatialAddon ? 35 : 0;
  const audioPrice = includeAudioMaster ? 45 : 0;
  const seatMultiplier = selectedTier === 'enterprise' ? teamSeats * 15 : 0;

  const totalPrice = basePrice + spatialPrice + audioPrice + seatMultiplier;

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm">
        
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <Calculator className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              Strategic Commercial Framework
            </span>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              Product Range & Deal Calculator
            </h2>
          </div>
        </div>

        <p className="text-slate-600 dark:text-slate-400 mb-10 max-w-xl font-normal">
          Interactive pricing tier calculator based on Building Product Ranges and Deals. Configure licensing packages, spatial add-ons, and team seat expansions.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Tier Selector */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">Select Base Tier</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { id: 'creator', name: 'Creator', price: 29, desc: 'Solo creators & independent artists' },
                { id: 'pro', name: 'Professional', price: 79, desc: 'Advanced media production teams' },
                { id: 'enterprise', name: 'Sovereign', price: 249, desc: 'Full-scale multi-platform pipelines' }
              ].map((tier) => (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id as any)}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between ${
                    selectedTier === tier.id
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-slate-900 dark:border-white shadow-md'
                      : 'bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold mb-1">{tier.name}</div>
                    <div className={`text-xs opacity-80 mb-4`}>{tier.desc}</div>
                  </div>
                  <div>
                    <div className="text-2xl font-black font-mono">${tier.price}</div>
                    <div className="text-[10px] opacity-75">per month</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Add-ons */}
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 pt-6 mb-3">Modular Add-ons</h3>
            <div className="space-y-3">
              <label className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={includeSpatialAddon}
                    onChange={(e) => setIncludeSpatialAddon(e.target.checked)}
                    className="w-4 h-4 accent-slate-900 dark:accent-white"
                  />
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">3D Spatial Portal Engine License</div>
                    <div className="text-xs text-slate-500">Includes Three.js WebGL portal assets & 60FPS templates</div>
                  </div>
                </div>
                <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">+$35/mo</span>
              </label>

              <label className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 cursor-pointer hover:border-slate-300 dark:hover:border-slate-700 transition-colors">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={includeAudioMaster}
                    onChange={(e) => setIncludeAudioMaster(e.target.checked)}
                    className="w-4 h-4 accent-slate-900 dark:accent-white"
                  />
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">Stem Master & Hydrophonic Archive Access</div>
                    <div className="text-xs text-slate-500">Full uncompressed WAV stems for all FluidmotionTV anthems</div>
                  </div>
                </div>
                <span className="text-sm font-mono font-bold text-slate-900 dark:text-white">+$45/mo</span>
              </label>

              {selectedTier === 'enterprise' && (
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white">Additional Team Seats</div>
                    <div className="text-xs text-slate-500">$15/mo per extra sovereign collaborator</div>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setTeamSeats(Math.max(1, teamSeats - 1))}
                      className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-sm font-mono font-bold w-6 text-center">{teamSeats}</span>
                    <button
                      onClick={() => setTeamSeats(teamSeats + 1)}
                      className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* Pricing Summary Box */}
          <div className="bg-slate-900 text-white p-6 rounded-3xl space-y-6 shadow-lg">
            <div>
              <div className="text-xs font-mono text-purple-400 mb-1">DEAL SUMMARY</div>
              <h4 className="text-xl font-bold">Sovereign Media License</h4>
            </div>

            <div className="space-y-3 py-4 border-y border-slate-800 text-xs text-slate-300">
              <div className="flex justify-between">
                <span>Base Tier ({selectedTier.toUpperCase()})</span>
                <span className="font-mono">${basePrice}/mo</span>
              </div>
              {includeSpatialAddon && (
                <div className="flex justify-between">
                  <span>3D Spatial Portal Engine</span>
                  <span className="font-mono">+$35/mo</span>
                </div>
              )}
              {includeAudioMaster && (
                <div className="flex justify-between">
                  <span>Stem Master Archive</span>
                  <span className="font-mono">+$45/mo</span>
                </div>
              )}
              {selectedTier === 'enterprise' && (
                <div className="flex justify-between">
                  <span>Team Seats ({teamSeats}x)</span>
                  <span className="font-mono">+${teamSeats * 15}/mo</span>
                </div>
              )}
            </div>

            <div>
              <div className="text-xs text-slate-400 mb-1">Total Estimated Investment</div>
              <div className="text-4xl font-black font-mono tracking-tight">${totalPrice}</div>
              <div className="text-[10px] text-slate-400 mt-1">Billed monthly. Cancel anytime with instant artifact preservation.</div>
            </div>

            <button
              onClick={() => alert(`Successfully initialized deal configuration for ${selectedTier.toUpperCase()} tier at $${totalPrice}/mo!`)}
              className="w-full py-3.5 bg-white text-slate-900 hover:bg-slate-100 font-bold rounded-xl text-xs transition-colors flex items-center justify-center gap-2"
            >
              <span>Initialize Contract Deal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
