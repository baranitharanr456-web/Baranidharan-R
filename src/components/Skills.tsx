import React, { useState } from 'react';
import {
  Code2,
  Layout,
  Cpu,
  Wrench,
  Search,
  CheckCircle2,
  Sparkles,
  Info,
  Terminal,
  Layers,
} from 'lucide-react';
import { skillCategories } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSkill, setSelectedSkill] = useState<{
    name: string;
    level: number;
    experience: string;
    description: string;
    tags: string[];
    category: string;
  } | null>(skillCategories[0].skills[0]);

  const categories = [
    { id: 'all', label: 'All Competencies', icon: Layers },
    { id: 'Programming Languages', label: 'Languages', icon: Code2 },
    { id: 'Web & Frontend Development', label: 'Web & Frontend', icon: Layout },
    { id: 'IoT, Hardware & Embedded AI', label: 'IoT & Embedded AI', icon: Cpu },
    { id: 'Developer Tools & Core Competencies', label: 'Tools & Soft Skills', icon: Wrench },
  ];

  // Flatten and filter all skills
  const allSkills = skillCategories.flatMap((cat) =>
    cat.skills.map((s) => ({ ...s, parentCategory: cat.title }))
  );

  const filteredSkills = allSkills.filter((skill) => {
    const matchesCategory =
      activeCategory === 'all' || skill.parentCategory === activeCategory;
    const matchesSearch =
      searchQuery.trim() === '' ||
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-20 lg:py-28 bg-slate-50 dark:bg-slate-950 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-semibold uppercase tracking-wider border border-teal-200 dark:border-teal-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Technical Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Skills & Technical Stack
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A comprehensive matrix of programming languages, hardware-software integration capabilities, and modern developer tooling.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 w-full md:w-auto">
            {categories.map((cat) => {
              const IconComponent = cat.icon;
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    isSelected
                      ? 'bg-teal-600 dark:bg-teal-500 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <IconComponent className="w-3.5 h-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skills, tools, tags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>
        </div>

        {/* 2-Column Grid: Skills List + Selected Skill Spotlight */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Skills Grid */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredSkills.length === 0 ? (
              <div className="col-span-2 p-8 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500">
                No matching skills found for "{searchQuery}".
              </div>
            ) : (
              filteredSkills.map((skill, index) => {
                const isSelected = selectedSkill?.name === skill.name;
                return (
                  <div
                    key={index}
                    onClick={() => setSelectedSkill(skill)}
                    className={`p-4 rounded-xl cursor-pointer transition-all duration-200 border text-left ${
                      isSelected
                        ? 'bg-teal-50/70 dark:bg-teal-950/40 border-teal-500/80 dark:border-teal-500 ring-2 ring-teal-500/20 shadow-md'
                        : 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-xs'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                        {skill.name}
                      </h3>
                      <span className="text-xs font-mono font-bold text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950 px-2 py-0.5 rounded border border-teal-200/50 dark:border-teal-800/50">
                        {skill.level}%
                      </span>
                    </div>

                    {/* Progress bar */}
                    <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-2.5">
                      <div
                        className="h-full bg-teal-600 dark:bg-teal-400 rounded-full transition-all duration-500"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-3">
                      {skill.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1">
                      {skill.tags.slice(0, 3).map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60"
                        >
                          {tag}
                        </span>
                      ))}
                      {skill.tags.length > 3 && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 text-slate-400">
                          +{skill.tags.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right: Selected Skill Deep-Dive Inspector */}
          <div className="lg:col-span-4 sticky top-24">
            {selectedSkill ? (
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
                  <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-teal-600 dark:text-teal-400 font-bold">
                    <Info className="w-4 h-4" />
                    <span>Skill Inspector</span>
                  </div>
                  <span className="text-xs px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium">
                    {selectedSkill.experience}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {selectedSkill.name}
                  </h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Proficiency Evaluation: <strong className="text-teal-600 dark:text-teal-400">{selectedSkill.level}% (Expert / Production Ready)</strong>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedSkill.description}
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                    Associated Technologies & Topics:
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedSkill.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-teal-50 dark:bg-teal-950/80 text-teal-800 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Practical application note */}
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">
                    Practical Application:
                  </span>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Utilized in production during Ediglobe internship and developed inside the IoT Posture & Bone Rehabilitation system.
                  </p>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-center text-slate-400">
                Click any skill on the left to inspect detailed competencies.
              </div>
            )}
          </div>

        </div>

      </div>
    </section>
  );
};
