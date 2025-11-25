import React from 'react';
import { SKILLS } from '../constants';

const Profile: React.FC = () => {
  return (
    <section id="profile" className="py-24 bg-slate-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          {/* Image & Stats */}
          <div className="w-full md:w-1/3 relative">
            <div className="aspect-square rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500 relative z-10">
              <img 
                src="https://picsum.photos/800/800?random=10" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decoration */}
            <div className="absolute top-4 -right-4 w-full h-full border-2 border-brand-accent rounded-2xl -z-0"></div>
          </div>

          {/* Content */}
          <div className="w-full md:w-2/3">
            <h2 className="text-4xl font-display font-bold text-white mb-2">
              Ryota Tanaka
            </h2>
            <p className="text-brand-accent font-medium mb-8">Art Director / Visual Strategist</p>
            
            <div className="space-y-6 mb-12">
              <h3 className="text-xl font-bold text-white border-l-4 border-brand-accent pl-4">
                Philosophy
              </h3>
              <p className="text-slate-300 leading-relaxed text-lg">
                「装飾」ではなく「機能」としてのデザインを追求します。
                視覚的な美しさは当然の前提とし、ビジネスの課題を解決し、
                数値目標を達成するための戦略的ツールとしてデザインを提供します。
                常にユーザー視点に立ち、論理的な裏付けのあるクリエイティブを提案し続けます。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-4">Skills & Tools</h4>
                <ul className="space-y-3">
                  {SKILLS.map((skill) => (
                    <li key={skill.name}>
                      <div className="flex justify-between text-slate-300 text-sm mb-1">
                        <span>{skill.name}</span>
                        <span>{skill.level}%</span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-1.5">
                        <div 
                          className="bg-brand-accent h-1.5 rounded-full" 
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div>
                 <h4 className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-4">Awards & Media</h4>
                 <ul className="space-y-2 text-slate-300 text-sm">
                   <li className="flex gap-2">
                     <span className="text-brand-accent">2023</span>
                     Design Award Japan - Best UI/UX 入選
                   </li>
                   <li className="flex gap-2">
                     <span className="text-brand-accent">2022</span>
                     Web Design Annual 掲載
                   </li>
                   <li className="flex gap-2">
                     <span className="text-brand-accent">2020</span>
                     Future Creatives Contest 金賞
                   </li>
                 </ul>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Profile;