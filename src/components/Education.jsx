import React from 'react';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Merit Haji Ismail Sahib Arts & Science College, Pernambut',
      period: '2024 – 2027',
      status: 'In Progress',
      description:
        'Currently pursuing a Bachelor of Computer Applications (BCA) at Merit Haji Ismail Sahib Arts & Science College, Pernambut. Learning core computer science subjects, programming, database systems, and web technologies.',
      topics: ['Web Applications', 'Database Systems', 'OOP Concepts', 'Data Structures', 'Software Engineering'],
    },
    {
      degree: 'Higher Secondary Education — Computer Science',
      institution: 'Parudur Higher Secondary School, Kerala',
      period: '2023',
      status: 'Completed',
      description:
        'Completed Higher Secondary Education in Computer Science at Parudur Higher Secondary School, Kerala. Built early foundational skills in computer programming and mathematics.',
      topics: ['Computer Science', 'Programming Basics', 'Problem Solving', 'Mathematics'],
    },
  ];

  return (
    <section id="education" className="py-16 sm:py-20 bg-[#18191D] border-t border-b border-[#292A30]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#191A1F] border border-[#292A30] text-xs font-mono text-[#A72BC2] mb-3">
            <span>05</span>
            <span className="w-1 h-1 rounded-full bg-[#A72BC2]" />
            <span>EDUCATION</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-tight mb-2">
            Education
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-xl">
            My academic qualifications and computer science studies.
          </p>
        </div>

        {/* 2-Card Academic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className="p-5 sm:p-6 rounded-xl bg-[#191A1F] border border-[#292A30] hover:border-[#A72BC2]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-xs font-mono px-2 py-0.5 rounded text-emerald-400 bg-emerald-500/10 border border-emerald-500/20">
                    ● {edu.status}
                  </span>
                  <span className="text-xs font-mono text-[#A72BC2]">
                    {edu.period}
                  </span>
                </div>

                <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F5] mb-1">
                  {edu.degree}
                </h3>
                <h4 className="text-xs sm:text-sm text-[#A72BC2] font-mono mb-3">
                  {edu.institution}
                </h4>

                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-4">
                  {edu.description}
                </p>
              </div>

              {/* Core Topics */}
              <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#292A30]/60">
                {edu.topics.map((topic) => (
                  <span
                    key={topic}
                    className="px-2 py-0.5 rounded text-[11px] font-mono text-[#A1A1AA] bg-[#111214] border border-[#292A30]"
                  >
                    {topic}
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

export default Education;
