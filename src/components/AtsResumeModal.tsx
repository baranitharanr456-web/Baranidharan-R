import React, { useState } from 'react';
import {
  Printer,
  Download,
  Copy,
  Check,
  X,
  FileText,
  Sparkles,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { personalInfo, experienceData, educationData, certificationsData, projectsData } from '../data/portfolioData';

interface AtsResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AtsResumeModal: React.FC<AtsResumeModalProps> = ({ isOpen, onClose }) => {
  const [copiedPlainText, setCopiedPlainText] = useState<boolean>(false);
  const [resumeViewMode, setResumeViewMode] = useState<'preview' | 'plaintext'>('preview');

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const plainTextResume = `================================================================================
BARANIDHARAN R
Full-Stack Developer & IoT Engineer (B.E. ECE - 8.9 CGPA)
Pollachi, Tamil Nadu, India | Phone: ${personalInfo.phone} | Email: ${personalInfo.email}
LinkedIn: ${personalInfo.linkedinUrl} | GitHub: ${personalInfo.githubUrl}
================================================================================

CAREER OBJECTIVE
--------------------------------------------------------------------------------
Motivated, high-achieving Electronics and Communication Engineering graduate (8.9 CGPA, 2026 Batch) with hands-on software development internship experience at Ediglobe and national NPTEL certifications in IoT & Industry 4.0. Seeking an opportunity to leverage skills in Python, JavaScript, React, SQL, and embedded systems to contribute to organizational growth and build scalable, user-centric software solutions.

EDUCATION
--------------------------------------------------------------------------------
Bachelor of Engineering (B.E.) - Electronics and Communication Engineering
Nehru Institute of Engineering and Technology, Coimbatore, Tamil Nadu
Batch: 2022 – 2026 | CGPA: 8.9 / 10.0 (Distinction)
Relevant Coursework: Microcontrollers, Data Structures, Python & C Programming, Computer Networks & IoT Protocols, Database Management Systems (SQL), Digital Signal Processing.

TECHNICAL SKILLS
--------------------------------------------------------------------------------
• Programming Languages: Python, JavaScript (ES6+), C, SQL
• Web & Frontend: HTML5, CSS3, Tailwind CSS, React, RESTful APIs, JSON, Responsive Design
• Hardware & IoT: Raspberry Pi, IoT Sensors (MPU6050, Flex), Edge AI, Industrial IoT 4.0, OpenCV
• Developer Tools: Git, GitHub, VS Code, MS Excel, Linux Shell
• Core Competencies: Problem Solving, Algorithmic Thinking, Team Collaboration, Technical Documentation

WORK EXPERIENCE / INTERNSHIP
--------------------------------------------------------------------------------
Software Development & Web Intern | Ediglobe
Duration: August 01, 2024 – September 30, 2024 (2 Months) | India
• Collaborated with engineering and QA teams to develop, test, and debug responsive web user interfaces.
• Built clean UI components utilizing HTML5, CSS3, and JavaScript within VS Code and Git workflows.
• Conducted cross-browser compatibility testing and resolved frontend bugs to improve UX consistency.

KEY PROJECTS
--------------------------------------------------------------------------------
1. Smart IoT Posture Monitoring & Bone Rehabilitation System
   Tech: Python, Raspberry Pi, Machine Learning / OpenCV, Flex & Gyro Sensors, WebSockets
   • Engineered an intelligent healthcare IoT system tracking hand bone and orthopedic joint angles in real-time.
   • Developed lightweight ML posture classification pipelines on edge Raspberry Pi hardware for instant rehabilitation guidance.
   • Created a live web telemetry dashboard streaming biomechanical recovery metrics to physiotherapists.

2. Industrial IoT 4.0 Real-time Sensor Analytics Dashboard
   Tech: JavaScript, HTML5, Tailwind CSS, SQL, Python Backend, REST APIs
   • Built a real-time sensor ingestion console monitoring vibration, temperature, and mechanical stress.
   • Designed an SQL relational database schema for high-throughput time-series sensor event logging.

3. Student & Academic Performance Management Portal
   Tech: SQL / PostgreSQL, JavaScript, HTML5, CSS3, Python
   • Built an automated grading and assessment portal calculating SGPA/CGPA across multi-semester datasets.

CERTIFICATIONS
--------------------------------------------------------------------------------
• NPTEL Certification in Internet of Things (IoT) - NPTEL (IIT / MoE Govt. of India)
• NPTEL Certification in Industrial IoT 4.0 - NPTEL (IIT Kharagpur)
• Certified JavaScript & Modern Web Development - Professional Developer Certification

DECLARATION
--------------------------------------------------------------------------------
I hereby declare that all the above mentioned information is true to the best of my knowledge and belief.
— Baranidharan R`;

  const handleCopyPlainText = () => {
    navigator.clipboard.writeText(plainTextResume);
    setCopiedPlainText(true);
    setTimeout(() => setCopiedPlainText(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-xs">
      <div className="relative w-full max-w-4xl max-h-[96vh] flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        
        {/* Modal Controls Top Bar (Hidden on print) */}
        <div className="no-print p-4 sm:px-6 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <div>
              <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                ATS-Optimized Resume View
              </h3>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Formatted for Applicant Tracking Systems & Recruiter PDF export
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mode switch */}
            <div className="flex bg-slate-200 dark:bg-slate-700 p-0.5 rounded-lg text-xs font-semibold">
              <button
                onClick={() => setResumeViewMode('preview')}
                className={`px-3 py-1 rounded-md transition-all ${
                  resumeViewMode === 'preview'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Standard ATS
              </button>
              <button
                onClick={() => setResumeViewMode('plaintext')}
                className={`px-3 py-1 rounded-md transition-all ${
                  resumeViewMode === 'plaintext'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Plain Text
              </button>
            </div>

            {/* Print button */}
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 shadow-xs"
              title="Prints or saves clean PDF directly"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>

            {/* Copy button */}
            <button
              onClick={handleCopyPlainText}
              className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-200 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              {copiedPlainText ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedPlainText ? 'Copied' : 'Copy Text'}</span>
            </button>

            {/* Close */}
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Content Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 bg-white text-black font-sans print:p-0 print:m-0">
          
          {resumeViewMode === 'plaintext' ? (
            <pre className="p-4 bg-slate-50 text-slate-800 font-mono text-xs whitespace-pre-wrap rounded-xl border border-slate-200">
              {plainTextResume}
            </pre>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6 text-slate-900 print:text-black">
              
              {/* Header */}
              <div className="text-center border-b-2 border-slate-800 pb-4 space-y-1">
                <h1 className="text-2xl sm:text-3xl font-bold tracking-wider uppercase text-black">
                  {personalInfo.name}
                </h1>
                <div className="text-xs font-semibold text-slate-700">
                  Full-Stack Developer & IoT Engineer · B.E. ECE (8.9 CGPA, 2026 Batch)
                </div>
                <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 text-xs text-slate-600 pt-1">
                  <span>📍 Pollachi, Tamil Nadu, India</span>
                  <span>|</span>
                  <span>📞 {personalInfo.phone}</span>
                  <span>|</span>
                  <span>📧 {personalInfo.email}</span>
                </div>
                <div className="flex flex-wrap justify-center items-center gap-x-3 text-xs text-slate-600">
                  <span>LinkedIn: linkedin.com/in/{personalInfo.linkedinUsername}</span>
                  <span>|</span>
                  <span>GitHub: github.com/{personalInfo.githubUsername}</span>
                </div>
              </div>

              {/* Career Objective */}
              <div className="space-y-1">
                <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 text-black">
                  Career Objective
                </h2>
                <p className="text-xs text-slate-700 leading-relaxed pt-0.5">
                  Motivated and enthusiastic Electronics and Communication Engineering scholar (<strong>8.9 CGPA</strong>, Batch of 2026) seeking an opportunity to start a professional engineering career in full-stack software development and IoT engineering. Equipped with practical internship experience at Ediglobe, national NPTEL certifications in IoT & Industry 4.0, and strong capabilities in Python, JavaScript, React, SQL, and embedded systems to create measurable organizational growth.
                </p>
              </div>

              {/* Education */}
              <div className="space-y-1">
                <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 text-black">
                  Education
                </h2>
                <div className="pt-0.5">
                  <div className="flex justify-between items-baseline text-xs font-bold text-black">
                    <span>Bachelor of Engineering (B.E.) — Electronics and Communication Engineering (ECE)</span>
                    <span>2022 – 2026</span>
                  </div>
                  <div className="flex justify-between items-baseline text-xs text-slate-700">
                    <span>{personalInfo.institution}, Coimbatore</span>
                    <span className="font-semibold text-slate-900">CGPA: 8.9 / 10.0 (Distinction)</span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    <strong>Key Coursework:</strong> Microcontrollers & Embedded Systems, Data Structures & Algorithms, Python & C Programming, Computer Networks & IoT Protocols, Database Management Systems (SQL).
                  </p>
                </div>
              </div>

              {/* Technical Skills */}
              <div className="space-y-1">
                <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 text-black">
                  Technical Skills
                </h2>
                <div className="text-xs space-y-1 text-slate-800 pt-0.5">
                  <div>
                    <strong>• Programming Languages:</strong> Python, JavaScript (ES6+), C Programming, SQL
                  </div>
                  <div>
                    <strong>• Web & Frontend:</strong> HTML5, CSS3, Tailwind CSS, React, RESTful APIs, Responsive Design
                  </div>
                  <div>
                    <strong>• Hardware & Embedded Systems:</strong> Raspberry Pi, IoT Sensors (MPU6050, Flex), Edge ML, Industrial IoT 4.0, OpenCV
                  </div>
                  <div>
                    <strong>• Tools & Ecosystem:</strong> Git, GitHub, VS Code, MS Excel, Linux Terminal
                  </div>
                  <div>
                    <strong>• Soft Skills:</strong> Problem Solving, Analytical Reasoning, Team Collaboration, Communication, Fast Learner
                  </div>
                </div>
              </div>

              {/* Experience / Internship */}
              <div className="space-y-1">
                <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 text-black">
                  Work Experience / Internship
                </h2>
                <div className="pt-0.5">
                  <div className="flex justify-between items-baseline text-xs font-bold text-black">
                    <span>Software Development & Web Intern — Ediglobe</span>
                    <span>Aug 2024 – Sep 2024 (2 Months)</span>
                  </div>
                  <ul className="text-xs text-slate-700 space-y-1 mt-1 pl-4 list-disc">
                    <li>Collaborated with cross-functional development and testing teams on web application modules and QA cycles.</li>
                    <li>Learned and applied practical modern web development techniques using HTML5, CSS3, JavaScript, and VS Code workflows.</li>
                    <li>Assisted in debugging, UI responsive testing, and Git version control workflows for team sprint tasks.</li>
                  </ul>
                </div>
              </div>

              {/* Projects */}
              <div className="space-y-2">
                <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 text-black">
                  Key Projects
                </h2>

                <div className="text-xs space-y-2 pt-0.5">
                  <div>
                    <div className="flex justify-between items-baseline font-bold text-black">
                      <span>Smart IoT Posture Monitoring & Bone Rehabilitation System</span>
                      <span>2024 – 2025</span>
                    </div>
                    <div className="text-[11px] text-slate-600 italic">
                      Tech: Python, Raspberry Pi, Machine Learning, Flex & IMU Sensors, WebSockets, HTML/CSS Dashboard
                    </div>
                    <ul className="text-slate-700 pl-4 list-disc space-y-0.5 mt-0.5">
                      <li>Developed a cyber-physical system using Raspberry Pi and flex sensor arrays for real-time hand bone and posture rehabilitation tracking.</li>
                      <li>Implemented lightweight Python machine learning models on edge hardware for live anomaly classification.</li>
                      <li>Built an interactive web telemetry dashboard streaming biomechanical angles and session logs for physiotherapists.</li>
                    </ul>
                  </div>

                  <div>
                    <div className="flex justify-between items-baseline font-bold text-black">
                      <span>Industrial IoT 4.0 Real-time Sensor Analytics Dashboard</span>
                      <span>2024</span>
                    </div>
                    <div className="text-[11px] text-slate-600 italic">
                      Tech: JavaScript, HTML5, Tailwind CSS, SQL, Python Backend, REST APIs
                    </div>
                    <ul className="text-slate-700 pl-4 list-disc space-y-0.5 mt-0.5">
                      <li>Designed a telemetry ingestion console for monitoring vibration, temperature, and industrial sensor thresholds.</li>
                      <li>Architected SQL relational database schema for high-throughput time-series logging and audit reviews.</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-1">
                <h2 className="text-sm font-bold uppercase tracking-wider border-b border-slate-400 pb-0.5 text-black">
                  Certifications
                </h2>
                <ul className="text-xs text-slate-800 pl-4 list-disc space-y-0.5 pt-0.5">
                  <li><strong>NPTEL Certification in Internet of Things (IoT)</strong> — National Programme on Technology Enhanced Learning (IIT/MoE)</li>
                  <li><strong>NPTEL Certification in Industrial IoT 4.0</strong> — IIT Kharagpur / Ministry of Education, Govt. of India</li>
                  <li><strong>Certified JavaScript & Modern Web Development</strong> — Core JS, Asynchronous DOM, and API Integrations</li>
                </ul>
              </div>

              {/* Declaration */}
              <div className="space-y-1 pt-2 border-t border-slate-300">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Declaration
                </h2>
                <p className="text-[11px] text-slate-600 italic">
                  "I hereby declare that all the above mentioned information is true to the best of my knowledge and belief."
                </p>
                <div className="flex justify-between items-baseline text-xs text-slate-800 font-semibold pt-1">
                  <span>Place: Pollachi, Tamil Nadu</span>
                  <span>BARANIDHARAN R</span>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
