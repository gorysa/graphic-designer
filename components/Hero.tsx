import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_COPY } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          {HERO_COPY.headline}
        </h1>
        <p className="text-xl md:text-2xl text-brand-muted max-w-3xl mx-auto mb-12 font-light leading-relaxed">
          {HERO_COPY.subheadline}
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a 
            href="#portfolio"
            className="group px-8 py-4 bg-white text-brand-dark font-bold text-lg rounded-full transition-all hover:bg-brand-accent hover:scale-105 flex items-center gap-2"
          >
            ポートフォリオを見る
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#contact" 
            className="px-8 py-4 border border-slate-600 text-white font-medium text-lg rounded-full hover:border-brand-accent hover:text-brand-accent transition-colors"
          >
            無料相談を予約する
          </a>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500">
        <span className="text-sm tracking-widest uppercase">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;