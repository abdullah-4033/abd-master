import React from 'react';
import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/30 rounded-full filter blur-[128px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/30 rounded-full filter blur-[128px] animate-pulse" />
      
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="mb-6 inline-block px-4 py-2 bg-zinc-900 border border-zinc-800 rounded-full text-sm text-zinc-400">
          👋 Welcome to my portfolio
        </div>
        <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight">
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            AI Developer
          </span>
          <br />
          <span className="text-white">& Prompt Engineer</span>
        </h1>
        <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-12 leading-relaxed">
          Building next-generation AI solutions with cutting-edge machine learning, 
          deep learning, and natural language processing technologies.
        </p>
        <div className="flex flex-wrap gap-4 justify-center mb-12">
          <a href="#projects" className="group flex items-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 rounded-lg font-semibold transition-all hover:scale-105">
            View My Work
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
          <button className="flex items-center gap-2 px-8 py-4 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg font-semibold transition-all hover:scale-105">
            <Download className="w-5 h-5" />
            Download CV
          </button>
        </div>
        <div className="flex gap-4 justify-center">
          <a href="#" className="p-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-all hover:scale-110">
            <Github className="w-6 h-6" />
          </a>
          <a href="#" className="p-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-lg transition-all hover:scale-110">
            <Linkedin className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  );
}