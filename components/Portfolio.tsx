import React, { useState } from 'react';
import { X, ExternalLink } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project, ProjectCategory } from '../types';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>(ProjectCategory.ALL);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === ProjectCategory.ALL
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="portfolio" className="py-24 bg-slate-950">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-display font-bold mb-12 text-center text-white">
          Selected Works
        </h2>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {Object.values(ProjectCategory).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat
                  ? 'bg-brand-accent text-brand-dark'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group cursor-pointer relative overflow-hidden rounded-xl bg-slate-900 border border-slate-800"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.imageUrl} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                    <span className="text-brand-accent text-xs font-bold uppercase tracking-wider">
                    {project.category}
                    </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-brand-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-400 line-clamp-2">{project.solution}</p>
                <div className="mt-4 flex items-center text-sm text-brand-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                  View Case Study <ExternalLink className="w-4 h-4 ml-1" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl border border-slate-700 relative animate-in zoom-in-95 duration-200">
            
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 p-2 bg-slate-800 rounded-full text-slate-300 hover:bg-slate-700 z-10"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="aspect-video w-full">
               <img 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title} 
                  className="w-full h-full object-cover"
                />
            </div>

            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-8 border-b border-slate-800">
                <div>
                  <span className="text-brand-accent font-bold tracking-widest uppercase text-sm">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-display font-bold text-white mt-2">
                    {selectedProject.title}
                  </h2>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12">
                <div className="space-y-8">
                  <div>
                    <h4 className="text-slate-500 text-sm uppercase tracking-wider font-bold mb-2">課題 / Challenge</h4>
                    <p className="text-slate-200 leading-relaxed">{selectedProject.clientChallenge}</p>
                  </div>
                  <div>
                    <h4 className="text-slate-500 text-sm uppercase tracking-wider font-bold mb-2">目標 / Goal</h4>
                    <p className="text-slate-200 leading-relaxed">{selectedProject.designGoal}</p>
                  </div>
                </div>

                <div className="space-y-8">
                  <div className="bg-slate-800/50 p-6 rounded-xl border border-slate-700">
                    <h4 className="text-brand-accent text-sm uppercase tracking-wider font-bold mb-2">ソリューション / Solution</h4>
                    <p className="text-white text-lg leading-relaxed font-medium">{selectedProject.solution}</p>
                  </div>
                  <div>
                    <h4 className="text-slate-500 text-sm uppercase tracking-wider font-bold mb-2">結果 / Result</h4>
                    <p className="text-slate-200 leading-relaxed">{selectedProject.result}</p>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-slate-800 text-center">
                 <button 
                    onClick={() => setSelectedProject(null)}
                    className="px-8 py-3 bg-white text-brand-dark font-bold rounded-full hover:bg-brand-accent transition-colors"
                  >
                    プロジェクト一覧に戻る
                 </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Portfolio;