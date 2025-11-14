import { NavLink } from "@/components/NavLink";
import avatar from "@/assets/marius.png";
import { Button } from "@/components/ui/button";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b glass shadow-sm animate-fade-in">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <div className="flex items-center gap-3 group">
          <img 
            src={avatar} 
            alt="Marius Studio avatar" 
            className="h-9 w-9 rounded-full ring-2 ring-primary/20 group-hover:ring-primary/50 transition-all hover-scale" 
          />
          <span className="font-bold tracking-wide text-lg bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            Marius Studio
          </span>
        </div>
        <nav className="flex items-center gap-1">
          <Button variant="ghost" className="hover-scale" asChild>
            <NavLink to="/" end activeClassName="text-primary font-semibold">Home</NavLink>
          </Button>
          <Button variant="ghost" className="hover-scale" asChild>
            <NavLink to="/dashboard" activeClassName="text-primary font-semibold">Dashboard</NavLink>
          </Button>
        </nav>
      </div>
    </header>
  );
}
