import React from 'react';
import { Briefcase } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      role: 'Senior AI Engineer',
      company: 'TechCorp AI',
      period: '2023 - Present',
      desc: 'Leading AI research and development of large-scale ML systems.'
    },
    {
      role: 'ML Engineer',
      company: 'DataFlow Inc',
      period: '2021 - 2023',
      desc: 'Built and deployed production ML models for predictive analytics.'
    },
    {
      role: 'AI Research Intern',
      company: 'Innovation Labs',
      period: '2020 - 2021',
      desc: 'Researched novel approaches in deep learning and NLP.'
    }
  ];

  return (
    <section id="experience" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-6">
          Work <span className="text-cyan-400">Experience</span>
        </h2>
        <p className="text-center text-zinc-400 text-lg mb-16">
          Building AI solutions across diverse industries
        </p>
        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div key={i} className="flex gap-6 group">
              <div className="flex flex-col items-center">
                <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-zinc-800 rounded-lg group-hover:border-cyan-500 transition-colors">
                  <Briefcase className="w-6 h-6 text-cyan-400" />
                </div>
                {i !== experiences.length - 1 && (
                  <div className="w-px h-full bg-zinc-800 mt-4" />
                )}
              </div>
              <div className="flex-1 pb-12">
                <div className="flex flex-wrap items-center justify-between mb-2">
                  <h3 className="text-2xl font-bold group-hover:text-cyan-400 transition-colors">
                    {exp.role}
                  </h3>
                  <span className="text-sm text-zinc-500">{exp.period}</span>
                </div>
                <div className="text-lg text-cyan-400 mb-3">{exp.company}</div>
                <p className="text-zinc-400 leading-relaxed">{exp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}