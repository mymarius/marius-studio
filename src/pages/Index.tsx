import avatar from "@/assets/marius.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useEffect, useMemo, useState } from "react";
import { loadProducts, recordSale, type Product } from "@/store/products";
import { toast } from "sonner";

const Index = () => {
  const [products, setProducts] = useState<Product[]>(loadProducts());
  const featured = useMemo(() => products.filter((p) => p.featured), [products]);

  useEffect(() => {
    document.title = "Marius Studio — Web Design Portfolio";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Discover premium website designs and purchase ready-to-ship templates.");
  }, []);

  const onBuy = (id: string) => {
    setProducts(recordSale(id));
    toast.success("Added to orders — check Dashboard for stats.");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(1200px_600px_at_20%_-10%,hsl(var(--accent))/50,transparent)]">
      <section className="container mx-auto flex flex-col items-center gap-8 py-16 text-center animate-fade-in">
        <img 
          src={avatar} 
          alt="Marius Studio avatar" 
          className="h-20 w-20 rounded-full shadow-2xl ring-4 ring-primary/20 animate-glow-pulse hover-scale" 
        />
        <h1 className="text-balance bg-gradient-to-br from-primary via-accent to-primary bg-clip-text text-5xl font-extrabold tracking-tight text-transparent md:text-7xl animate-scale-in">
          Marius Studio
        </h1>
        <p className="max-w-2xl text-lg text-muted-foreground animate-fade-in [animation-delay:100ms]">
          Bold, modern, and high-converting web experiences. Explore featured projects and purchase polished templates.
        </p>
        <div className="flex flex-wrap justify-center gap-3 animate-fade-in [animation-delay:200ms]">
          <Button className="hover-scale shadow-lg hover:shadow-primary/50" asChild>
            <a href="#featured">Explore Work</a>
          </Button>
          <Button variant="secondary" className="hover-scale" asChild>
            <a href="/dashboard">Open Dashboard</a>
          </Button>
        </div>
      </section>

      <section id="featured" className="container mx-auto pb-20">
        <h2 className="mb-8 text-center text-3xl font-bold tracking-tight animate-fade-in">Featured Projects</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, idx) => (
            <Card 
              key={p.id} 
              className="group overflow-hidden border-2 transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/20 hover-lift animate-fade-in"
              style={{ animationDelay: `${idx * 100}ms` }}
            >
              <CardContent className="p-0">
                <div 
                  className="aspect-[16/9] w-full bg-gradient-to-br from-primary/20 via-accent/20 to-background relative overflow-hidden group-hover:scale-105 transition-transform duration-500" 
                  style={{ 
                    backgroundImage: p.image ? `url(${p.image})` : undefined, 
                    backgroundSize: p.image ? "cover" : undefined, 
                    backgroundPosition: "center" 
                  }}
                >
                  {!p.image && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                      <div className="text-5xl font-bold text-primary/20">{p.title.charAt(0)}</div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="space-y-3 p-5">
                  <h3 className="text-lg font-bold tracking-tight group-hover:text-primary transition-colors">{p.title}</h3>
                  <p className="line-clamp-2 text-sm text-muted-foreground leading-relaxed">{p.description || "Premium template with modern design and smooth interactions."}</p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">${p.price}</span>
                    <div className="flex gap-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button size="sm" variant="outline" className="hover-scale border-primary/30 hover:border-primary">Inspect</Button>
                        </DialogTrigger>
                        <DialogContent className="animate-scale-in">
                          <DialogHeader>
                            <DialogTitle className="text-2xl">{p.title}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div 
                              className="aspect-video w-full rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden" 
                              style={{ 
                                backgroundImage: p.image ? `url(${p.image})` : undefined, 
                                backgroundSize: p.image ? "cover" : undefined, 
                                backgroundPosition: "center" 
                              }}
                            >
                              {!p.image && (
                                <div className="flex h-full items-center justify-center">
                                  <div className="text-6xl font-bold text-primary/30">{p.title.charAt(0)}</div>
                                </div>
                              )}
                            </div>
                            <p className="text-sm text-muted-foreground leading-relaxed">{p.description || "A beautifully crafted website with modern UI and smooth interactions."}</p>
                            <Button className="w-full hover-scale shadow-lg hover:shadow-primary/50" onClick={() => onBuy(p.id)}>
                              Buy for ${p.price}
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button size="sm" className="hover-scale shadow-md hover:shadow-primary/40" onClick={() => onBuy(p.id)}>Buy</Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Index;
