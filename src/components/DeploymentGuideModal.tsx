import React, { useState } from 'react';
import {
  Globe,
  Terminal,
  Server,
  Layers,
  Copy,
  Check,
  X,
  ExternalLink,
  Code2,
  Sparkles,
  Rocket,
  ShieldCheck,
} from 'lucide-react';

interface DeploymentGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeploymentGuideModal: React.FC<DeploymentGuideModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'vercel' | 'netlify' | 'github' | 'local' | 'enhancements'>('vercel');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-950/80 backdrop-blur-xs">
      <div className="relative w-full max-w-3xl max-h-[92vh] flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-5 sm:px-6 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-teal-600 text-white shadow-xs">
              <Rocket className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base text-slate-900 dark:text-white">
                Setup, Deployment & Enhancement Guide
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Step-by-step instructions for hosting on Vercel, Netlify, GitHub Pages, and local environment.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-100/50 dark:bg-slate-950/50 overflow-x-auto p-1 gap-1">
          <button
            onClick={() => setActiveTab('vercel')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'vercel'
                ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ▲ Vercel (Recommended)
          </button>
          <button
            onClick={() => setActiveTab('netlify')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'netlify'
                ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ◈ Netlify
          </button>
          <button
            onClick={() => setActiveTab('github')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'github'
                ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ★ GitHub Pages
          </button>
          <button
            onClick={() => setActiveTab('local')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'local'
                ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            💻 Local Setup
          </button>
          <button
            onClick={() => setActiveTab('enhancements')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              activeTab === 'enhancements'
                ? 'bg-white dark:bg-slate-800 text-teal-600 dark:text-teal-400 shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            ✨ Future Enhancements
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6 overflow-y-auto space-y-4 text-xs text-slate-700 dark:text-slate-300">
          
          {/* Vercel */}
          {activeTab === 'vercel' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Deploying to Vercel (Fastest & Zero Config)
              </h4>
              <p>
                Vercel natively supports Vite + React apps with automatic SSL, fast edge CDN distribution, and continuous deployment from GitHub.
              </p>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">Option 1: Deploy via GitHub (Recommended)</div>
                <ol className="list-decimal pl-4 space-y-1.5 text-slate-600 dark:text-slate-400">
                  <li>Push your repository to GitHub (e.g. <code>https://github.com/BARANI/portfolio</code>).</li>
                  <li>Log in to <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-teal-600 underline">Vercel</a> and click <strong>"Add New" → "Project"</strong>.</li>
                  <li>Import your portfolio repository. Vercel will automatically detect <code>Vite</code> as framework preset.</li>
                  <li>Build Command: <code>npm run build</code>, Output Directory: <code>dist</code>.</li>
                  <li>Click <strong>Deploy</strong>. Your site will be live within ~30 seconds!</li>
                </ol>
              </div>

              <div className="space-y-2 pt-2">
                <div className="font-semibold text-slate-900 dark:text-white">Option 2: Deploy via Vercel CLI</div>
                <div className="relative">
                  <pre className="p-3 bg-slate-900 text-teal-400 rounded-xl font-mono text-[11px]">
{`npm i -g vercel
vercel login
vercel --prod`}
                  </pre>
                  <button
                    onClick={() => handleCopy('npm i -g vercel\nvercel login\nvercel --prod', 'vercel-cli')}
                    className="absolute top-2 right-2 p-1.5 rounded bg-slate-800 text-slate-300 hover:text-white"
                  >
                    {copiedCode === 'vercel-cli' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Netlify */}
          {activeTab === 'netlify' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Deploying to Netlify
              </h4>
              <p>
                Netlify offers continuous deployment with instant cache invalidation and custom headers.
              </p>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">Configuration File (netlify.toml):</div>
                <div className="relative">
                  <pre className="p-3 bg-slate-900 text-teal-400 rounded-xl font-mono text-[11px]">
{`[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200`}
                  </pre>
                  <button
                    onClick={() => handleCopy(`[build]\n  command = "npm run build"\n  publish = "dist"\n\n[[redirects]]\n  from = "/*"\n  to = "/index.html"\n  status = 200`, 'netlify-toml')}
                    className="absolute top-2 right-2 p-1.5 rounded bg-slate-800 text-slate-300 hover:text-white"
                  >
                    {copiedCode === 'netlify-toml' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* GitHub Pages */}
          {activeTab === 'github' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Deploying to GitHub Pages
              </h4>
              <p>
                To deploy to GitHub Pages under <code>https://BARANI.github.io/portfolio/</code>:
              </p>

              <ol className="list-decimal pl-4 space-y-2 text-slate-600 dark:text-slate-400">
                <li>In <code>vite.config.ts</code>, add <code>base: '/portfolio/'</code>.</li>
                <li>Install gh-pages: <code>npm install --save-dev gh-pages</code></li>
                <li>Add deploy script to <code>package.json</code>:
                  <pre className="p-2 bg-slate-900 text-teal-400 rounded mt-1 font-mono text-[10px]">
{`"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}`}
                  </pre>
                </li>
                <li>Run <code>npm run deploy</code>.</li>
              </ol>
            </div>
          )}

          {/* Local Setup */}
          {activeTab === 'local' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Local Development & Build Instructions
              </h4>
              
              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">1. Install Dependencies:</div>
                <pre className="p-2.5 bg-slate-900 text-teal-400 rounded-lg font-mono">npm install</pre>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">2. Start Development Server:</div>
                <pre className="p-2.5 bg-slate-900 text-teal-400 rounded-lg font-mono">npm run dev</pre>
                <p className="text-[11px] text-slate-500">Opens local preview at <code>http://localhost:3000</code> or <code>http://localhost:5173</code>.</p>
              </div>

              <div className="space-y-2">
                <div className="font-semibold text-slate-900 dark:text-white">3. Build for Production:</div>
                <pre className="p-2.5 bg-slate-900 text-teal-400 rounded-lg font-mono">npm run build</pre>
                <p className="text-[11px] text-slate-500">Generates optimized bundles inside the <code>dist/</code> folder.</p>
              </div>
            </div>
          )}

          {/* Future Enhancement Suggestions */}
          {activeTab === 'enhancements' && (
            <div className="space-y-4">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-600" />
                <span>Professional Portfolio Enhancement Suggestions</span>
              </h4>

              <div className="space-y-3">
                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <strong className="text-slate-900 dark:text-white">1. Live Hardware Video Demonstration:</strong>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                    Embed a 30-second video demo or GIF showing the physical Raspberry Pi + Flex sensor prototype responding in real-time.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <strong className="text-slate-900 dark:text-white">2. Direct NPTEL Certificate Verification URLs:</strong>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                    Link directly to the NPTEL / Swayam certificate validation page with Baranidharan's candidate roll number.
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                  <strong className="text-slate-900 dark:text-white">3. Interactive Blog & Technical Case Studies:</strong>
                  <p className="text-slate-600 dark:text-slate-400 mt-0.5">
                    Add markdown-based case studies detailing how the MPU-6050 accelerometer digital low-pass filters were calibrated in Python.
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 dark:bg-slate-800/80 border-t border-slate-200 dark:border-slate-700 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-xs"
          >
            Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
