import React from 'react';
import { ArrowUp, Heart, Github, Linkedin, Mail, Phone, MapPin, Sparkles, FileText } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FooterProps {
  onOpenAtsResume: () => void;
  onOpenDeploymentGuide: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAtsResume,
  onOpenDeploymentGuide,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-teal-600 dark:bg-teal-500 text-white flex items-center justify-center font-mono font-bold text-xs">
                B
              </div>
              <span className="font-extrabold text-base text-slate-900 dark:text-white">
                {personalInfo.name}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md leading-relaxed">
              Electronics & Communication Engineer (8.9 CGPA, 2026 Batch) from Nehru Institute of Engineering and Technology. Building intelligent cyber-physical IoT platforms and modern full-stack web applications.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a
                href={personalInfo.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:text-teal-600 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:text-teal-600 transition-colors"
                title="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:text-teal-600 transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-2">
            <div className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Navigation
            </div>
            <ul className="space-y-1.5">
              <li><a href="#about" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">About Me</a></li>
              <li><a href="#skills" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Technical Skills</a></li>
              <li><a href="#projects" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Projects & Innovations</a></li>
              <li><a href="#experience" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Internship & Education</a></li>
              <li><a href="#certifications" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">NPTEL Certifications</a></li>
              <li><a href="#contact" className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors">Get In Touch</a></li>
            </ul>
          </div>

          {/* Col 3: Recruiter & ATS Resources */}
          <div className="space-y-2">
            <div className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
              Recruiter Resources
            </div>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={onOpenAtsResume}
                  className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-1.5 text-left"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Download / Print ATS Resume</span>
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenDeploymentGuide}
                  className="hover:text-teal-600 dark:hover:text-teal-400 transition-colors flex items-center gap-1.5 text-left"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Deployment & Setup Guide</span>
                </button>
              </li>
              <li className="pt-2 text-[11px] text-slate-500 font-mono">
                Location: Pollachi, Tamil Nadu
              </li>
              <li className="text-[11px] text-slate-500 font-mono">
                Phone: {personalInfo.phoneDisplay}
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {personalInfo.name}. All rights reserved. Designed for ATS parsing & modern web performance.
          </p>

          <button
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-teal-50 dark:hover:bg-teal-950 text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 transition-all text-xs font-semibold"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
