import { useEffect, useMemo, useState } from "react";
import { loadProducts, addProduct, deleteProduct, updateProduct, type Product } from "@/store/products";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { toast } from "sonner";

export default function Dashboard() {
  const [products, setProducts] = useState<Product[]>(loadProducts());
  const [form, setForm] = useState<Partial<Product>>({ title: "", price: 0, description: "", image: "", featured: true });

  useEffect(() => {
    document.title = "Dashboard | Marius Studio";
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", "Manage products and prices for Marius Studio.");
  }, []);

  const totals = useMemo(() => {
    const revenue = products.reduce((sum, p) => sum + (p.sales ?? 0) * p.price, 0);
    const sales = products.reduce((s, p) => s + (p.sales ?? 0), 0);
    return { revenue, sales };
  }, [products]);

  const onAdd = () => {
    if (!form.title || !form.price) return toast("Please provide a title and price.");
    const next = addProduct({
      title: form.title!,
      price: Number(form.price),
      description: form.description,
      image: form.image,
      featured: form.featured,
      sales: 0,
    });
    setProducts(next);
    setForm({ title: "", price: 0, description: "", image: "", featured: true });
    toast.success("Product added");
  };

  const onDelete = (id: string) => {
    setProducts(deleteProduct(id));
    toast.success("Deleted");
  };

  const onUpdate = (id: string, patch: Partial<Product>) => {
    setProducts(updateProduct(id, patch));
  };

  return (
    <main className="container mx-auto py-10">
      <div className="mb-8 animate-fade-in">
        <h1 className="mb-2 text-4xl font-bold tracking-tight bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Dashboard</h1>
        <p className="text-muted-foreground">Add products and set prices. Home uses these as Featured Projects.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3 animate-fade-in [animation-delay:100ms]">
        <Card className="md:col-span-2 border-2 hover:border-primary/30 transition-colors">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Add Product
              <span className="text-xs font-normal text-muted-foreground">(instantly visible on Home)</span>
            </CardTitle>
            <CardDescription>Quickly create a new item.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" value={form.title || ""} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input id="price" type="number" min={0} value={form.price?.toString() || "0"} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="desc">Description</Label>
              <Input id="desc" value={form.description || ""} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="img">Image URL (optional)</Label>
              <Input id="img" value={form.image || ""} onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))} />
            </div>
            <div className="md:col-span-2 flex justify-end gap-2">
              <Button variant="secondary" onClick={() => setForm({ title: "", price: 0, description: "", image: "", featured: true })}>Reset</Button>
              <Button onClick={onAdd}>Add</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 bg-gradient-to-br from-background to-primary/5 hover:shadow-lg transition-all">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              Overview
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            </CardTitle>
            <CardDescription>Live metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 hover:bg-primary/5 transition-colors">
              <span className="text-sm text-muted-foreground">Products</span>
              <span className="text-2xl font-bold text-primary">{products.length}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 hover:bg-accent/5 transition-colors">
              <span className="text-sm text-muted-foreground">Sales</span>
              <span className="text-2xl font-bold text-accent">{totals.sales}</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-background/50 hover:bg-green-500/5 transition-colors">
              <span className="text-sm text-muted-foreground">Revenue</span>
              <span className="text-2xl font-bold text-green-600">${totals.revenue.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator className="my-8" />

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((p, idx) => (
          <Card 
            key={p.id} 
            className="border-2 hover:border-primary/40 hover:shadow-xl transition-all animate-fade-in group"
            style={{ animationDelay: `${idx * 50}ms` }}
          >
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between gap-2">
                <Input
                  className="flex-1 font-semibold border-primary/20 focus:border-primary"
                  value={p.title}
                  onChange={(e) => onUpdate(p.id, { title: e.target.value })}
                />
                <Button size="sm" variant="destructive" className="hover-scale" onClick={() => onDelete(p.id)}>
                  Delete
                </Button>
              </CardTitle>
              <CardDescription className="flex items-center gap-2">
                Sales: <span className="font-bold text-accent">{p.sales ?? 0}</span>
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <Label>Price ($)</Label>
                  <Input type="number" value={p.price} onChange={(e) => onUpdate(p.id, { price: Number(e.target.value) })} />
                </div>
                <div className="space-y-2">
                  <Label>Featured</Label>
                  <Button variant={p.featured ? "default" : "secondary"} onClick={() => onUpdate(p.id, { featured: !p.featured })}>
                    {p.featured ? "Yes" : "No"}
                  </Button>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Input value={p.description || ""} onChange={(e) => onUpdate(p.id, { description: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input value={p.image || ""} onChange={(e) => onUpdate(p.id, { image: e.target.value })} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </main>
  );
}
