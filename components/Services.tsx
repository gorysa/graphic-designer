import React from 'react';
import { PenTool, Layout, Package, CheckCircle2 } from 'lucide-react';
import { SERVICES, PROCESS_STEPS } from '../constants';

const iconMap: { [key: string]: React.ReactNode } = {
  PenTool: <PenTool className="w-10 h-10" />,
  Layout: <Layout className="w-10 h-10" />,
  Package: <Package className="w-10 h-10" />,
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        
        {/* Services Grid */}
        <div className="mb-24">
          <h2 className="text-4xl font-display font-bold mb-12 text-center text-white">
            Design Solutions
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="p-8 bg-slate-800 rounded-2xl hover:bg-slate-750 transition-colors border border-slate-700 hover:border-brand-accent/50 group">
                <div className="text-brand-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                  {iconMap[service.iconName]}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-white">{service.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Flow */}
        <div>
          <h2 className="text-4xl font-display font-bold mb-16 text-center text-white">
            Workflow
          </h2>
          <div className="grid md:grid-cols-4 gap-4 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-slate-700 -z-10 -translate-y-1/2"></div>

            {PROCESS_STEPS.map((step, index) => (
              <div key={index} className="bg-slate-900 p-4 relative text-center">
                <div className="w-16 h-16 mx-auto bg-slate-800 border-2 border-brand-accent rounded-full flex items-center justify-center text-xl font-bold text-white mb-6 relative z-10 shadow-[0_0_15px_rgba(56,189,248,0.3)]">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{step.title}</h3>
                <p className="text-sm text-slate-400">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Services;