"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-sm font-semibold text-accent uppercase tracking-wider mb-6">
              About Me
            </h2>
            <div className="text-2xl md:text-4xl font-medium leading-tight md:leading-snug text-foreground">
              <p>
                I’m Yash Kadam, a developer focused on building practical software applications using Python and modern development tools. 
                <span className="text-muted-foreground block mt-6">
                  I enjoy turning ideas into functional applications and exploring the intersection of software engineering and Artificial Intelligence.
                </span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
