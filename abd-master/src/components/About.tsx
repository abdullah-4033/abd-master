import React from 'react';
import { Code2, Sparkles, Trophy } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Code2, label: 'Projects Completed', value: '50+' },
    { icon: Sparkles, label: 'AI Models Trained', value: '100+' },
    { icon: Trophy, label: 'Years Experience', value: '5+' },
  ];

  return (
    <section id="about" className="relative py-32 px-6 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-black mb-6">
              About <span className="text-cyan-400">Me</span>
            </h2>
            <p className="text-lg text-zinc-400 mb-6 leading-relaxed">
              I'm M.Abdullah, a passionate AI developer specializing in creating intelligent 
              systems that solve real-world problems. With expertise in machine learning, 
              deep learning, and NLP, I transform complex data into actionable insights.
            </p>
            <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
              My journey in AI started with a fascination for neural networks and has evolved 
              into building production-ready ML systems that scale. I believe in continuous 
              learning and staying at the forefront of AI innovation.
            </p>
          </div>
          <div className="space-y-6">
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="flex items-center gap-6 p-6 bg-black border border-zinc-800 rounded-xl hover:border-cyan-500 transition-colors group">
                  <div className="p-4 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white">{stat.value}</div>
                    <div className="text-zinc-400">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}