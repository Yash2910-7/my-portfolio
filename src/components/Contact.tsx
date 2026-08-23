"use client";

import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export function Contact() {
  return (
    <section id="contact" className="py-24 relative">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6">
              LET&apos;S BUILD SOMETHING.
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Have an idea, opportunity or project? Let&apos;s connect.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a
                href="mailto:yashkadam1157@gmail.com"
                className="flex items-center gap-3 px-8 py-4 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-all w-full sm:w-auto justify-center"
              >
                <Mail className="w-5 h-5" />
                yashkadam1157@gmail.com
              </a>
              <a
                href="https://www.linkedin.com/in/yash-kadam-8229b135a/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-8 py-4 bg-card border border-border rounded-full font-medium hover:bg-muted text-foreground transition-all w-full sm:w-auto justify-center"
              >
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
              <a
                href="tel:+919372354580"
                className="flex items-center gap-3 px-8 py-4 bg-card border border-border rounded-full font-medium hover:bg-muted text-foreground transition-all w-full sm:w-auto justify-center"
              >
                <Phone className="w-5 h-5" />
                +91 9372354580
              </a>
            </div>
            
            <div className="mt-16 pt-16 border-t border-border/50">
              <div className="bg-card/50 border border-border rounded-2xl p-8 max-w-xl mx-auto backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-2">Explore My Code</h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  Interested in how these projects are built? Explore my repositories and development work.
                </p>
                <a
                  href="https://github.com/Yash2910-7"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-background border border-border rounded-full font-medium hover:bg-accent/10 hover:text-accent hover:border-accent/30 transition-all text-sm"
                >
                  <Github className="w-4 h-4" />
                  Visit GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
