/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { HardDrive, Search, FileText, BookOpen, FileCode, Archive, Disc, Download, Check, RefreshCw, FolderSearch, Sparkles, Wand2 } from 'lucide-react';
import { CatalogItem } from '../data/catalog';

interface DriveScannerProps {
  onImportItem: (item: CatalogItem) => void;
}

interface ScannedFile {
  id: string;
  name: string;
  path: string;
  type: 'pdf' | 'markdown' | 'epub' | 'master' | 'archive' | 'audio';
  size: string;
  modified: string;
  source: string;
  aiCategory?: string;
  aiSummary?: string;
  aiTags?: string[];
  isTagging?: boolean;
}

export function DriveScanner({ onImportItem }: DriveScannerProps) {
  const [scanning, setScanning] = useState(false);
  const [scannedFiles, setScannedFiles] = useState<ScannedFile[]>([]);
  const [hasScanned, setHasScanned] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [importedIds, setImportedIds] = useState<Record<string, boolean>>({});
  const [isBulkTagging, setIsBulkTagging] = useState(false);

  const handleScanDrives = async () => {
    setScanning(true);
    try {
      const res = await fetch('/api/scan-drives', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ includeSimulatedMobile: true })
      });
      const data = await res.json();
      if (data.success) {
        setScannedFiles(data.files);
        setHasScanned(true);
      }
    } catch (err) {
      console.error('Failed to scan drives:', err);
    } finally {
      setScanning(false);
    }
  };

  const handleAiTagFile = async (fileId: string) => {
    setScannedFiles(prev => prev.map(f => f.id === fileId ? { ...f, isTagging: true } : f));
    try {
      const file = scannedFiles.find(f => f.id === fileId);
      if (!file) return;

      const res = await fetch('/api/ai-tag-file', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: file.name,
          path: file.path,
          type: file.type,
          source: file.source
        })
      });
      const data = await res.json();
      if (data.success) {
        setScannedFiles(prev => prev.map(f => f.id === fileId ? {
          ...f,
          aiCategory: data.category,
          aiSummary: data.summary,
          aiTags: data.tags,
          isTagging: false
        } : f));
      }
    } catch (err) {
      console.error('AI tag failed:', err);
      setScannedFiles(prev => prev.map(f => f.id === fileId ? { ...f, isTagging: false } : f));
    }
  };

  const handleBulkAiTag = async () => {
    setIsBulkTagging(true);
    for (const file of scannedFiles) {
      if (!file.aiCategory) {
        await handleAiTagFile(file.id);
      }
    }
    setIsBulkTagging(false);
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'pdf':
        return <FileText className="w-4 h-4 text-rose-500" />;
      case 'epub':
        return <BookOpen className="w-4 h-4 text-emerald-500" />;
      case 'markdown':
        return <FileCode className="w-4 h-4 text-blue-500" />;
      case 'archive':
        return <Archive className="w-4 h-4 text-amber-500" />;
      case 'audio':
        return <Disc className="w-4 h-4 text-purple-500" />;
      default:
        return <HardDrive className="w-4 h-4 text-slate-500" />;
    }
  };

  const handleImport = (file: ScannedFile) => {
    const pillarMapping: Record<string, 'audio' | 'video' | 'architecture' | 'technical'> = {
      'Audio': 'audio',
      'Video': 'video',
      'Architecture': 'architecture',
      'Technical': 'technical'
    };

    const resolvedPillar = file.aiCategory && pillarMapping[file.aiCategory] ? pillarMapping[file.aiCategory] : 'architecture';

    const newItem: CatalogItem = {
      id: `imported-${file.id}`,
      title: file.name.replace(/\.[^/.]+$/, "").replace(/[_]/g, " "),
      pillar: resolvedPillar,
      pillarLabel: file.aiCategory ? `AI Tagged: ${file.aiCategory}` : 'Scanned Harvester Asset',
      date: file.modified,
      summary: file.aiSummary || `Discovered from ${file.source} at ${file.path}. File size: ${file.size}.`,
      details: `Discovered via Server & Phone Drive Scanner. Full file path: ${file.path}. Storage source: ${file.source}.`,
      tags: file.aiTags || [file.type, 'Scanned', 'Harvester'],
    };
    onImportItem(newItem);
    setImportedIds((prev) => ({ ...prev, [file.id]: true }));
  };

  const filteredFiles = scannedFiles.filter((f) => {
    const matchesType = filterType === 'all' || f.type === filterType || (filterType === 'aitagged' && f.aiCategory);
    const matchesSearch = f.name.toLowerCase().includes(searchQuery.toLowerCase()) || f.path.toLowerCase().includes(searchQuery.toLowerCase()) || (f.aiCategory && f.aiCategory.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 sm:p-12 shadow-sm">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div>
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-xs font-mono w-fit mb-3">
              <FolderSearch className="w-3.5 h-3.5" />
              SERVER & PHONE DRIVE HARVESTER WITH AI AUTO-TAGGER
            </div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
              Drive Resource & Ebook Harvester
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-xl">
              Scan all connected server volumes, phone sync storage, and external drives for PDFs, Ebooks (.epub), Markdown notes (.md), and master project files. Use Gemini AI to auto-tag and categorize files.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {hasScanned && (
              <button
                onClick={handleBulkAiTag}
                disabled={isBulkTagging}
                className="flex items-center gap-2 px-5 py-3.5 bg-purple-600 hover:bg-purple-500 text-white rounded-2xl font-bold text-xs transition-all shadow-md disabled:opacity-50"
              >
                <Wand2 className={`w-4 h-4 ${isBulkTagging ? 'animate-spin' : ''}`} />
                <span>{isBulkTagging ? 'AI Analyzing Files...' : '🤖 AI Auto-Tag All'}</span>
              </button>
            )}
            <button
              onClick={handleScanDrives}
              disabled={scanning}
              className="flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-2xl font-bold text-xs hover:opacity-90 transition-opacity disabled:opacity-50 shadow-md"
            >
              {scanning ? <RefreshCw className="w-4 h-4 animate-spin" /> : <HardDrive className="w-4 h-4" />}
              <span>{scanning ? 'Scanning Drives...' : 'Scan All Drives'}</span>
            </button>
          </div>
        </div>

        {/* Scan Results View */}
        {hasScanned && (
          <div className="space-y-6 pt-6 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
            
            {/* Filter & Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-950 rounded-xl">
                {[
                  { id: 'all', label: 'All Files' },
                  { id: 'pdf', label: 'PDFs' },
                  { id: 'epub', label: 'Ebooks' },
                  { id: 'markdown', label: 'Markdown' },
                  { id: 'aitagged', label: '✨ AI Tagged' }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setFilterType(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                      filterType === tab.id
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Filter harvested files..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 rounded-lg border border-transparent focus:border-slate-300 dark:focus:border-slate-700 outline-none"
                />
              </div>
            </div>

            {/* Discovered Files Table */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-50 dark:bg-slate-950">
              <div className="px-4 py-3 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-mono text-slate-500">
                <span>Discovered Resources ({filteredFiles.length})</span>
                <span>Actions & AI Tags</span>
              </div>

              <div className="divide-y divide-slate-200 dark:divide-slate-800/60 max-h-[550px] overflow-y-auto">
                {filteredFiles.length === 0 ? (
                  <div className="p-8 text-center text-sm text-slate-500">No files match the selected filter.</div>
                ) : (
                  filteredFiles.map((file) => {
                    const isImported = importedIds[file.id];
                    return (
                      <div key={file.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-100/60 dark:hover:bg-slate-900/60 transition-colors">
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shrink-0 mt-0.5">
                            {getFileIcon(file.type)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="text-sm font-bold text-slate-900 dark:text-white truncate">{file.name}</h4>
                              {file.aiCategory && (
                                <span className="px-2 py-0.5 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] font-mono font-bold">
                                  {file.aiCategory}
                                </span>
                              )}
                            </div>
                            <p className="text-xs font-mono text-slate-500 truncate mt-0.5">{file.path}</p>
                            
                            {file.aiSummary ? (
                              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 italic">
                                "{file.aiSummary}"
                              </p>
                            ) : (
                              <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-1">
                                <span>Source: {file.source}</span>
                                <span>·</span>
                                <span>{file.size}</span>
                                <span>·</span>
                                <span>Modified: {file.modified}</span>
                              </div>
                            )}

                            {file.aiTags && file.aiTags.length > 0 && (
                              <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                                {file.aiTags.map((t, idx) => (
                                  <span key={idx} className="text-[10px] font-mono px-2 py-0.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded">
                                    #{t}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                          {!file.aiCategory ? (
                            <button
                              onClick={() => handleAiTagFile(file.id)}
                              disabled={file.isTagging}
                              className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-300 border border-purple-200 dark:border-purple-800 hover:bg-purple-100 transition-colors disabled:opacity-50"
                            >
                              <Wand2 className={`w-3.5 h-3.5 ${file.isTagging ? 'animate-spin' : ''}`} />
                              <span>{file.isTagging ? 'Analyzing...' : 'AI Tag'}</span>
                            </button>
                          ) : null}

                          <button
                            onClick={() => handleImport(file)}
                            disabled={isImported}
                            className={`flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl transition-all ${
                              isImported
                                ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 cursor-default'
                                : 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 hover:opacity-90'
                            }`}
                          >
                            {isImported ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                            <span>{isImported ? 'Imported' : 'Import Asset'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

          </div>
        )}

        {!hasScanned && !scanning && (
          <div className="text-center py-16 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800">
            <HardDrive className="w-12 h-12 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Ready to Scan Server & Phone Storage</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-4 max-w-md mx-auto">
              Click the button above to traverse connected server disks, phone sync folders, and local storage for ebooks, PDFs, markdown files, and master assets.
            </p>
            <button
              onClick={handleScanDrives}
              className="px-5 py-2.5 text-xs font-semibold bg-slate-900 text-white dark:bg-white dark:text-slate-900 rounded-xl"
            >
              Start Drive Scan Now
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
