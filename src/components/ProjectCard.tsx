"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/Icons";
import Image from "next/image";
import { Project } from "@/data/projects";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group rounded-2xl overflow-hidden bg-card border border-border flex flex-col h-full hover:border-accent/50 transition-colors"
    >
      <div className="h-48 relative overflow-hidden bg-muted">
        {/* Placeholder gradient for image if none exists */}
        <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-background z-0" />
        <div className="absolute inset-0 flex items-center justify-center z-10 text-muted-foreground/50 font-mono text-xs">
          [ SCREENSHOT PLACEHOLDER ]
        </div>
        
        {/* Enable this once real images are placed in public folder */}
        <Image 
          src={project.image} 
          alt={project.title}
          fill
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105 z-10"
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
          {project.title}
        </h3>
        <p className="text-muted-foreground mb-6 text-sm flex-grow">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.technologies.map((tech) => (
            <span 
              key={tech} 
              className="text-xs font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/50">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent transition-colors"
          >
            <Github className="w-4 h-4" />
            Code
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
