import React from 'react';
import {
  GraduationCap,
  Award,
  Layers,
  Cpu,
  ShieldCheck,
  CheckCircle2,
  Code,
  Zap,
  MapPin,
  Calendar,
  Sparkles,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const About: React.FC = () => {
  const engineeringPrinciples = [
    {
      icon: Cpu,
      title: 'Cyber-Physical & IoT Synergy',
      description:
        'Bridging embedded hardware sensors (Raspberry Pi, MPU6050, flex sensors) with low-latency software pipelines and real-time cloud interfaces.',
    },
    {
      icon: Code,
      title: 'Clean & Modular Code',
      description:
        'Writing maintainable, well-documented Python and JavaScript architectures with disciplined Git branching, semantic HTML, and strict typing.',
    },
    {
      icon: Zap,
      title: 'Performance & Edge Efficiency',
      description:
        'Optimizing lightweight machine learning inference models and telemetry pipelines for real-time edge processing under 50ms latency.',
    },
    {
      icon: Layers,
      title: 'Responsive & Accessible UI',
      description:
        'Crafting WCAG AA compliant, mobile-first web applications using Tailwind CSS and React with fast load times and intuitive UX.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-white dark:bg-slate-900/60 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-semibold uppercase tracking-wider border border-teal-200 dark:border-teal-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Engineering Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            About Baranidharan
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            A passionate Electronics & Communication Engineer turning complex physical signals into intuitive, scalable software systems.
          </p>
        </div>

        {/* 2-Column Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Narrative Bio */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-4 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
              <p>
                I am an aspiring <strong>Full-Stack Software Developer & IoT Engineer</strong> currently pursuing my Bachelor of Engineering in Electronics and Communication Engineering at <strong>Nehru Institute of Engineering and Technology</strong> (Graduating Batch 2026) with a standout academic performance of <strong>8.9 CGPA</strong>.
              </p>
              <p>
                My engineering approach blends the analytical rigor of hardware design with the flexibility of modern full-stack web technologies. During my software internship at <strong>Ediglobe</strong>, I contributed to front-end development, interactive UI design, and rigorous quality assurance testing, deepening my expertise in modern JavaScript workflows, VS Code environments, and responsive architectures.
              </p>
              <p>
                In the embedded systems realm, I engineered a smart <strong>IoT & Machine Learning Posture Monitoring and Bone Rehabilitation</strong> platform on Raspberry Pi, creating practical healthcare solutions for patients undergoing physical therapy. My national certifications in <strong>NPTEL Internet of Things</strong> and <strong>Industrial IoT 4.0</strong> reinforce my deep foundation in smart manufacturing protocols, edge telemetry, and cyber-physical security.
              </p>
            </div>

            {/* Quick Details Chips */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Academic Standing</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">8.9 CGPA (Distinction)</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">B.E. ECE · Batch of 2026</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Location & Relocation</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Pollachi, Tamil Nadu, India</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Open to Remote & On-Site Roles</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3">
                <Calendar className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">Current Availability</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">Immediate / 2026 Grad</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">Internships & Full-Time Offers</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/80 flex items-start gap-3">
                <Award className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">National Credentials</div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">NPTEL IoT & Industry 4.0</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">IIT / Ministry of Education</div>
                </div>
              </div>
            </div>

            {/* Formal Declaration Note from Resume */}
            <div className="p-4 rounded-xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-200/60 dark:border-teal-900/60 flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
              <ShieldCheck className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-900 dark:text-white">Formal Declaration:</span>
                <p className="mt-0.5 text-slate-600 dark:text-slate-400 italic">
                  "I hereby declare that all the information stated in this portfolio and resume is authentic, verifiable, and true to the best of my knowledge and belief."
                </p>
                <div className="mt-1 font-mono font-medium text-[11px] text-teal-700 dark:text-teal-400">
                  — Baranidharan R · Candidate ID: BR-2026-ECE
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Engineering Principles & Highlights */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Zap className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>Core Engineering Principles</span>
            </h3>

            <div className="space-y-3">
              {engineeringPrinciples.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-800 hover:border-teal-300 dark:hover:border-teal-700 transition-all duration-200"
                  >
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="p-1.5 rounded-lg bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-9">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Quick stats counter box */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-lg space-y-3">
              <div className="flex justify-between items-center border-b border-slate-700 pb-3">
                <span className="text-xs font-mono uppercase tracking-wider text-teal-400">
                  Academic & Technical Summary
                </span>
                <span className="text-xs font-bold bg-teal-500/20 text-teal-300 px-2 py-0.5 rounded border border-teal-500/30">
                  Top 5%
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-2xl font-black text-teal-400">8.9/10</div>
                  <div className="text-xs text-slate-300">Cumulative GPA</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">2026</div>
                  <div className="text-xs text-slate-300">Graduation Year</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-white">3+</div>
                  <div className="text-xs text-slate-300">Accredited Certs</div>
                </div>
                <div>
                  <div className="text-2xl font-black text-emerald-400">100%</div>
                  <div className="text-xs text-slate-300">ATS Compliant</div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
