"use client";

import { motion } from "framer-motion";
import { skills } from "@/data/skills";
import { Code2 } from "lucide-react";

export function TechStack() {
  return (
    <section className="py-24 relative overflow-hidden border-t border-border/50">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Technologies
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Tools and frameworks I use to build robust applications.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="flex flex-col items-center justify-center p-6 bg-card rounded-2xl border border-border hover:border-accent/50 hover:bg-accent/5 transition-all group"
            >
              <div className="w-12 h-12 mb-4 flex items-center justify-center rounded-full bg-background group-hover:bg-accent/10 transition-colors">
                <Code2 className="w-6 h-6 text-muted-foreground group-hover:text-accent transition-colors" />
              </div>
              <span className="text-sm font-medium text-foreground">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
