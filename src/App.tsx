/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { CATALOG_ITEMS, CatalogItem } from './data/catalog';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogView } from './components/CatalogView';
import { DriveScanner } from './components/DriveScanner';
import { ItemModal } from './components/ItemModal';
import { SovereignFocusModule } from './components/SovereignFocusModule';
import { DealCalculator } from './components/DealCalculator';
import { SynthesisView } from './components/SynthesisView';
import { Footer } from './components/Footer';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState<string>('catalog');
  const [selectedPillar, setSelectedPillar] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [items, setItems] = useState<CatalogItem[]>(CATALOG_ITEMS);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handleImportItem = (newItem: CatalogItem) => {
    setItems((prev) => [newItem, ...prev]);
  };

  const handleExportManifest = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(items, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", "fluidmotiontv_master_index.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col transition-colors selection:bg-slate-900 selection:text-white dark:selection:bg-white dark:selection:text-slate-900">
      
      {/* Top Bar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onExportManifest={handleExportManifest}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'catalog' && (
          <>
            <Hero
              selectedPillar={selectedPillar}
              setSelectedPillar={setSelectedPillar}
              totalCount={items.length}
              setActiveTab={setActiveTab}
            />
            <CatalogView
              items={items}
              selectedPillar={selectedPillar}
              setSelectedPillar={setSelectedPillar}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              onSelectItem={(item) => setSelectedItem(item)}
            />
          </>
        )}

        {activeTab === 'scanner' && (
          <DriveScanner onImportItem={handleImportItem} />
        )}

        {activeTab === 'focus' && <SovereignFocusModule />}
        {activeTab === 'calculator' && <DealCalculator />}
        {activeTab === 'synthesis' && <SynthesisView />}
      </main>

      {/* Asset Modal */}
      <ItemModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      {/* Footer */}
      <Footer />

    </div>
  );
}
