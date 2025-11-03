import React from 'react';

export default function Skills() {
  const skills = [
    'Python', 'JavaScript', 'TypeScript', 'C++', 'Java',
    'React', 'Next.js', 'Node.js', 'Express','LangChain', 'Hugging Face', 'GPT','LLaMA',,
    'Git', 'GitHub', 'GitLab','GitHub Actions',
    'Linux', 'Bash', 'Vim', 'VS Code',
    'Tailwind CSS', 'Bootstrap','Sass', 'CSS3', 'HTML5','Microservices',
    'MLflow', 'Weights & Biases', 'TensorBoard', 'Apache Spark', 'Airflow',
    'NLTK', 'SpaCy', 'Gensim', 'FAISS', 'Pinecone', 'Weaviate',
    'Stable Diffusion', 'Midjourney', 'DALL-E', 'ControlNet', 'LoRA',
    'Nginx', 'Apache', 'Redis Cache', 'RabbitMQ', 'Kafka', 'Celery'
  ];

  return (
    <section id="skills" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-black text-center mb-6">
          Tech <span className="text-cyan-400">Stack</span>
        </h2>
        <p className="text-center text-zinc-400 text-lg mb-16 max-w-2xl mx-auto">
          A comprehensive toolkit spanning AI, full-stack development, and modern technologies
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {skills.map((skill, i) => (
            <div key={i} className="group px-5 py-3 bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-lg hover:bg-zinc-800 hover:border-cyan-500 hover:scale-110 transition-all duration-300 cursor-default">
              <span className="text-zinc-300 group-hover:text-cyan-400 font-medium transition-colors">
                {skill}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}