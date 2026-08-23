"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/Icons";
import Image from "next/image";
import { Project } from "@/data/projects";

export function FeaturedProject({ project }: { project: Project }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group relative rounded-2xl overflow-hidden glass mb-12 flex flex-col lg:flex-row border border-border"
    >
      <div className="lg:w-3/5 h-[300px] lg:h-[500px] relative overflow-hidden bg-muted">
        {/* Placeholder gradient for image if none exists */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-background z-0" />
        <div className="absolute inset-0 flex items-center justify-center z-10 text-muted-foreground/50 font-mono text-sm">
          [ SCREENSHOT PLACEHOLDER ]
        </div>
        
        {/* Enable this once real images are placed in public folder */}
        <Image 
          src={project.image} 
          alt={project.title}
          fill
          className="object-cover object-top transition-transform duration-700 group-hover:scale-105 z-10"
        />
      </div>

      <div className="lg:w-2/5 p-8 md:p-12 flex flex-col justify-center bg-card/50 backdrop-blur-sm z-20">
        <div className="text-accent font-semibold text-sm mb-2 tracking-wider uppercase">
          Featured Project
        </div>
        <h3 className="text-3xl font-bold text-foreground mb-4">{project.title}</h3>
        <p className="text-muted-foreground mb-6 leading-relaxed">
          {project.description}
        </p>

        <div className="mb-8">
          <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Features</h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.features.map((feature) => (
              <li key={feature} className="text-sm text-muted-foreground flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {project.technologies.map((tech) => (
            <span 
              key={tech} 
              className="px-3 py-1 text-xs font-medium rounded-full bg-accent/10 text-accent border border-accent/20"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4 mt-auto">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            <Github className="w-5 h-5" />
            GitHub
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors ml-4"
            >
              <ExternalLink className="w-5 h-5" />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
