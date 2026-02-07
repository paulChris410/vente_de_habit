import { motion } from "framer-motion";
import { ExternalLink, Github, Star, Code2 } from "lucide-react";
import { cn } from "../utils/cn";

const Projects = () => {
    const projects = [
        {
            title: "George Paint Life",
            description: "A comprehensive digital portfolio and art showcase platform.",
            tags: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/paulChris410/George_paint_life",
            demo: "#",
            category: "Portfolio",
        },
        {
            title: "StudentSYS",
            description: "A robust student management system for educational institutions.",
            tags: ["PHP", "MySQL", "JavaScript"],
            github: "https://github.com/paulChris410/StudentSYS",
            demo: "#",
            category: "Management",
        },
        {
            title: "Background Changer",
            description: "A dynamic tool for interactive background manipulation.",
            tags: ["JavaScript", "UI/UX"],
            github: "https://github.com/paulChris410/background-changer",
            demo: "#",
            category: "Utility",
        },
        {
            title: "Password Concept",
            description: "Innovative approach to password visibility and security UI.",
            tags: ["JavaScript", "Security"],
            github: "https://github.com/paulChris410/HIdding-_password-concept",
            demo: "#",
            category: "Concept",
        },
        {
            title: "NFT Preview Card",
            description: "Premium frontend challenge focused on layout and design precision.",
            tags: ["CSS", "HTML", "Responsive"],
            github: "https://github.com/paulChris410/NFT_preview_card",
            demo: "#",
            category: "Frontend",
        },
        {
            title: "Social Link Profile",
            description: "Modern social links landing page with clean aesthetics.",
            tags: ["CSS", "HTML"],
            github: "https://github.com/paulChris410/social-link-profile",
            demo: "#",
            category: "UI",
        }
    ];

    return (
        <section id="projects" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                        <Code2 className="w-4 h-4" />
                        Selected Work
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Featured <span className="text-gradient">Projects</span></h2>
                    <p className="text-lg text-text-muted max-w-2xl mx-auto">
                        A collection of projects showcasing my skills in development, design, and problem-solving.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group relative"
                        >
                            <div className="h-full p-8 rounded-3xl bg-surface/50 border border-white/10 glass-morphism hover:border-primary/40 transition-all flex flex-col">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="px-3 py-1 bg-white/5 rounded-full text-[10px] uppercase font-bold tracking-widest text-primary border border-primary/20">
                                        {project.category}
                                    </div>
                                    <div className="flex gap-4">
                                        <a href={project.github} className="text-text-muted hover:text-white transition-colors" target="_blank" rel="noopener noreferrer">
                                            <Github className="w-5 h-5" />
                                        </a>
                                        <a href={project.demo} className="text-text-muted hover:text-white transition-colors">
                                            <ExternalLink className="w-5 h-5" />
                                        </a>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-text-muted text-sm mb-6 flex-grow leading-relaxed">
                                    {project.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tags.map((tag, j) => (
                                        <span key={j} className="text-[10px] font-medium text-text-muted bg-white/5 px-2 py-1 rounded-md border border-white/5">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a
                        href="https://github.com/paulChris410"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-text-muted hover:text-primary transition-colors font-medium"
                    >
                        View more on GitHub <ArrowRight className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Projects;
