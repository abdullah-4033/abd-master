"use client"; // Added "use client" for React hooks

import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
    alert('Message sent! (This is a demo)');
  };

  return (
    <section id="contact" className="relative py-32 px-6 bg-zinc-950">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-6">
          Get In <span className="text-cyan-400">Touch</span>
        </h2>
        <p className="text-center text-zinc-400 text-lg mb-16 max-w-2xl mx-auto">
          Have a project in mind? Let's collaborate and build something amazing together!
        </p>
        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg">
                <Mail className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Email</h3>
                <p className="text-zinc-400">abdullah@example.com</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg">
                <Phone className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Phone</h3>
                <p className="text-zinc-400">+92 XXX XXXXXXX</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg">
                <MapPin className="w-6 h-6 text-cyan-400" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Location</h3>
                <p className="text-zinc-400">Bahawalpur, Punjab, Pakistan</p>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors text-white"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors text-white"
              />
            </div>
            <div>
              <textarea
                placeholder="Your Message"
                rows={5}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 bg-black border border-zinc-800 rounded-lg focus:border-cyan-500 focus:outline-none transition-colors resize-none text-white"
              />
            </div>
            <button onClick={handleSubmit} className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-cyan-500 hover:bg-cyan-400 rounded-lg font-semibold transition-all hover:scale-105">
              Send Message
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-20 pt-12 border-t border-zinc-800 text-center text-zinc-500">
        <p>© 2025 M.Abdullah. All rights reserved.</p>
      </div>
    </section>
  );
}