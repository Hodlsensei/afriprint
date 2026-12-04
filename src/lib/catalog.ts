import { useEffect, useState } from "react";
import { catalog as catalogApi, type Product as ApiProduct } from "@/lib/api";
import { formatNaira } from "@/lib/useAuth";

export type ProductStatus = "AVAILABLE" | "COMING_SOON" | "OUT_OF_STOCK";

export interface CatalogProduct {
  id: number;
  name: string;
  category: string;
  spec: string;
  /** NGN */
  price: number;
  status: ProductStatus;
  /** Real photo URL uploaded in the admin panel. Empty = show the plain mock-up / tile. */
  image: string;
}

/**
 * Launch catalogue, shown instantly and used if the backend can't be reached.
 * Once the backend answers, ITS prices, statuses and photos replace these, so everything
 * is managed from the admin panel (/admin on the backend), not from this file.
 */
export const STATIC_PRODUCTS: CatalogProduct[] = [
  { id: 1, name: "Classic Round Neck T-Shirt", category: "Apparel", spec: "100% Combed Cotton", price: 8000, status: "AVAILABLE", image: "" },
  { id: 2, name: "Premium Hoodie", category: "Apparel", spec: "80% Cotton, 20% Polyester", price: 14500, status: "AVAILABLE", image: "" },
  { id: 3, name: "Ceramic Coffee Mug", category: "Drinkware", spec: "Ceramic", price: 4200, status: "COMING_SOON", image: "" },
  { id: 4, name: "Stainless Steel Tumbler", category: "Drinkware", spec: "Stainless Steel", price: 7800, status: "COMING_SOON", image: "" },
  { id: 5, name: "iPhone Snap Case", category: "Phone Cases", spec: "Hard Plastic", price: 6000, status: "COMING_SOON", image: "" },
  { id: 6, name: "Canvas Wall Art Print", category: "Home & Living", spec: "Canvas & Wood Frame", price: 18000, status: "COMING_SOON", image: "" },
  { id: 7, name: "Custom Tote Bag", category: "Bags & Accessories", spec: "Cotton Canvas", price: 4800, status: "COMING_SOON", image: "" },
  { id: 8, name: "Branded Notebook", category: "Stationery", spec: "PU Cover, 100gsm Paper", price: 3600, status: "COMING_SOON", image: "" },
  { id: 9, name: "Polo Shirt", category: "Corporate Wear", spec: "100% Cotton Pique", price: 9000, status: "COMING_SOON", image: "" },
  { id: 10, name: "Insulated Water Bottle", category: "Drinkware", spec: "Stainless Steel Double-Wall", price: 6600, status: "COMING_SOON", image: "" },
  { id: 11, name: "Android Phone Case", category: "Phone Cases", spec: "TPU Rubber", price: 5400, status: "COMING_SOON", image: "" },
  { id: 12, name: "Promotional Pen Set", category: "Promotional Gifts", spec: "Aluminum & Plastic", price: 3000, status: "COMING_SOON", image: "" },
  { id: 13, name: "Custom Cap / Hat", category: "Apparel", spec: "Cotton Twill", price: 4800, status: "COMING_SOON", image: "" },
  { id: 14, name: "Framed Photo Print", category: "Home Decor", spec: "Photo Paper & Wood Frame", price: 12000, status: "COMING_SOON", image: "" },
  { id: 15, name: "Corporate Lanyard", category: "Corporate Wear", spec: "Polyester", price: 1800, status: "COMING_SOON", image: "" },
  { id: 16, name: "Embroidered Polo Shirt", category: "Corporate Wear", spec: "100% Cotton Pique", price: 10800, status: "COMING_SOON", image: "" },
  { id: 17, name: "Custom Pillow Case", category: "Home Decor", spec: "Polyester Satin", price: 6000, status: "COMING_SOON", image: "" },
  { id: 18, name: "Backpack", category: "Bags & Accessories", spec: "Oxford Polyester", price: 15600, status: "COMING_SOON", image: "" },
  { id: 19, name: "Event Banner", category: "Promotional Gifts", spec: "PVC Vinyl", price: 24000, status: "COMING_SOON", image: "" },
  { id: 20, name: "Branded Sticker Sheet", category: "Promotional Gifts", spec: "Vinyl", price: 1200, status: "COMING_SOON", image: "" },
  { id: 21, name: "Classic Sweatshirt", category: "Apparel", spec: "320gsm Cotton Fleece", price: 11500, status: "AVAILABLE", image: "" }
];

export const statusLabel = (s: ProductStatus) => (s === "COMING_SOON" ? "Coming soon" : s === "OUT_OF_STOCK" ? "Out of stock" : "Available");
export const isBuyable = (p: { status: ProductStatus }) => p.status === "AVAILABLE";

const fromApi = (p: ApiProduct): CatalogProduct => ({
  id: p.id,
  name: p.name,
  category: p.category,
  spec: p.spec,
  price: p.price,
  status: p.status ?? "AVAILABLE",
  image: p.image || "",
});

/** Live catalogue from the backend (falls back to the launch list). */
export function useCatalog() {
  const [products, setProducts] = useState<CatalogProduct[]>(STATIC_PRODUCTS);
  const [live, setLive] = useState(false);
  useEffect(() => {
    let cancelled = false;
    catalogApi
      .products({ limit: 100 })
      .then((r) => {
        if (!cancelled && r.data.length) {
          setProducts(r.data.map(fromApi));
          setLive(true);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);
  return { products, live };
}

export { formatNaira };
