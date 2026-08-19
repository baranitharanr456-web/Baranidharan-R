import React, { useState } from 'react';
import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  Building,
  Award,
  BookOpen,
} from 'lucide-react';
import { educationData, experienceData } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'experience' | 'education'>('all');

  return (
    <section id="experience" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-semibold uppercase tracking-wider border border-teal-200 dark:border-teal-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Trajectory & Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Experience & Academic Foundation
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Practical software internship experience paired with strong academic distinction in Electronics and Communication Engineering.
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex justify-center mb-12">
          <div className="p-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 inline-flex gap-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-teal-600 dark:bg-teal-500 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              All Milestones
            </button>
            <button
              onClick={() => setActiveTab('experience')}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'experience'
                  ? 'bg-teal-600 dark:bg-teal-500 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              <span>Internship</span>
            </button>
            <button
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'education'
                  ? 'bg-teal-600 dark:bg-teal-500 text-white'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education</span>
            </button>
          </div>
        </div>

        {/* Timeline Container */}
        <div className="max-w-4xl mx-auto space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:-translate-x-px before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
          
          {/* Experience Item: Ediglobe Internship */}
          {(activeTab === 'all' || activeTab === 'experience') &&
            experienceData.map((exp) => (
              <div
                key={exp.id}
                className="relative flex flex-col sm:flex-row items-start gap-6 sm:gap-8 group"
              >
                {/* Center Node Icon */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-teal-600 dark:bg-teal-500 text-white flex items-center justify-center shadow-md z-10 ring-4 ring-slate-50 dark:ring-slate-950">
                  <Briefcase className="w-4 h-4" />
                </div>

                {/* Content Card (Full Width on Mobile, Left-aligned on Desktop) */}
                <div className="ml-10 sm:ml-0 sm:w-1/2 sm:pr-8 w-full">
                  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3 text-left">
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                        {exp.type}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-slate-500 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{exp.period}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-semibold text-teal-600 dark:text-teal-400 flex items-center gap-1.5 mt-0.5">
                        <Building className="w-4 h-4" />
                        <span>{exp.company}</span>
                        <span className="text-xs text-slate-400 font-normal">({exp.location})</span>
                      </div>
                    </div>

                    <ul className="space-y-1.5 pt-1">
                      {exp.description.map((desc, idx) => (
                        <li
                          key={idx}
                          className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2 leading-relaxed"
                        >
                          <span className="text-teal-500 font-bold">•</span>
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1 pt-2 border-t border-slate-100 dark:border-slate-800">
                      {exp.technologies.map((t, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>

                {/* Empty Space for desktop timeline balance */}
                <div className="hidden sm:block sm:w-1/2 sm:pl-8 text-left self-center">
                  <div className="p-4 rounded-xl bg-teal-50/60 dark:bg-teal-950/30 border border-teal-200/60 dark:border-teal-900/60 text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-bold text-teal-900 dark:text-teal-200">Key Outcome:</span>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                      Completed 2-month intensive internship on modern web engineering, participating in code reviews, bug fixes, and responsive layout testing.
                    </p>
                  </div>
                </div>

              </div>
            ))}

          {/* Education Item: NIET B.E. ECE */}
          {(activeTab === 'all' || activeTab === 'education') &&
            educationData.map((edu) => (
              <div
                key={edu.id}
                className="relative flex flex-col sm:flex-row items-start gap-6 sm:gap-8 group"
              >
                {/* Center Node Icon */}
                <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-indigo-600 dark:bg-indigo-500 text-white flex items-center justify-center shadow-md z-10 ring-4 ring-slate-50 dark:ring-slate-950">
                  <GraduationCap className="w-4 h-4" />
                </div>

                {/* Empty Space on Desktop for alternation */}
                <div className="hidden sm:block sm:w-1/2 sm:pr-8 text-right self-center">
                  <div className="p-4 rounded-xl bg-indigo-50/60 dark:bg-indigo-950/30 border border-indigo-200/60 dark:border-indigo-900/60 text-xs text-slate-700 dark:text-slate-300 text-left">
                    <div className="font-bold text-indigo-900 dark:text-indigo-200 flex items-center justify-between">
                      <span>Academic Performance:</span>
                      <span className="text-emerald-600 dark:text-emerald-400 font-mono font-black text-sm">
                        8.9 / 10.0
                      </span>
                    </div>
                    <p className="mt-1 text-slate-600 dark:text-slate-400">
                      Ranked among top percentage of batch with high proficiency in Microcontrollers, Digital Systems, Python, and IoT systems.
                    </p>
                  </div>
                </div>

                {/* Content Card */}
                <div className="ml-10 sm:ml-0 sm:w-1/2 sm:pl-8 w-full">
                  <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all space-y-3 text-left">
                    
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
                        {edu.degree}
                      </span>
                      <div className="flex items-center gap-1 text-xs text-slate-500 font-mono">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{edu.period}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {edu.field}
                      </h3>
                      <div className="text-sm font-semibold text-slate-700 dark:text-slate-300 mt-0.5">
                        {edu.institution}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" />
                        <span>{edu.location}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      {edu.details.map((d, idx) => (
                        <p key={idx} className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                          • {d}
                        </p>
                      ))}
                    </div>

                    {/* Key Coursework */}
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                      <div className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-indigo-600" />
                        <span>Key Coursework & Labs:</span>
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {edu.keyCourses.map((course, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            ))}

        </div>

      </div>
    </section>
  );
};
