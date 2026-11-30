import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 bg-[#18191D] border-t border-b border-[#292A30]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#191A1F] border border-[#292A30] text-xs font-mono text-[#A72BC2] mb-3">
            <span>01</span>
            <span className="w-1 h-1 rounded-full bg-[#A72BC2]" />
            <span>ABOUT ME</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-tight">
            About Me
          </h2>
        </div>

        {/* 2-Column Clean Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Portrait */}
          <div className="lg:col-span-4 flex justify-center lg:justify-start">
            <div className="w-full max-w-42.5 sm:max-w-52.5 lg:max-w-70 rounded-xl bg-[#191A1F] border border-[#292A30] p-2.5 sm:p-3">
              <div className="aspect-4/5 rounded-lg overflow-hidden bg-[#111214] mb-2.5 sm:mb-3">
                <img
                  src="/shahidimg.jpg"
                  alt="Muhammed Shahid P"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div className="text-center">
                <p className="text-xs sm:text-sm font-semibold text-[#F5F5F5]">Muhammed Shahid P</p>
                <p className="text-[11px] sm:text-xs text-[#A1A1AA] font-mono mt-0.5">BCA Student & Full-Stack Developer</p>
              </div>
            </div>
          </div>

          {/* Right Column: Simple English Content */}
          <div className="lg:col-span-8 flex flex-col justify-center">
            <div className="space-y-4 text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              <p className="text-[#F5F5F5] font-medium text-base sm:text-lg">
                I'm Muhammed Shahid P, a BCA student and full-stack developer.
              </p>
              
              <p>
                I enjoy creating websites and web applications. I have experience using HTML, CSS, JavaScript, React and Tailwind CSS.
              </p>

              <p>
                I also completed web development internships at Aspirasys, where I learned more about frontend development, full-stack development, AI tools and deployment.
              </p>

              <p>
                I continue to improve my skills by building practical projects and learning new technologies. I focus on making websites that are easy to navigate, fast to load, and work smoothly across all screen sizes.
              </p>
            </div>

            {/* Simple Key Details Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-[#292A30]">
              <div className="p-3.5 rounded-lg bg-[#191A1F] border border-[#292A30]">
                <span className="text-xs font-mono text-[#A72BC2] block mb-1">Education</span>
                <p className="text-sm font-semibold text-[#F5F5F5]">BCA (2024–2027)</p>
                <p className="text-xs text-[#A1A1AA]">Merit Arts & Science College</p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#191A1F] border border-[#292A30]">
                <span className="text-xs font-mono text-[#A72BC2] block mb-1">Internship</span>
                <p className="text-sm font-semibold text-[#F5F5F5]">5 Months Total</p>
                <p className="text-xs text-[#A1A1AA]">Aspirasys, Chennai</p>
              </div>

              <div className="p-3.5 rounded-lg bg-[#191A1F] border border-[#292A30]">
                <span className="text-xs font-mono text-[#A72BC2] block mb-1">Focus</span>
                <p className="text-sm font-semibold text-[#F5F5F5]">Frontend & Full-Stack</p>
                <p className="text-xs text-[#A1A1AA]">React, Node.js, Web Apps</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 mt-8">
              <a
                href="#projects"
                className="px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-white bg-[#A72BC2] hover:bg-[#A72BC2]/90 transition-colors"
              >
                View My Projects
              </a>
              <a
                href="/My_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#A1A1AA] hover:text-[#F5F5F5] bg-[#191A1F] border border-[#292A30] hover:border-[#A72BC2]/40 transition-colors"
              >
                <svg className="w-3.5 h-3.5 text-[#A72BC2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span>Download CV</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
