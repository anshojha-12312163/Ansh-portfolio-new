const projects = [
  {
    num: '01',
    category: 'AI Platform',
    title: 'Vedix AI — AI Platform Developer',
    desc: 'Built an advanced AI platform with an interactive dashboard using React.js and Node.js, enabling multimodal AI features like chat, code generation, and document analysis.',
    tags: ['Python', 'React.js', 'Flask', 'ML', 'Deep Learning', 'NLP', 'REST APIs', 'Docker'],
    date: "Feb '26",
    link: 'https://github.com/anshojha-12312163',
    liveUrl: 'https://vedix-frontend.vercel.app/',
    image: '/projects/vedix-ai.png',
  },
  {
    num: '02',
    category: 'Smart City',
    title: 'SmartCity AI – Intelligent Urban Traffic & Monitoring Dashboard',
    desc: 'Developed a real-time Smart City monitoring dashboard using React.js and Express.js, integrating IoT sensor data, traffic analytics, and live system alerts.',
    tags: ['Python', 'JavaScript', 'React.js', 'Node.js', 'Apache Hadoop', 'Power BI', 'MySQL'],
    date: "Dec '25",
    link: 'https://github.com/anshojha-12312163',
    liveUrl: null,
    image: '/projects/smartcity-ai.png',
  },
  {
    num: '03',
    category: 'Data Analytics',
    title: 'Customer, Product & Revenue Analytics Dashboard',
    desc: 'Developed an interactive analytics dashboard using Microsoft Power BI to analyze customer behavior, product performance, and revenue trends for data-driven decision-making.',
    tags: ['Power BI', 'Power Query', 'DAX', 'Data Modeling'],
    date: "Oct '25",
    link: 'https://github.com/anshojha-12312163',
    liveUrl: null,
    image: '/projects/analytics-dashboard.png',
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="relative py-16 sm:py-24 grid-overlay">
      <div className="w-full px-4 sm:px-8 lg:px-16 xl:px-20">
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-8 sm:mb-12 scroll-reveal">
          Featured Projects
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((proj, i) => (
            <div
              key={proj.num}
              className="clip-futuristic bg-card border border-border hover:border-primary/40 hover:shadow-[0_0_30px_rgba(0,255,255,0.08)] transition-all duration-300 scroll-reveal overflow-hidden"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden bg-muted">
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <span className="absolute top-3 right-4 font-display text-5xl font-black text-foreground/[0.07] select-none">
                  {proj.num}
                </span>
                <span className="absolute top-3 left-4 px-2 py-0.5 bg-card/80 border border-primary/20 rounded font-mono text-[10px] text-primary uppercase tracking-wider">
                  {proj.category}
                </span>
              </div>

              {/* Details */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-base sm:text-lg font-bold text-foreground leading-snug flex-1 pr-4">
                    {proj.title}
                  </h3>
                  <span className="font-mono text-[10px] text-muted-foreground shrink-0">{proj.date}</span>
                </div>

                <p className="text-sm text-foreground/60 leading-relaxed mb-4">
                  {proj.desc}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 border border-primary/20 rounded font-mono text-[10px] text-primary/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-4">
                  {proj.liveUrl && (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 border border-primary text-white text-xs font-mono hover:bg-primary/10 hover:shadow-[0_0_15px_rgba(0,255,255,0.3)] transition-all duration-300"
                    >
                      Live Demo ↗
                    </a>
                  )}
                  {proj.link && (
                    <a
                      href={proj.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-foreground/50 hover:text-foreground transition-colors text-xs font-mono"
                    >
                      GitHub →
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
