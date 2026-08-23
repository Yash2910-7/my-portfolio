import { Mail, Phone } from "lucide-react";
import { Github, Linkedin } from "@/components/Icons";

export function Footer() {
  const currentYear = new Date().getFullYear();
  // Ensure the requested display year is used if needed. The prompt mentioned © 2026 Yash Kadam.
  const displayYear = currentYear > 2026 ? currentYear : 2026;

  return (
    <footer className="border-t border-border bg-background py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-2">
            <span className="text-lg font-bold tracking-tight text-foreground">
              YASH KADAM
            </span>
            <span className="text-sm text-muted-foreground">
              Python Developer • AI/ML Developer
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Yash2910-7"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/yash-kadam-8229b135a/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:yashkadam1157@gmail.com"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="tel:+919372354580"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Phone"
            >
              <Phone className="w-5 h-5" />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border/50 text-center md:text-left text-sm text-muted-foreground">
          © {displayYear} Yash Kadam. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
