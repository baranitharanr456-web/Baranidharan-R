import React, { useState, useEffect } from 'react';
import {
  Github,
  ExternalLink,
  Layers,
  Cpu,
  Sparkles,
  Activity,
  Sliders,
  CheckCircle2,
  AlertCircle,
  X,
  Radio,
  BarChart3,
  Code2,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { Project } from '../types/portfolio';

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [selectedProjectModal, setSelectedProjectModal] = useState<Project | null>(null);

  // Live Simulator state for IoT Posture Project
  const [jointAngle, setJointAngle] = useState<number>(42);
  const [postureTilt, setPostureTilt] = useState<number>(12);
  const [sensorStatus, setSensorStatus] = useState<'Normal' | 'Warning' | 'Optimal'>('Optimal');
  const [simulatedDataPoints, setSimulatedDataPoints] = useState<number[]>([38, 40, 42, 41, 43, 42, 44, 42]);

  // Compute live ML classification
  useEffect(() => {
    if (jointAngle < 20 || jointAngle > 75 || postureTilt > 25) {
      setSensorStatus('Warning');
    } else if (jointAngle >= 35 && jointAngle <= 55 && postureTilt <= 15) {
      setSensorStatus('Optimal');
    } else {
      setSensorStatus('Normal');
    }

    // Append to live data points
    setSimulatedDataPoints((prev) => [...prev.slice(1), jointAngle]);
  }, [jointAngle, postureTilt]);

  const categories = ['All', 'IoT & ML', 'Full-Stack', 'Web Apps'];

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="py-20 lg:py-28 bg-white dark:bg-slate-900/40 border-t border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/60 text-teal-700 dark:text-teal-300 text-xs font-semibold uppercase tracking-wider border border-teal-200 dark:border-teal-800">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Applied Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Featured Projects & Innovations
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-base sm:text-lg">
            Production-grade systems bridging IoT hardware, machine learning inference, and high-performance full-stack web applications.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                activeFilter === cat
                  ? 'bg-teal-600 dark:bg-teal-500 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Flagship Project Interactive Demo Banner: Posture & Hand Bone Rehabilitation */}
        <div
          id="demo-posture-simulator"
          className="mb-14 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 text-white border border-slate-700 shadow-xl overflow-hidden"
        >
          <div className="p-6 sm:p-8 border-b border-slate-700/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-teal-500/20 text-teal-300 text-xs font-mono font-bold mb-2 border border-teal-500/30">
                <Radio className="w-3.5 h-3.5 animate-pulse text-teal-400" />
                <span>LIVE HARDWARE SIMULATOR · RASPBERRY PI 4</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white">
                IoT Posture & Hand Bone Rehabilitation Telemetry Engine
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mt-1">
                Interact with the live sensory flex and posture telemetry model below to test the Machine Learning orthopedic angle classification.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-slate-300 font-mono">
                Edge Node: <strong className="text-teal-400">RPi_Node_01</strong>
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold font-mono bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping-slow" />
                Telemetry Streaming (45ms)
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-950/40">
            
            {/* Left Controls: Sliders */}
            <div className="lg:col-span-5 space-y-5">
              <div>
                <div className="flex justify-between items-center text-xs font-mono text-slate-300 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-teal-400" />
                    Hand Bone Flexion Angle:
                  </span>
                  <strong className="text-teal-400 font-bold text-sm">{jointAngle}°</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="90"
                  value={jointAngle}
                  onChange={(e) => setJointAngle(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                  <span>0° (Rest)</span>
                  <span>45° (Optimal Target)</span>
                  <span>90° (Max Flex)</span>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center text-xs font-mono text-slate-300 mb-1.5">
                  <span className="flex items-center gap-1.5">
                    <Activity className="w-3.5 h-3.5 text-teal-400" />
                    Spine / Posture Lateral Tilt:
                  </span>
                  <strong className="text-teal-400 font-bold text-sm">{postureTilt}°</strong>
                </div>
                <input
                  type="range"
                  min="0"
                  max="45"
                  value={postureTilt}
                  onChange={(e) => setPostureTilt(Number(e.target.value))}
                  className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-teal-400"
                />
                <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-1">
                  <span>0° (Upright)</span>
                  <span>15° (Allowable)</span>
                  <span>45° (Slouched)</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono space-y-1">
                <div className="text-slate-400">Sensor Channels Active:</div>
                <div className="text-slate-200">
                  • MPU-6050 6-Axis IMU (Acc: X:0.12g, Y:0.89g, Z:0.45g)
                </div>
                <div className="text-slate-200">
                  • Conductive Flex Sensor Array (R: 18.4 kΩ)
                </div>
              </div>
            </div>

            {/* Right Display: Biomechanical Telemetry & ML Classification */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Classification Card */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                  ML Posture Classifier State
                </div>
                <div className="flex items-center gap-2">
                  {sensorStatus === 'Optimal' ? (
                    <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                  ) : sensorStatus === 'Warning' ? (
                    <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
                      <AlertCircle className="w-6 h-6" />
                    </div>
                  ) : (
                    <div className="p-2 rounded-lg bg-teal-500/20 text-teal-400">
                      <Activity className="w-6 h-6" />
                    </div>
                  )}

                  <div>
                    <div className="text-base font-bold text-white">
                      {sensorStatus === 'Optimal'
                        ? 'Target Flexion Met'
                        : sensorStatus === 'Warning'
                        ? 'Posture Anomaly Alert'
                        : 'Routine Range'}
                    </div>
                    <div className="text-xs text-slate-400">
                      Confidence: 98.6% · OpenCV / ML
                    </div>
                  </div>
                </div>

                <div className="p-2.5 rounded bg-slate-950/80 text-xs text-slate-300 font-mono">
                  {sensorStatus === 'Optimal'
                    ? 'Recommendation: Maintain hand flexion angle for 5s for optimal bone remodeling.'
                    : sensorStatus === 'Warning'
                    ? 'Recommendation: Correct spine posture. Tilt angle exceeds therapeutic threshold.'
                    : 'Recommendation: Continue repetition cycles at steady cadence.'}
                </div>
              </div>

              {/* Live Waveform / Chart Card */}
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <BarChart3 className="w-3.5 h-3.5 text-teal-400" />
                    Live Angle Stream
                  </div>
                  <span className="text-xs font-mono text-teal-400 font-bold">
                    {jointAngle}° curr
                  </span>
                </div>

                {/* Simulated Sparkline / Bar visualization */}
                <div className="h-20 flex items-end gap-1.5 pt-2">
                  {simulatedDataPoints.map((val, idx) => {
                    const heightPercent = Math.max(10, Math.min(100, (val / 90) * 100));
                    return (
                      <div
                        key={idx}
                        className="flex-1 bg-teal-500/40 hover:bg-teal-400 rounded-t transition-all duration-300 relative group"
                        style={{ height: `${heightPercent}%` }}
                      >
                        <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-slate-800 text-[10px] text-white px-1 rounded opacity-0 group-hover:opacity-100 transition-opacity font-mono">
                          {val}°
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-between text-[10px] font-mono text-slate-400 border-t border-slate-800 pt-1">
                  <span>-8 sec</span>
                  <span>-4 sec</span>
                  <span>Live (0s)</span>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden"
            >
              <div className="p-6 sm:p-7 space-y-4">
                
                {/* Header info */}
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold bg-teal-50 dark:bg-teal-950/70 text-teal-700 dark:text-teal-300 border border-teal-200/80 dark:border-teal-800">
                    {project.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400 font-medium">
                    {project.date}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-teal-600 dark:text-teal-400 mt-1">
                    {project.subtitle}
                  </p>
                </div>

                {/* Problem & Solution Brief */}
                <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <p>
                    <strong className="text-slate-800 dark:text-slate-100">Problem: </strong>
                    {project.problem}
                  </p>
                  <p>
                    <strong className="text-slate-800 dark:text-slate-100">Solution: </strong>
                    {project.solution}
                  </p>
                </div>

                {/* Metric highlights */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  {project.metrics.map((m, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 text-left"
                    >
                      <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                        {m.label}
                      </div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="p-4 sm:px-7 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between">
                <button
                  onClick={() => setSelectedProjectModal(project)}
                  className="text-xs font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 inline-flex items-center gap-1"
                >
                  <span>Deep Dive & Achievements</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>

                <div className="flex items-center gap-2">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                      title="View GitHub Repository"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Deep-Dive Modal */}
      {selectedProjectModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs">
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl p-6 sm:p-8 space-y-6">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <span className="px-2.5 py-0.5 rounded text-xs font-semibold bg-teal-50 dark:bg-teal-950 text-teal-700 dark:text-teal-300 border border-teal-200 dark:border-teal-800">
                  {selectedProjectModal.category}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1.5">
                  {selectedProjectModal.title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">
                  {selectedProjectModal.subtitle} · Timeline: {selectedProjectModal.date}
                </p>
              </div>

              <button
                onClick={() => setSelectedProjectModal(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Problem & Architectural Solution */}
            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-1">
                  Problem Statement:
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {selectedProjectModal.problem}
                </p>
              </div>

              <div className="p-4 rounded-xl bg-teal-50/50 dark:bg-teal-950/30 border border-teal-200/60 dark:border-teal-900/60">
                <h4 className="text-xs font-bold text-teal-900 dark:text-teal-200 uppercase tracking-wider mb-1">
                  Engineered Solution:
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {selectedProjectModal.solution}
                </p>
              </div>
            </div>

            {/* Key Achievements & Measurable Impact */}
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                <span>Key Technical Achievements & Deliverables</span>
              </h4>
              <ul className="space-y-2">
                {selectedProjectModal.achievements.map((ach, idx) => (
                  <li
                    key={idx}
                    className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2 leading-relaxed"
                  >
                    <span className="text-teal-600 font-bold">•</span>
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Technologies Grid */}
            <div>
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-2">
                Technologies & Tools Implemented
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProjectModal.technologies.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs font-mono px-3 py-1 rounded bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
              {selectedProjectModal.githubUrl && (
                <a
                  href={selectedProjectModal.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  <span>View Source Repository</span>
                </a>
              )}

              <button
                onClick={() => setSelectedProjectModal(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
