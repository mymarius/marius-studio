export type Product = {
  id: string;
  title: string;
  price: number;
  description?: string;
  image?: string;
  featured?: boolean;
  sales?: number; // pseudo metric when user clicks Buy
};

const STORAGE_KEY = "marius_products";

function seedProducts(): Product[] {
  return [
    {
      id: crypto.randomUUID(),
      title: "Aurora Landing Page",
      price: 249,
      description: "Premium one-page website with hero, features, and CTA.",
      image: undefined,
      featured: true,
      sales: 12,
    },
    {
      id: crypto.randomUUID(),
      title: "Nebula Portfolio",
      price: 199,
      description: "Sleek portfolio template with project grid and blog.",
      image: undefined,
      featured: true,
      sales: 8,
    },
    {
      id: crypto.randomUUID(),
      title: "Quasar SaaS Starter",
      price: 349,
      description: "SaaS-ready UI kit with pricing, auth pages, and dashboard.",
      image: undefined,
      featured: true,
      sales: 5,
    },
  ];
}

export function loadProducts(): Product[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const seed = seedProducts();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      return seed;
    }
    return JSON.parse(raw) as Product[];
  } catch {
    return seedProducts();
  }
}

export function saveProducts(products: Product[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

export function addProduct(p: Omit<Product, "id">): Product[] {
  const products = loadProducts();
  const next = [{ ...p, id: crypto.randomUUID(), sales: p.sales ?? 0 }, ...products];
  saveProducts(next);
  return next;
}

export function updateProduct(id: string, patch: Partial<Product>): Product[] {
  const products = loadProducts();
  const next = products.map((x) => (x.id === id ? { ...x, ...patch } : x));
  saveProducts(next);
  return next;
}

export function deleteProduct(id: string): Product[] {
  const products = loadProducts();
  const next = products.filter((x) => x.id !== id);
  saveProducts(next);
  return next;
}

export function recordSale(id: string) {
  const products = loadProducts();
  const next = products.map((p) => (p.id === id ? { ...p, sales: (p.sales ?? 0) + 1 } : p));
  saveProducts(next);
  return next;
}
