import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { name: 'Home', href: '#hero' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { name: 'GitHub', url: 'https://github.com/shahidsss8998-debug' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/shahyid/' },
    { name: 'WhatsApp', url: 'https://wa.me/+917592037434' },
    { name: 'Instagram', url: 'https://www.instagram.com/sha.hyid/' },
  ];

  return (
    <footer className="py-12 border-t border-[#292A30] bg-[#111214] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#292A30]">
          {/* Brand Identity */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#191A1F] border border-[#292A30] flex items-center justify-center">
              <span className="font-mono text-xs font-bold text-[#A72BC2]">SP</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#F5F5F5]">
                MUHAMMED SHAHID P
              </p>
              <p className="text-xs text-[#A1A1AA] font-mono">
                Full-Stack Developer
              </p>
            </div>
          </div>

          {/* Navigation Links (Hidden from mobile through 1024px laptop screens, visible on >1024px desktop) */}
          <div className="footer-nav-desktop flex-wrap justify-center gap-4 sm:gap-6 text-xs font-medium text-[#A1A1AA]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="hover:text-[#F5F5F5] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 text-xs font-medium text-[#A1A1AA]">
            {socialLinks.map((s) => (
              <a
                key={s.name}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#A72BC2] transition-colors"
              >
                {s.name}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Credits & Copyright */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#555866]">
          <p>© {currentYear} Muhammed Shahid P. All rights reserved.</p>
          <p className="font-mono text-[11px]">Built with React & Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
