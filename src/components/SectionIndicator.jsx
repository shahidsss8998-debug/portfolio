import React, { useState, useEffect } from 'react';

const SECTIONS = [
  { num: '00', label: 'Home', id: 'hero' },
  { num: '01', label: 'About', id: 'about' },
  { num: '02', label: 'Projects', id: 'projects' },
  { num: '03', label: 'Skills', id: 'skills' },
  { num: '04', label: 'Experience', id: 'experience' },
  { num: '05', label: 'Education', id: 'education' },
  { num: '06', label: 'Contact', id: 'contact' },
];

const SectionIndicator = () => {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -50% 0px',
        threshold: 0,
      }
    );

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Section navigation"
      className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col gap-2.5 select-none"
    >
      {SECTIONS.map(({ num, label, id }) => {
        const isActive = activeSection === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            className="group flex items-center justify-end gap-2.5 py-1 text-right transition-colors"
          >
            <span
              className={`text-[11px] font-mono transition-all duration-200 ${
                isActive
                  ? 'text-[#A72BC2] font-semibold translate-x-0'
                  : 'text-[#A1A1AA]/50 group-hover:text-[#F5F5F5] translate-x-1'
              }`}
            >
              {num} — {label}
            </span>
            <span
              className={`h-px transition-all duration-200 ${
                isActive
                  ? 'w-6 bg-[#A72BC2]'
                  : 'w-2 bg-[#292A30] group-hover:w-3 group-hover:bg-[#A1A1AA]'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
};

export default SectionIndicator;
