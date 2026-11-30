import React from 'react';

const Hero = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/shahidsss8998-debug',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
        </svg>
      ),
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/shahyid/',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      ),
    },
    {
      name: 'WhatsApp',
      url: 'https://wa.me/+917592037434',
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .004 5.412 0 12.048c0 2.12.54 4.142 1.588 5.945L.057 24l6.105-1.602a11.834 11.834 0 005.885 1.554h.005c6.632 0 12.042-5.412 12.046-12.048a11.811 11.811 0 00-3.48-8.513" />
        </svg>
      ),
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/sha.hyid/',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      name: 'Email',
      url: 'mailto:shahidsss8998@gmail.com',
      icon: (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-[75vh] sm:min-h-[80vh] flex items-center justify-start pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-[#111214]"
    >
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Main Hero Column: Left-aligned and responsive */}
          <div className="w-full lg:col-span-8 flex flex-col items-start text-left">
            
<<<<<<< HEAD
            {/* Status & Role Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#18191D] border border-[#292A30] mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="text-xs font-mono text-[#A1A1AA]">
                Available for Projects · Full-Stack Developer
=======
            {/* Developer Status Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full dev-card w-fit mb-6 shadow-sm border border-white/10">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[11px] font-mono text-slate-300 tracking-wide">
                Web Developer · Full-Stack Development
>>>>>>> db3c5a0c0cf0433deb09471f39950017b0c570ce
              </span>
            </div>

            {/* Name & Role Subheading */}
            <p className="text-xs sm:text-sm font-mono uppercase tracking-wider text-[#A72BC2] font-semibold mb-3">
              Muhammed Shahid P
            </p>

            {/* Main Hero Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-[#F5F5F5] leading-[1.15] tracking-tight mb-6">
              Building Modern and{' '}
              <span className="text-[#A72BC2]">User-Friendly</span> Web Experiences.
            </h1>

            {/* Simple English Introduction */}
            <p className="text-base sm:text-lg text-[#A1A1AA] mb-8 leading-relaxed max-w-2xl">
              I'm a full-stack developer who enjoys building clean, modern websites and web applications. I work with HTML, CSS, JavaScript, React and backend technologies, and I focus on creating fast, responsive and reliable digital experiences.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <a
                href="#projects"
                className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-white bg-[#A72BC2] hover:bg-[#A72BC2]/90 transition-colors"
              >
                Explore Projects
              </a>
              <a
                href="#contact"
                className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-[#F5F5F5] bg-[#191A1F] border border-[#292A30] hover:border-[#A72BC2]/50 hover:text-white transition-colors"
              >
                Contact Me
              </a>
              <a
                href="/My_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-[#F5F5F5] bg-[#18191D] border border-[#292A30] hover:border-[#A72BC2]/40 transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-[#A72BC2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Download CV</span>
              </a>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-3.5 pt-6 border-t border-[#292A30] w-full max-w-md">
              <span className="text-xs font-mono text-[#A1A1AA]">Connect:</span>
              <div className="flex items-center gap-2">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.name}
                    title={s.name}
                    className="p-2 rounded-lg bg-[#191A1F] border border-[#292A30] text-[#A1A1AA] hover:text-[#F5F5F5] hover:border-[#A72BC2]/50 transition-colors"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* Desktop-Only Developer Overview Panel (Hidden on Mobile & Tablet) */}
          <div className="hidden lg:flex lg:col-span-4 justify-end">
            <div className="w-full max-w-xs rounded-xl bg-[#18191D] border border-[#292A30] p-5">
              
              {/* Panel Header */}
              <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#292A30]">
                <span className="text-xs font-mono uppercase tracking-wider text-[#F5F5F5] font-semibold">
                  Overview
                </span>
                <span className="w-2 h-2 rounded-full bg-[#A72BC2]" />
              </div>

              {/* Overview Details List */}
              <div className="space-y-4">
                {/* Metric 1 */}
                <div className="p-3 rounded-lg bg-[#191A1F] border border-[#292A30]">
                  <p className="text-[11px] font-mono text-[#A1A1AA] uppercase tracking-wide mb-1">
                    Projects Built
                  </p>
                  <p className="text-2xl font-bold text-[#F5F5F5]">
                    08
                  </p>
                </div>

                {/* Metric 2 */}
                <div className="p-3 rounded-lg bg-[#191A1F] border border-[#292A30]">
                  <p className="text-[11px] font-mono text-[#A1A1AA] uppercase tracking-wide mb-1">
                    Internship Experience
                  </p>
                  <p className="text-lg font-bold text-[#F5F5F5]">
                    05 Months
                  </p>
                </div>

                {/* Metric 3 */}
                <div className="p-3 rounded-lg bg-[#191A1F] border border-[#292A30]">
                  <p className="text-[11px] font-mono text-[#A1A1AA] uppercase tracking-wide mb-1">
                    Education
                  </p>
                  <p className="text-sm font-semibold text-[#F5F5F5]">
                    BCA (2024–2027)
                  </p>
                </div>
              </div>

              {/* Panel Status Footer */}
              <div className="mt-4 pt-3.5 border-t border-[#292A30] flex items-center justify-between text-[11px] font-mono text-[#A1A1AA]">
                <span>Status</span>
                <span className="text-emerald-400 font-medium">Available</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
