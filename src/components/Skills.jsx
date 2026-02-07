import { motion } from "framer-motion";
import { Code2, Globe, Database, Cpu, Layers, Layout, Terminal, Zap } from "lucide-react";

const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend Development",
            icon: Layout,
            skills: ["React.js", "Vite", "Tailwind CSS", "Framer Motion", "JavaScript (ES6+)"],
            color: "text-blue-400",
        },
        {
            title: "Backend & Database",
            icon: Database,
            skills: ["PHP", "MySQL", "Node.js (Partial)", "REST APIs", "SQL Optimization"],
            color: "text-emerald-400",
        },
        {
            title: "System & Architecture",
            icon: Cpu,
            skills: ["Fullstack Architecture", "Project Scaffolding", "UI/UX Component Design", "Version Control (Git)"],
            color: "text-amber-400",
        },
        {
            title: "Tools & Specialty",
            icon: Zap,
            skills: ["Vercel Deployment", "Automation Scripts", "SaaS Development", "Performance Tuning"],
            color: "text-rose-400",
        },
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 },
    };

    return (
        <section id="services" className="py-24 relative overflow-hidden">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                        <Terminal className="w-4 h-4" />
                        Capabilities
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Expertise & <span className="text-gradient">Skills</span></h2>
                    <p className="text-lg text-text-muted max-w-2xl mx-auto">
                        Leveraging modern technologies to build scalable, high-performance applications
                        that solve real-world problems.
                    </p>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {skillCategories.map((category, i) => (
                        <motion.div
                            key={i}
                            variants={item}
                            className="p-8 rounded-3xl bg-surface/50 border border-white/10 glass-morphism hover:border-primary/40 transition-all group"
                        >
                            <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 transition-transform group-hover:scale-110 ${category.color}`}>
                                <category.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-6 text-white text-left">{category.title}</h3>
                            <ul className="space-y-3 text-left">
                                {category.skills.map((skill, j) => (
                                    <li key={j} className="flex items-center gap-2 text-text-muted group/item">
                                        <div className="w-1 h-1 bg-primary rounded-full opacity-50 group-hover/item:opacity-100 transition-opacity" />
                                        <span className="text-sm">{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
