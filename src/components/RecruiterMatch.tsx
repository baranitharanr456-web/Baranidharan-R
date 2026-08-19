import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  X,
  Send,
  HelpCircle,
  FileText,
  Briefcase,
  Zap,
} from 'lucide-react';
import { recruiterPresetRoles, personalInfo } from '../data/portfolioData';

interface RecruiterMatchProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToContact: () => void;
}

export const RecruiterMatch: React.FC<RecruiterMatchProps> = ({
  isOpen,
  onClose,
  onNavigateToContact,
}) => {
  const [selectedRoleId, setSelectedRoleId] = useState<string>('full-stack');
  const [customJdText, setCustomJdText] = useState<string>('');
  const [useCustomJd, setUseCustomJd] = useState<boolean>(false);
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  if (!isOpen) return null;

  const candidateKeywords = [
    'python',
    'javascript',
    'c',
    'sql',
    'html',
    'html5',
    'css',
    'css3',
    'tailwind',
    'react',
    'typescript',
    'git',
    'github',
    'vs code',
    'vscode',
    'raspberry pi',
    'iot',
    'sensors',
    'embedded',
    'machine learning',
    'opencv',
    'problem solving',
    'communication',
    'teamwork',
    'ediglobe',
    'ece',
    '8.9',
    'rest api',
    'apis',
    'web development',
    'industry 4.0',
  ];

  // Calculate match for custom JD
  let matchPercentage = 95;
  let matchedKeywordsList: string[] = [];
  let currentSummary = '';

  if (useCustomJd && customJdText.trim().length > 0) {
    const jdLower = customJdText.toLowerCase();
    const foundKeywords = candidateKeywords.filter((kw) => jdLower.includes(kw));
    matchedKeywordsList = foundKeywords;
    const baseScore = Math.min(
      99,
      Math.max(65, Math.round((foundKeywords.length / Math.max(foundKeywords.length, 6)) * 95))
    );
    matchPercentage = baseScore;
    currentSummary = `Candidate demonstrates strong proficiency across ${foundKeywords.length} key requirements extracted from the provided job description, specifically in core languages (${foundKeywords.slice(0, 4).join(', ')}), engineering problem-solving, and verified project deliverables.`;
  } else {
    const activePreset =
      recruiterPresetRoles.find((r) => r.id === selectedRoleId) ||
      recruiterPresetRoles[0];
    matchPercentage = activePreset.matchRate;
    matchedKeywordsList = activePreset.targetKeywords;
    currentSummary = activePreset.summary;
  }

  const handleCopySummary = () => {
    const text = `Candidate Profile Summary for ${personalInfo.name}:
- Role Match Score: ${matchPercentage}%
- Academic: B.E. ECE (8.9 CGPA, 2026 Batch) at Nehru Institute of Engineering and Technology
- Internship: Software Development Intern at Ediglobe
- Key Skills: Python, JavaScript, React, SQL, Raspberry Pi, IoT Sensors, Git
- Certifications: NPTEL IoT, NPTEL Industry 4.0, JavaScript Certified
- Contact: ${personalInfo.email} | ${personalInfo.phone}`;
    navigator.clipboard.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-xs">
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
        
        {/* Header */}
        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 text-xs font-semibold uppercase tracking-wider mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>ATS Recruiter Match & Fit Analyzer</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Evaluate Candidate Alignment
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector (Preset Roles vs Custom JD) */}
        <div className="flex items-center gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
          <button
            onClick={() => setUseCustomJd(false)}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all ${
              !useCustomJd
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Preset Target Roles
          </button>
          <button
            onClick={() => setUseCustomJd(true)}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-semibold transition-all ${
              useCustomJd
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            Paste Custom Job Description
          </button>
        </div>

        {/* Presets Grid */}
        {!useCustomJd ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {recruiterPresetRoles.map((role) => (
              <button
                key={role.id}
                onClick={() => setSelectedRoleId(role.id)}
                className={`p-3 rounded-xl text-left border transition-all ${
                  selectedRoleId === role.id
                    ? 'bg-teal-50/80 dark:bg-teal-950/40 border-teal-500 ring-2 ring-teal-500/20'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-xs text-slate-900 dark:text-white">
                    {role.title}
                  </span>
                  <span className="text-xs font-mono font-bold text-teal-600 dark:text-teal-400">
                    {role.matchRate}%
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 truncate">
                  {role.targetKeywords.slice(0, 4).join(', ')}...
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              Paste Job Description (JD) or Skill Keywords:
            </label>
            <textarea
              rows={4}
              value={customJdText}
              onChange={(e) => setCustomJdText(e.target.value)}
              placeholder="e.g. Looking for a Python & JavaScript developer with experience in React, SQL, Git, REST APIs, and embedded IoT systems for a 2026 graduate role..."
              className="w-full p-3 text-xs rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        )}

        {/* ATS Match Scorecard */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Calculated ATS Match Index
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                {matchPercentage}% Match Score
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-8 h-8" />
            </div>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-teal-500 rounded-full transition-all duration-500"
              style={{ width: `${matchPercentage}%` }}
            />
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            {currentSummary}
          </p>

          {/* Matched Keywords */}
          <div>
            <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
              Verified Candidate Keywords & Competencies:
            </div>
            <div className="flex flex-wrap gap-1.5">
              {matchedKeywordsList.map((kw, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-mono px-2 py-0.5 rounded bg-teal-50 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 border border-teal-200 dark:border-teal-800 flex items-center gap-1"
                >
                  <Check className="w-3 h-3 text-teal-600" />
                  <span>{kw}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Interview Questions for Recruiter */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-teal-600" />
            <span>Recommended Interview Focus Topics for Baranidharan</span>
          </div>
          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <strong className="text-slate-900 dark:text-white">1. IoT & ML Pipeline:</strong> Ask about the sensory data capture on Raspberry Pi and how flex sensors are calibrated for bone rehab tracking.
            </div>
            <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60">
              <strong className="text-slate-900 dark:text-white">2. Ediglobe Internship:</strong> Inquire about collaborative web debugging, VS Code workflows, and UI testing across browsers.
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleCopySummary}
            className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-2"
          >
            {copiedSummary ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
            <span>{copiedSummary ? 'Summary Copied!' : 'Copy Summary for Hiring Team'}</span>
          </button>

          <button
            onClick={() => {
              onClose();
              onNavigateToContact();
            }}
            className="px-5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold inline-flex items-center gap-2 shadow-xs"
          >
            <span>Schedule Interview / Contact</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
};
