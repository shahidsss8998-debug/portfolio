import React, { useState } from 'react';

const Resume = () => {
  const [filter, setFilter] = useState('all');

  const milestones = [
    {
      id: 1,
      type: 'internship',
      company: 'Aspirasys, Chennai',
      role: '4-Month Internship in Web Development & Software Engineering',
      period: 'October 2025 – January 2026',
      badge: 'Internship',
      description:
        'Completed a 4-month internship at Aspirasys focusing on full-stack web development. Built responsive user interfaces, connected frontend applications with backend APIs, and deployed websites.',
      skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Full-Stack Development'],
      certificateLink: '/Certificate of 4 Month Internship.pdf',
    },
    {
      id: 2,
      type: 'internship',
      company: 'Aspirasys, Chennai',
      role: '1-Month Internship in Web Development, AI Tools & Deployment',
      period: 'September 2025 – October 2025',
      badge: 'Internship',
      description:
        'Completed a 1-month internship at Aspirasys learning the fundamentals of web development, AI developer tools, and web hosting platforms while building practical projects.',
      skills: ['Web Development', 'AI Developer Tools', 'Deployment', 'Responsive Design'],
      certificateLink: '/Certificate of 1 Month Internship.pdf',
    },
    {
      id: 3,
      type: 'simulation',
      company: 'Forage',
      role: 'Software Engineering Job Simulation',
      period: 'June 2026',
      badge: 'Job Simulation',
      description:
        'Completed a software engineering job simulation covering full-stack tasks, working with React and .NET, handling client requests, writing tests, and opening pull requests.',
      skills: ['Software Engineering', 'React', 'Unit Testing', 'Pull Requests'],
      certificateLink: '/Forage_SoftwareEngineering Job Simulation_Certificate.pdf',
    },
    {
      id: 4,
      type: 'simulation',
      company: 'Skyscanner',
      role: 'Front-End Software Engineering Job Simulation',
      period: 'June 2026',
      badge: 'Job Simulation',
      description:
        'Completed a front-end simulation focused on building web components in React using Skyscanner\'s Backpack design system and learning accessible UI patterns.',
      skills: ['Frontend Development', 'React', 'Component Design', 'UI Systems'],
      certificateLink: '/Front-End Software Engineering.pdf',
    },
    {
      id: 5,
      type: 'certification',
      company: 'Microsoft Word',
      role: 'Professional Certification',
      period: 'Verified',
      badge: 'Certification',
      description:
        'Completed a certification in Microsoft Word demonstrating skills in structured document formatting, professional styling, and report documentation.',
      skills: ['Documentation', 'Formatting', 'Layout Design'],
      certificateLink: '/MsWord_Certificate.pdf',
    },
  ];

  const filteredMilestones =
    filter === 'all'
      ? milestones
      : milestones.filter((m) => m.type === filter);

  return (
    <section id="experience" className="py-16 sm:py-20 bg-[#111214]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18191D] border border-[#292A30] text-xs font-mono text-[#A72BC2] mb-3">
            <span>04</span>
            <span className="w-1 h-1 rounded-full bg-[#A72BC2]" />
            <span>EXPERIENCE & CERTIFICATIONS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-tight mb-2">
            Work Experience & Certifications
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-xl">
            Practical internship training, software engineering simulations, and verified credentials.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            { id: 'all', label: 'All Records' },
            { id: 'internship', label: 'Internships' },
            { id: 'simulation', label: 'Job Simulations' },
            { id: 'certification', label: 'Certifications' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#A72BC2] text-white font-semibold'
                  : 'bg-[#18191D] text-[#A1A1AA] hover:text-[#F5F5F5] border border-[#292A30]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Simple List Layout */}
        <div className="space-y-4">
          {filteredMilestones.map((m) => (
            <div
              key={m.id}
              className="p-5 sm:p-6 rounded-xl bg-[#18191D] border border-[#292A30] hover:border-[#A72BC2]/40 transition-colors"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono text-[#A72BC2] bg-[#A72BC2]/10 border border-[#A72BC2]/30">
                      {m.badge}
                    </span>
                    <span className="text-xs text-[#A1A1AA] font-mono">
                      {m.period}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#F5F5F5]">
                    {m.role}
                  </h3>
                  <p className="text-xs text-[#A72BC2] font-mono mt-0.5">
                    {m.company}
                  </p>
                </div>

                {/* View Certificate Button (Single Action, opens in new tab) */}
                <a
                  href={m.certificateLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium text-white bg-[#A72BC2] hover:bg-[#A72BC2]/90 transition-colors shrink-0 self-start sm:self-auto"
                >
                  <span>View Certificate</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
              </div>

              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-4">
                {m.description}
              </p>

              {/* Skill Pills */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#292A30]/60">
                {m.skills.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-[11px] font-mono text-[#A1A1AA] bg-[#191A1F] border border-[#292A30]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Resume;
