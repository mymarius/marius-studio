import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t bg-gradient-to-br from-background via-background to-primary/5 animate-fade-in">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Marius Studio
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Crafting premium web experiences with bold design and modern tech.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              <a href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors hover-scale inline-block">
                Home
              </a>
              <a href="/#featured" className="text-sm text-muted-foreground hover:text-primary transition-colors hover-scale inline-block">
                Projects
              </a>
              <a href="/dashboard" className="text-sm text-muted-foreground hover:text-primary transition-colors hover-scale inline-block">
                Dashboard
              </a>
            </nav>
          </div>

          {/* Services */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Services</h4>
            <nav className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Web Design</span>
              <span className="text-sm text-muted-foreground">UI/UX Design</span>
              <span className="text-sm text-muted-foreground">Templates</span>
              <span className="text-sm text-muted-foreground">Consulting</span>
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-3">
            <h4 className="font-semibold text-sm">Connect</h4>
            <div className="flex gap-2">
              <Button 
                size="icon" 
                variant="outline" 
                className="hover-scale border-primary/30 hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                  <Github className="h-4 w-4" />
                </a>
              </Button>
              <Button 
                size="icon" 
                variant="outline" 
                className="hover-scale border-primary/30 hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <Twitter className="h-4 w-4" />
                </a>
              </Button>
              <Button 
                size="icon" 
                variant="outline" 
                className="hover-scale border-primary/30 hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin className="h-4 w-4" />
                </a>
              </Button>
              <Button 
                size="icon" 
                variant="outline" 
                className="hover-scale border-primary/30 hover:border-primary hover:bg-primary/10"
                asChild
              >
                <a href="mailto:hello@mariusstudio.com" aria-label="Email">
                  <Mail className="h-4 w-4" />
                </a>
              </Button>
            </div>
            <p className="text-xs text-muted-foreground pt-2">
              Let's build something amazing together.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-border/50 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Marius Studio. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-primary transition-colors hover-scale inline-block">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors hover-scale inline-block">
              Terms of Service
            </a>
            <a href="#" className="hover:text-primary transition-colors hover-scale inline-block">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
