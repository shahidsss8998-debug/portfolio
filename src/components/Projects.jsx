import React, { useState, useEffect } from 'react';

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Full Stack', 'Frontend', 'Practice Projects'];

  const projects = [
    {
      id: 1,
      title: 'HEM Clothing',
      category: 'Full Stack',
      shortDescription: 'A responsive clothing website where customers can explore fashion products and contact the business through WhatsApp for orders and enquiries.',
      fullDescription: 'A responsive clothing website where customers can explore fashion products and contact the business through WhatsApp for orders and enquiries. Features clean product catalog layouts, fast navigation, and mobile-friendly design.',
      tags: ['React.js', 'Tailwind CSS', 'JavaScript', 'WhatsApp Integration'],
      image: '/hem-clothing.png',
      liveLink: 'https://hem-clothing.netlify.app',
      githubLink: 'https://github.com/shahidsss8998-debug/hem.clothing_',
      features: [
        'Responsive clothing catalog for mobile and desktop screens',
        'Direct WhatsApp integration for customer inquiries and orders',
        'Clean product cards with pricing and category filters',
        'Fast and user-friendly shopping experience',
      ],
      featured: true,
    },
    {
      id: 2,
      title: 'BreakTime',
      category: 'Full Stack',
      shortDescription: 'A cafe ordering web application that allows customers to order food online in real time. Features menu browsing, order tracking, and an admin dashboard.',
      fullDescription: 'A full-stack cafe ordering web application built as a Progressive Web App (PWA). Customers can explore the food menu, place orders in real time, and track their order status. Includes an admin panel for updating menus and managing active orders.',
      tags: ['React', 'Node.js', 'Firebase', 'PWA'],
      image: '/breaktime.png',
      liveLink: 'https://breaktime0.netlify.app',
      githubLink: 'https://github.com/shahidsss8998-debug/BreakTime.git',
      features: [
        'Progressive Web App support for fast loading on mobile phones',
        'Real-time order synchronization using Firebase',
        'Admin dashboard to manage menu items and view orders',
        'Delivery coordination and automated status updates',
      ],
      featured: true,
    },
    {
      id: 3,
      title: 'Spoonful Restaurant',
      category: 'Full Stack',
      shortDescription: 'A restaurant website where customers can browse food menus, customize orders, and order food online with backend database and email notifications.',
      fullDescription: 'A full-stack restaurant ordering web application. Customers can browse categorized food menus, customize their selections, and place orders directly. Connected to an Express and MongoDB backend with email order notifications.',
      tags: ['React', 'Node.js', 'Express.js', 'MongoDB'],
      image: '/spoonful.png',
      liveLink: 'https://spoonful0.netlify.app',
      githubLink: 'https://github.com/shahidsss8998-debug/jsproject-frontend.git',
      features: [
        'Categorized restaurant menus with item descriptions and prices',
        'Full-stack architecture with React frontend and Express REST APIs',
        'MongoDB database storing menu items and orders',
        'Automated email notifications for placed orders',
      ],
      featured: true,
    },
    {
      id: 4,
      title: 'Vehicle Rental Booking Website',
      category: 'Full Stack',
      shortDescription: 'A mobile-friendly vehicle booking website built for Rainbow Holidays. Allows customers to browse rental buses and cars and book directly using WhatsApp.',
      fullDescription: 'A mobile-friendly vehicle booking website built for Rainbow Holidays. It showcases a fleet of rental buses, travellers, and tourist cars. Customers can view vehicle details and send instant booking requests directly through WhatsApp.',
      tags: ['React', 'Tailwind CSS', 'MongoDB'],
      image: '/Rainbow.png',
      liveLink: 'https://rainbowholidays.netlify.app/',
      githubLink: 'https://github.com/shahidsss8998-debug/Rainbow-Holidays.git',
      features: [
        'Instant WhatsApp booking with pre-filled vehicle details',
        'Vehicle fleet catalog with passenger capacities and specifications',
        'Mobile-friendly responsive layout built with Tailwind CSS',
        'MongoDB integration for vehicle information',
      ],
      featured: true,
    },
    {
      id: 5,
      title: 'Product Cart',
      category: 'Frontend',
      shortDescription: 'An e-commerce shopping cart web application. Allows users to add items to cart, adjust quantities, calculate prices automatically, and view orders.',
      fullDescription: 'A dynamic e-commerce shopping cart application built with React and Tailwind CSS. It allows users to add items to their cart, change quantities, automatically recalculate prices, and view a clean checkout summary.',
      tags: ['React', 'Tailwind CSS'],
      image: '/cart.png',
      liveLink: 'https://productcart-01.netlify.app/',
      githubLink: 'https://github.com/shahidsss8998-debug/Cart-Project.git',
      features: [
        'Real-time cart state management using React hooks',
        'Dynamic item quantity adjustments and instant total calculation',
        'Responsive product grid with clear image cards',
        'Simple and intuitive user experience',
      ],
      featured: false,
    },
    {
      id: 6,
      title: 'To-Do List',
      category: 'Frontend',
      shortDescription: 'A clean and simple task manager web application. Helps users organize daily tasks, mark tasks as completed, and stay productive.',
      fullDescription: 'A clean and distraction-free task management web application. It helps users add daily tasks, check them off as finished, and delete unwanted items with immediate visual feedback.',
      tags: ['React', 'Tailwind CSS'],
      image: '/to-dolist2.png',
      liveLink: 'https://shahidtodo2.netlify.app/',
      githubLink: 'https://github.com/shahidsss8998-debug/To-Do-List-2.git',
      features: [
        'Fast task creation, status toggling, and deletion',
        'Simple, clean user interface with zero distractions',
        'Filterable views for active and completed tasks',
        'Tested and responsive on both mobile and desktop',
      ],
      featured: false,
    },
    {
      id: 7,
      title: 'iBoot Website',
      category: 'Practice Projects',
      shortDescription: 'A responsive business website built using Bootstrap. Features a mobile navigation menu, service cards, testimonials, and contact section.',
      fullDescription: 'A responsive business website built with the Bootstrap framework. Demonstrates proper grid structuring, responsive navigation menus, feature cards, and clean typography across multiple screen sizes.',
      tags: ['HTML', 'Bootstrap'],
      image: '/iboot.png',
      liveLink: 'https://iboot.netlify.app/',
      githubLink: 'https://github.com/shahidsss8998-debug/Bootstrap.git',
      features: [
        'Responsive grid layout using Bootstrap components',
        'Collapsible mobile navigation bar',
        'Service feature cards and customer feedback layout',
        'Clean and readable design',
      ],
      featured: false,
    },
    {
      id: 8,
      title: 'Microsoft Website Clone',
      category: 'Practice Projects',
      shortDescription: 'A responsive clone of the Microsoft homepage built with vanilla HTML and CSS. Accurately replicates the layout, navigation, and banners.',
      fullDescription: 'A responsive replica of the Microsoft homepage built using pure HTML and CSS. It practices precise layout positioning, responsive media queries, hero banners, and corporate web styling without using external libraries.',
      tags: ['HTML', 'CSS'],
      image: '/firstprj.png',
      liveLink: 'https://madebyshahid.netlify.app/',
      githubLink: 'https://github.com/shahidsss8998-debug/CSS-projrct.git',
      features: [
        'Accurate replication of Microsoft homepage layout',
        'Pure HTML5 and CSS3 styling without frameworks',
        'Responsive layout for desktop, tablet, and mobile',
        'Clean structure of navigation, product grids, and footer',
      ],
      featured: false,
    },
  ];

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-16 sm:py-20 bg-[#111214]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#18191D] border border-[#292A30] text-xs font-mono text-[#A72BC2] mb-3">
              <span>02</span>
              <span className="w-1 h-1 rounded-full bg-[#A72BC2]" />
              <span>MY PROJECTS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F5F5F5] leading-tight mb-2">
              My Projects
            </h2>
            <p className="text-sm text-[#A1A1AA] max-w-xl">
              Web applications and websites I have built using modern frontend and full-stack technologies.
            </p>
          </div>

          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  activeCategory === cat
                    ? 'bg-[#A72BC2] text-white font-semibold'
                    : 'bg-[#18191D] text-[#A1A1AA] hover:text-[#F5F5F5] border border-[#292A30]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid (3 cols on desktop) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="rounded-xl bg-[#18191D] border border-[#292A30] hover:border-[#A72BC2]/50 overflow-hidden flex flex-col justify-between transition-colors"
            >
              {/* Project Screenshot */}
              <div className="relative aspect-16/10 w-full overflow-hidden bg-[#111214]">
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                />

                {/* Category Badge */}
                <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded bg-[#111214]/90 border border-[#292A30] text-[10px] font-mono text-[#F5F5F5]">
                    {project.category}
                  </span>
                  {project.featured && (
                    <span className="px-2 py-0.5 rounded bg-[#A72BC2] text-[10px] font-mono font-medium text-white">
                      Featured
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-base font-semibold text-[#F5F5F5]">
                      {project.title}
                    </h3>
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="text-xs text-[#A72BC2] hover:underline cursor-pointer"
                    >
                      Details
                    </button>
                  </div>

                  <p className="text-xs text-[#A1A1AA] mb-4 leading-relaxed line-clamp-3">
                    {project.shortDescription}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[11px] font-mono text-[#A1A1AA] bg-[#191A1F] border border-[#292A30]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-3 border-t border-[#292A30] grid grid-cols-2 gap-2">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 rounded-lg font-medium text-xs text-white bg-[#A72BC2] hover:bg-[#A72BC2]/90 transition-colors"
                  >
                    <span>Live Demo</span>
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 py-2 rounded-lg font-medium text-xs text-[#A1A1AA] hover:text-[#F5F5F5] bg-[#191A1F] border border-[#292A30] hover:border-[#A72BC2]/40 transition-colors"
                  >
                    <span>GitHub</span>
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Clean Project Detail Modal */}
        {selectedProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <div
              className="bg-[#18191D] border border-[#292A30] rounded-2xl max-w-xl w-full p-5 sm:p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 p-1.5 rounded-lg bg-[#191A1F] border border-[#292A30] text-[#A1A1AA] hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="aspect-16/10 rounded-xl overflow-hidden bg-[#111214] border border-[#292A30] mb-4">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-mono text-[#A72BC2] bg-[#A72BC2]/10 border border-[#A72BC2]/30">
                  {selectedProject.category}
                </span>
                <h3 className="text-lg font-bold text-[#F5F5F5]">
                  {selectedProject.title}
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed mb-4">
                {selectedProject.fullDescription}
              </p>

              <div className="mb-4">
                <h4 className="text-xs font-semibold text-[#F5F5F5] uppercase tracking-wider mb-2">
                  Key Features:
                </h4>
                <ul className="space-y-1.5 text-xs text-[#A1A1AA]">
                  {selectedProject.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#A72BC2] mt-0.5">•</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-5">
                {selectedProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded text-[10px] font-mono text-[#A1A1AA] bg-[#191A1F] border border-[#292A30]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-[#292A30]">
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg font-semibold text-xs text-white bg-[#A72BC2] hover:bg-[#A72BC2]/90 transition-colors"
                >
                  <span>Open Live Demo</span>
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                <a
                  href={selectedProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-lg font-medium text-xs text-[#A1A1AA] hover:text-[#F5F5F5] bg-[#191A1F] border border-[#292A30] hover:border-[#A72BC2]/40 transition-colors"
                >
                  <span>GitHub Repository</span>
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default Projects;
