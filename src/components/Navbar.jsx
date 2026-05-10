import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'À propos', href: '#vision' },
    { name: 'Compétences', href: '#expertise' },
    { name: 'Parcours', href: '#parcours' },
    { name: 'Projets', href: '#projets' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-700 ${isScrolled ? 'glass-nav shadow-[0_1px_0_rgba(0,0,0,0.04)] py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="font-semibold text-lg tracking-tight text-ink transition-opacity group-hover:opacity-60">Marin Boulard</span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-[13px] font-medium text-warm-700 hover:text-ink transition-colors duration-300 uppercase tracking-[0.08em]">
              {link.name}
            </a>
          ))}
          <a href="https://1drv.ms/b/c/c5c4c04342833cbb/IQCZuSK6pvSHT4QnYjG63cifAfRKXixQA3ZDLIDcJynnF1M?e=oT4U0X" target="_blank" rel="noreferrer" className="bg-ink hover:bg-warm-900 text-cream px-6 py-2.5 rounded-full text-[13px] font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg uppercase tracking-[0.06em]">
            CV
          </a>
        </div>

        <button className="md:hidden p-2 text-ink" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`md:hidden absolute top-full left-0 w-full glass-nav shadow-lg transition-all duration-500 overflow-hidden ${mobileMenuOpen ? 'max-h-96 py-6' : 'max-h-0 py-0'}`}>
        <div className="flex flex-col px-6 gap-5">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-warm-700 uppercase tracking-wider">
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
