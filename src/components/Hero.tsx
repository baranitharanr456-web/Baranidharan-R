import React, { useState } from 'react';
import {
  ArrowDown,
  FileText,
  Mail,
  Phone,
  Linkedin,
  Github,
  MapPin,
  Sparkles,
  ExternalLink,
  Award,
  GraduationCap,
  Briefcase,
  Terminal,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroProps {
  onOpenAtsResume: () => void;
  onOpenRecruiterMatch: () => void;
  onOpenDeploymentGuide: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenAtsResume,
  onOpenRecruiterMatch,
  onOpenDeploymentGuide,
}) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center bg-grid-pattern overflow-hidden"
    >
      {/* Background ambient lighting accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-teal-500/10 dark:bg-teal-500/15 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-emerald-500/10 dark:bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
          
          {/* Left Column: Core Value Proposition & CTAs */}
          <div className="w-full lg:w-7/12 text-left space-y-6">
            
            {/* Status pill & availability badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/70 border border-teal-200 dark:border-teal-800 text-teal-800 dark:text-teal-300 text-xs font-semibold shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
              </span>
              <span>Available for Full-Time Roles & Internships · 2026 Batch</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                Hi, I'm <span className="text-teal-600 dark:text-teal-400">{personalInfo.name}</span>
              </h1>
              <p className="text-xl sm:text-2xl font-semibold text-slate-700 dark:text-slate-300">
                {personalInfo.title}
              </p>
            </div>

            {/* Impact Tagline & Bio */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed">
              Electronics & Communication Engineering scholar (<strong>8.9 CGPA</strong>) combining modern full-stack web architectures with intelligent <strong>IoT edge computing</strong> and <strong>machine learning</strong>. Dedicated to building reliable, accessible, and high-impact digital systems.
            </p>

            {/* Quick Badges / Meta Info */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium pt-1">
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700">
                <GraduationCap className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>NIET · B.E. ECE (8.9 CGPA)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700">
                <Briefcase className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Ex-Intern at Ediglobe</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700">
                <Award className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>NPTEL IoT & Industry 4.0</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700">
                <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Pollachi, Tamil Nadu</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-600 text-white font-semibold text-sm shadow-xs transition-colors inline-flex items-center gap-2"
              >
                <span>View My Projects</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <button
                onClick={onOpenAtsResume}
                className="px-5 py-2.5 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 font-semibold text-sm border border-slate-300 dark:border-slate-700 hover:border-teal-500 dark:hover:border-teal-500 shadow-xs transition-colors inline-flex items-center gap-2 group"
              >
                <FileText className="w-4 h-4 text-teal-600 group-hover:scale-110 transition-transform" />
                <span>ATS Resume (Print / PDF)</span>
              </button>

              <button
                onClick={onOpenRecruiterMatch}
                className="px-4 py-2.5 rounded-lg bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 font-semibold text-sm border border-teal-200 dark:border-teal-800 hover:bg-teal-100/80 dark:hover:bg-teal-900/60 transition-colors inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                <span>Recruiter Fit Score</span>
              </button>
            </div>

            {/* Social Links & Quick Contact Row */}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Direct Channels:
              </span>

              <button
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded transition-colors"
                title="Click to copy email address"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{personalInfo.email}</span>
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3 h-3 text-slate-400" />
                )}
              </button>

              <a
                href={`tel:${personalInfo.phone}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded transition-colors"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{personalInfo.phoneDisplay}</span>
              </a>

              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>

              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 bg-slate-100 dark:bg-slate-800/80 px-2.5 py-1 rounded transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
                <ExternalLink className="w-3 h-3 opacity-60" />
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Developer Profile & Terminal Card */}
          <div className="w-full lg:w-5/12">
            <div className="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
              
              {/* Terminal header */}
              <div className="flex items-center justify-between px-4 py-3 bg-slate-100 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700/80">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <Terminal className="w-3 h-3" />
                    barani@dev-environment:~$
                  </span>
                </div>
                <span className="text-[11px] font-mono font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                  status: active
                </span>
              </div>

              {/* Terminal content */}
              <div className="p-5 font-mono text-xs text-slate-700 dark:text-slate-300 space-y-3">
                <div>
                  <span className="text-teal-600 dark:text-teal-400 font-bold">$</span>{' '}
                  <span className="text-indigo-600 dark:text-indigo-400">node</span> inspect-candidate.js
                </div>

                <div className="p-3.5 rounded-lg bg-slate-50 dark:bg-slate-950/60 border border-slate-200/60 dark:border-slate-800 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-500">engineer:</span>
                    <span className="text-teal-600 dark:text-teal-400 font-bold font-sans">{personalInfo.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">specialization:</span>
                    <span className="text-slate-800 dark:text-slate-200 font-sans">Full-Stack & IoT Systems</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">education:</span>
                    <span className="text-slate-800 dark:text-slate-200 font-sans">B.E. ECE (2026 Batch)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">cgpa:</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">8.9 / 10.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">core_languages:</span>
                    <span className="text-slate-800 dark:text-slate-200">["Python", "JavaScript", "C", "SQL"]</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">iot_hardware:</span>
                    <span className="text-slate-800 dark:text-slate-200">["Raspberry Pi", "Sensors", "Industry 4.0"]</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">experience:</span>
                    <span className="text-slate-800 dark:text-slate-200 font-sans">Ediglobe Software Intern</span>
                  </div>
                </div>

                {/* Key Metric Highlights */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <div className="p-2.5 rounded-lg bg-teal-50/60 dark:bg-teal-950/30 border border-teal-100 dark:border-teal-900/60">
                    <div className="text-xs text-teal-800 dark:text-teal-300 font-semibold">Verified NPTEL</div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">IoT & Industrial 4.0</div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/60">
                    <div className="text-xs text-indigo-800 dark:text-indigo-300 font-semibold">ATS Compatibility</div>
                    <div className="text-[11px] text-slate-600 dark:text-slate-400">98%+ Keyword Match</div>
                  </div>
                </div>

                {/* Deployment & Setup guide link */}
                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={onOpenDeploymentGuide}
                    className="text-xs text-slate-500 hover:text-teal-600 dark:hover:text-teal-400 underline underline-offset-2 inline-flex items-center gap-1 font-sans"
                  >
                    <span>View Deployment & Setup Guide</span>
                  </button>
                  <span className="text-[10px] text-slate-400 font-sans">Vercel / Netlify / GH Pages</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
