import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-display font-bold text-foreground">SatwickDev</h2>
            <p className="text-muted-foreground text-sm mt-2">
              Building intelligent applications with Python & AI.
            </p>
          </div>

          <div className="flex gap-6">
            <a href="https://github.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:sathwickvemulapati@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="border-t border-white/5 mt-8 pt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Satwick Vemulapati. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
