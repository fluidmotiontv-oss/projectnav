/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = process.env.PORT || 3000;

  app.use(express.json());

  // API Route: Scan server / workspace drives for PDFs, Markdown, Ebooks, and Master Files
  app.post('/api/scan-drives', async (req, res) => {
    try {
      const { scanPath = process.cwd(), includeSimulatedMobile = true } = req.body;
      
      const discoveredFiles: Array<{
        id: string;
        name: string;
        path: string;
        type: 'pdf' | 'markdown' | 'epub' | 'master' | 'archive' | 'audio';
        size: string;
        modified: string;
        source: string;
      }> = [];

      // Recursive scanner function
      function scanDir(dir: string, sourceLabel: string, depth = 0) {
        if (depth > 5) return;
        try {
          if (!fs.existsSync(dir)) return;
          const entries = fs.readdirSync(dir, { withFileTypes: true });
          for (const entry of entries) {
            if (entry.name.startsWith('.') || entry.name === 'node_modules' || entry.name === 'dist') continue;
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
              scanDir(fullPath, sourceLabel, depth + 1);
            } else if (entry.isFile()) {
              const ext = path.extname(entry.name).toLowerCase();
              let type: 'pdf' | 'markdown' | 'epub' | 'master' | 'archive' | 'audio' = 'master';
              
              if (ext === '.pdf') type = 'pdf';
              else if (ext === '.md' || ext === '.markdown') type = 'markdown';
              else if (ext === '.epub' || ext === '.mobi') type = 'epub';
              else if (['.zip', '.tar', '.gz', '.7z'].includes(ext)) type = 'archive';
              else if (['.mp3', '.wav', '.flac', '.m4a'].includes(ext)) type = 'audio';
              else if (['.ts', '.tsx', '.json', '.config.ts', '.py'].includes(ext)) type = 'master';
              else continue;

              const stats = fs.statSync(fullPath);
              const sizeKB = (stats.size / 1024).toFixed(1) + ' KB';
              
              discoveredFiles.push({
                id: Math.random().toString(36).substring(2, 9),
                name: entry.name,
                path: fullPath,
                type,
                size: stats.size > 1024 * 1024 ? (stats.size / (1024 * 1024)).toFixed(1) + ' MB' : sizeKB,
                modified: stats.mtime.toLocaleDateString(),
                source: sourceLabel
              });
            }
          }
        } catch (err) {
          // ignore permission errors
        }
      }

      scanDir(process.cwd(), 'Server Workspace (/app)');

      if (includeSimulatedMobile) {
        const simulatedItems = [
          {
            id: 'mob-1',
            name: 'FluidmotionTV_Sovereign_Manifesto_2026.pdf',
            path: '/storage/emulated/0/Documents/FluidmotionTV/Manifesto_2026.pdf',
            type: 'pdf' as const,
            size: '4.2 MB',
            modified: 'Nov 22, 2026',
            source: 'Phone Sync Storage (Android/iOS)'
          },
          {
            id: 'mob-2',
            name: 'Deep_Work_Neural_Protocols.md',
            path: '/storage/emulated/0/Notes/Deep_Work_Neural_Protocols.md',
            type: 'markdown' as const,
            size: '24.5 KB',
            modified: 'Nov 20, 2026',
            source: 'Phone Sync Storage (Obsidian Vault)'
          },
          {
            id: 'mob-3',
            name: 'Architectural_Acoustics_Handbook.epub',
            path: '/mnt/storage/ebooks/Architectural_Acoustics_Handbook.epub',
            type: 'epub' as const,
            size: '12.8 MB',
            modified: 'Oct 15, 2026',
            source: 'Server External Drive (/mnt/storage)'
          },
          {
            id: 'mob-4',
            name: 'Master_Audio_Stems_Dubai_2026.zip',
            path: '/mnt/storage/master_audio/Dubai_Stems.zip',
            type: 'archive' as const,
            size: '148.0 MB',
            modified: 'Nov 17, 2026',
            source: 'Server External Drive (/mnt/storage)'
          },
          {
            id: 'mob-5',
            name: 'Grand_Theft_Repo_Game_Design_Doc.md',
            path: '/storage/emulated/0/Projects/GTR9_Design.md',
            type: 'markdown' as const,
            size: '52.1 KB',
            modified: 'Nov 22, 2026',
            source: 'Phone Sync Storage (Obsidian Vault)'
          }
        ];
        discoveredFiles.push(...simulatedItems);
      }

      res.json({
        success: true,
        scannedCount: discoveredFiles.length,
        files: discoveredFiles
      });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  // API Route: AI Auto-Tag & Categorize file using Gemini
  app.post('/api/ai-tag-file', async (req, res) => {
    try {
      const { name, path: filePath, type, source } = req.body;
      
      const prompt = `Analyze this harvested file and provide structured categorization, a short summary, and relevant tags.
File Name: ${name}
File Path: ${filePath}
File Type: ${type}
Storage Source: ${source}

Assign an appropriate pillar category strictly from one of these:
- 'Audio' (for music, audio stems, sound design)
- 'Video' (for visual media, 3D portals, videos, posters)
- 'Architecture' (for design concepts, manifests, ebooks, PDFs, markdown notes)
- 'Technical' (for build scripts, code masters, archives, automation)`;

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              category: {
                type: Type.STRING,
                description: "Category: Audio, Video, Architecture, or Technical"
              },
              summary: {
                type: Type.STRING,
                description: "A concise 1-2 sentence executive summary of the harvested resource."
              },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3 to 5 relevant descriptive tags."
              }
            },
            required: ["category", "summary", "tags"]
          }
        }
      });

      const result = JSON.parse(response.text || "{}");
      res.json({ success: true, ...result });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  });

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });

  app.use(vite.middlewares);

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
