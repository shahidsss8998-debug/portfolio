import React from 'react';

const Skills = () => {
  const categories = [
    {
      title: 'Frontend',
      description: 'Building responsive, accessible and user-friendly user interfaces.',
      skills: [
        { name: 'HTML5', color: '#E34F26' },
        { name: 'CSS3', color: '#1572B6' },
        { name: 'JavaScript', color: '#F7DF1E' },
        { name: 'React.js', color: '#61DAFB' },
        { name: 'Tailwind CSS', color: '#38BDF8' },
        { name: 'Bootstrap', color: '#7952B3' },
      ],
    },
    {
      title: 'Backend & Programming',
      description: 'Developing server-side logic, routing and RESTful APIs.',
      skills: [
        { name: 'Node.js', color: '#339933' },
        { name: 'Express.js', color: '#FFFFFF' },
        { name: 'Python', color: '#3776AB' },
      ],
    },
    {
      title: 'Database',
      description: 'Storing and managing application data securely.',
      skills: [
        { name: 'MongoDB', color: '#47A248' },
        { name: 'Firebase', color: '#FFCA28' },
      ],
    },
    {
      title: 'Tools & Deployment',
      description: 'Development environment, version control and cloud hosting.',
      skills: [
        { name: 'Git', color: '#F05032' },
        { name: 'GitHub', color: '#F5F5F5' },
        { name: 'VS Code', color: '#007ACC' },
        { name: 'Vite', color: '#646CFF' },
        { name: 'Netlify', color: '#00C7B7' },
        { name: 'Render', color: '#46E3B7' },
      ],
    },
  ];

  return (
    <section id="skills" className="py-16 sm:py-20 bg-[#18191D] border-t border-b border-[#292A30]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#191A1F] border border-[#292A30] text-xs font-mono text-[#A72BC2] mb-3">
            <span>03</span>
            <span className="w-1 h-1 rounded-full bg-[#A72BC2]" />
            <span>TECHNICAL SKILLS</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-tight mb-2">
            Technical Skills
          </h2>
          <p className="text-sm text-[#A1A1AA] max-w-xl">
            Technologies and tools I use to build modern websites and web applications.
          </p>
        </div>

        {/* 4 Categorized Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {categories.map((cat) => (
            <div
              key={cat.title}
              className="p-5 sm:p-6 rounded-xl bg-[#191A1F] border border-[#292A30] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-base font-semibold text-[#F5F5F5]">
                    {cat.title}
                  </h3>
                  <span className="text-xs font-mono text-[#A72BC2]">
                    {cat.skills.length} tools
                  </span>
                </div>
                <p className="text-xs text-[#A1A1AA] mb-5 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Skills Tag Pills */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-[#292A30]/60">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#111214] border border-[#292A30] text-xs font-medium text-[#F5F5F5]"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: skill.color }}
                    />
                    <span>{skill.name}</span>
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

export default Skills;
