import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  const navLinks = [
    { name: 'Home', href: '#hero', num: '00' },
    { name: 'About', href: '#about', num: '01' },
    { name: 'Projects', href: '#projects', num: '02' },
    { name: 'Skills', href: '#skills', num: '03' },
    { name: 'Experience', href: '#experience', num: '04' },
    { name: 'Education', href: '#education', num: '05' },
    { name: 'Contact', href: '#contact', num: '06' },
  ];

  // Track scroll position for sticky background
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const sectionIds = ['hero', 'about', 'projects', 'skills', 'experience', 'education', 'contact'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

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

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll and handle Escape key when mobile/tablet drawer is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'py-3 bg-[#111214]/90 backdrop-blur-md border-b border-[#292A30] shadow-sm'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            
            {/* Brand Identity */}
            <a
              href="#hero"
              className="group flex items-center gap-3 select-none"
              aria-label="Muhammed Shahid P Homepage"
            >
              <div className="w-8 h-8 rounded-lg bg-[#191A1F] border border-[#292A30] group-hover:border-[#A72BC2] flex items-center justify-center transition-colors">
                <span className="font-mono text-xs font-bold text-[#A72BC2]">SP</span>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold tracking-wide text-[#F5F5F5] group-hover:text-white transition-colors">
                  MUHAMMED SHAHID P
                </span>
                <span className="text-[10px] font-mono text-[#A1A1AA] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Full-Stack Developer
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links (Visible on Laptop and Desktop: >= 1024px) */}
            <nav className="hidden lg:flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#18191D] border border-[#292A30]">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                      isActive
                        ? 'bg-[#A72BC2] text-white font-semibold'
                        : 'text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-white/5'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </nav>

            {/* Desktop Contact CTA (Visible on Laptop and Desktop: >= 1024px) */}
            <div className="hidden lg:flex items-center gap-2.5">
              <a
                href="#contact"
                className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-white bg-[#A72BC2] hover:bg-[#A72BC2]/90 transition-colors"
              >
                Contact Me
              </a>
            </div>

            {/* Mobile & Tablet Hamburger Toggle (Visible on screens < 1024px) */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setIsOpen(true)}
                className="p-2 rounded-lg bg-[#18191D] border border-[#292A30] text-[#F5F5F5] hover:border-[#A72BC2]/50 transition-colors focus:outline-none cursor-pointer"
                aria-label="Open navigation menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Backdrop Overlay for Mobile & Tablet Drawer */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Right-Side Slide-Over Menu for Mobile & Tablet screens */}
      <aside
        className={`fixed top-0 right-0 bottom-0 w-[280px] sm:w-[320px] bg-[#18191D] border-l border-[#292A30] z-50 p-6 flex flex-col justify-between shadow-2xl transform transition-transform duration-300 ease-in-out lg:hidden ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-label="Mobile and tablet navigation drawer"
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-[#292A30]">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-[#191A1F] border border-[#292A30] flex items-center justify-center">
                <span className="font-mono text-xs font-bold text-[#A72BC2]">SP</span>
              </div>
              <span className="text-xs font-mono uppercase tracking-wider text-[#F5F5F5] font-semibold">
                Menu
              </span>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg bg-[#191A1F] border border-[#292A30] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#A72BC2]/40 transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Links List */}
          <nav className="flex flex-col space-y-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace('#', '');
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#A72BC2] text-white font-semibold'
                      : 'text-[#A1A1AA] hover:text-[#F5F5F5] hover:bg-[#191A1F]'
                  }`}
                >
                  <span>{link.name}</span>
                  <span className={`text-[11px] font-mono ${isActive ? 'text-white/80' : 'text-[#A1A1AA]/50'}`}>
                    {link.num}
                  </span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Drawer Footer Actions */}
        <div className="pt-6 border-t border-[#292A30] space-y-3">
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full py-2.5 rounded-lg text-center text-xs font-semibold text-white bg-[#A72BC2] hover:bg-[#A72BC2]/90 transition-colors block shadow-sm"
          >
            Contact Me
          </a>
          <p className="text-[10px] text-center text-[#A1A1AA] font-mono">
            Muhammed Shahid P · Full-Stack Developer
          </p>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
