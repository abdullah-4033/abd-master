import React from 'react';
import { Github, ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Advanced NLP Pipeline',
      desc: 'End-to-end pipeline for text classification and sentiment analysis using transformer models.',
      tech: ['BERT', 'PyTorch', 'FastAPI', 'Docker'],
      color: 'from-cyan-500 to-blue-600'
    },
    {
      title: 'Computer Vision System',
      desc: 'Real-time object detection and tracking system for autonomous vehicles.',
      tech: ['YOLO', 'OpenCV', 'TensorFlow', 'Python'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      title: 'Recommendation Engine',
      desc: 'Collaborative filtering system with deep learning for personalized recommendations.',
      tech: ['Neural CF', 'Scikit-learn', 'MongoDB', 'Flask'],
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Chatbot Framework',
      desc: 'Multi-lingual conversational AI with context awareness and memory.',
      tech: ['GPT', 'LangChain', 'Vector DB', 'React'],
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'Time Series Forecasting',
      desc: 'LSTM-based model for stock price prediction with 85% accuracy.',
      tech: ['LSTM', 'Keras', 'Pandas', 'Plotly'],
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Image Generation Model',
      desc: 'GAN-based system for synthetic image generation and style transfer.',
      tech: ['GAN', 'StyleGAN', 'PyTorch', 'CUDA'],
      color: 'from-pink-500 to-rose-600'
    }
  ];

  return (
    <section id="projects" className="relative py-32 px-6 bg-zinc-950">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-6">
          Featured <span className="text-cyan-400">Projects</span>
        </h2>
        <p className="text-center text-zinc-400 text-lg mb-16 max-w-2xl mx-auto">
          Real-world AI solutions that drive innovation and impact
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <div key={i} className="group relative bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-cyan-500 transition-all duration-300 overflow-hidden">
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.color}`} />
              <h3 className="text-2xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-zinc-400 mb-4 leading-relaxed">
                {project.desc}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech, j) => (
                  <span key={j} className="text-xs px-2 py-1 bg-black border border-zinc-800 rounded text-zinc-300">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex gap-3">
                <button className="flex items-center gap-2 text-sm text-zinc-400 hover:text-cyan-400 transition-colors">
                  <Github className="w-4 h-4" />
                  Code
                </button>
                <button className="flex items-center gap-2 text-sm text-zinc-400 hover:text-cyan-400 transition-colors">
                  <ExternalLink className="w-4 h-4" />
                  Demo
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}