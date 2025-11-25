import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 py-12 border-t border-slate-900">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-2xl font-display font-bold text-white tracking-tighter">
          DESIGN<span className="text-brand-accent">.</span>STRATEGY
        </div>
        
        <nav className="flex gap-8 text-sm text-slate-400 font-medium">
          <a href="#home" className="hover:text-white transition-colors">Home</a>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
          <a href="#contact" className="hover:text-white transition-colors">Contact</a>
        </nav>

        <div className="text-xs text-slate-600">
          &copy; {new Date().getFullYear()} Ryota Tanaka. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;