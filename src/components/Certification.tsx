"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import Image from "next/image";

export function Certification() {
  return (
    <section className="py-24 relative overflow-hidden bg-card/10">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Certification
          </h2>
          <div className="w-12 h-1 bg-accent rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-3xl border border-border bg-card rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-8 items-center sm:items-start group hover:border-accent/50 transition-colors"
        >
          {/* Certificate Preview (Visual) */}
          <div className="w-full sm:w-1/3 aspect-[4/3] bg-muted rounded-xl relative overflow-hidden flex-shrink-0 border border-border/50">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-background z-0" />
            <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-muted-foreground">
              <Award className="w-8 h-8 mb-2 opacity-50" />
              <span className="text-xs font-mono opacity-50 uppercase tracking-widest">Preview</span>
            </div>
            {/* Enable this once the certificate image/pdf screenshot is added to public folder */}
            {/* <Image 
              src="/certificate-preview.png" 
              alt="HackerRank Python (Basic) Certificate" 
              fill 
              className="object-cover z-10"
            /> */}
          </div>

          {/* Certificate Details */}
          <div className="flex flex-col flex-grow w-full">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 bg-[#00EA64] rounded-sm flex items-center justify-center font-bold text-black text-xs tracking-tighter">
                H
              </div>
              <span className="text-sm font-semibold text-muted-foreground tracking-wide">
                HackerRank
              </span>
            </div>
            
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Python (Basic)
            </h3>
            
            <p className="text-muted-foreground text-sm mb-6">
              Successfully passed the HackerRank Python (Basic) skill certification test.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 mb-8 text-sm">
              <div>
                <span className="text-muted-foreground block mb-1">Issued</span>
                <span className="font-medium text-foreground">03 July 2026</span>
              </div>
              <div>
                <span className="text-muted-foreground block mb-1">Credential ID</span>
                <span className="font-medium text-foreground font-mono">ED3CCF8C24A4</span>
              </div>
            </div>

            <div className="mt-auto">
              <a
                href="/certificate.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-background rounded-full font-medium hover:bg-foreground/90 transition-all text-sm w-full sm:w-auto justify-center"
              >
                View Certificate
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
