import { Search, Lock, Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/SEOHead";
import { placeholderImage } from "@/lib/images";

const Shop = () => {
  const categories = [
    "All", "Afrobeats & Music", "Corporate", "Sports", "Events", 
    "Faith", "Funny", "Art & Culture", "Nature", "Abstract"
  ];

  const products = [
    {
      id: 1,
      name: "Lagos Skyline Tee",
      category: "Art & Culture",
      rating: "4.9",
      price: "₦7,200"
    },
    {
      id: 2,
      name: "Naija Football Jersey",
      category: "Sports",
      rating: "4.8",
      price: "₦9,600"
    },
    {
      id: 3,
      name: "Afrobeats Hoodie",
      category: "Afrobeats & Music",
      rating: "5",
      price: "₦16,800"
    },
    {
      id: 4,
      name: "Corporate Blue Polo",
      category: "Corporate",
      rating: "4.7",
      price: "₦10,800"
    },
    {
      id: 5,
      name: "Ankara Print Tote Bag",
      category: "Art & Culture",
      rating: "4.9",
      price: "₦6,000"
    },
    {
      id: 6,
      name: "Faith & Grace Tee",
      category: "Faith",
      rating: "5",
      price: "₦6,600"
    },
    {
      id: 7,
      name: "Birthday Queen Cap",
      category: "Events",
      rating: "4.8",
      price: "₦5,400"
    },
    {
      id: 8,
      name: "Funny Naija Mug",
      category: "Funny",
      rating: "4.7",
      price: "₦4,800"
    },
    {
      id: 9,
      name: "Nature Walk Hoodie",
      category: "Nature",
      rating: "4.9",
      price: "₦15,600"
    },
    {
      id: 10,
      name: "Abstract Geo Tee",
      category: "Abstract",
      rating: "4.8",
      price: "₦7,200"
    }
  ];

  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Ready-Made Collection"
        description="Premium pre-designed products — professionally crafted, ready to order. Pick your size, colour and buy."
        canonical="/shop"
      />
      <div className="bg-[#0f172a] py-16 md:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold mb-4 bg-orange-500 text-white">
            Out of Stock for Now
          </div>
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">
            Ready-Made Collection
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Premium pre-designed products. These designs are fixed and cannot be edited. They are out of stock for now, and will be back soon.
          </p>
          <div className="flex items-center gap-3 justify-center mt-4 text-white/50 text-sm">
            <Lock className="w-4 h-4" />
            <span>Fixed designs — not customizable</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="flex flex-wrap gap-2 flex-1">
            {categories.map((category, index) => (
              <button 
                key={index} 
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  index === 0 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input className="pl-9" placeholder="Search products..." />
          </div>
        </div>

        <p className="text-sm text-muted-foreground mb-6">All ready-made designs are currently out of stock. Want something now? <Link to="/products" className="text-primary hover:underline">Customize a T-shirt, sweatshirt or hoodie</Link>.</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all group">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img 
                  src={placeholderImage(product.name, product.category)} 
                  alt={product.name} 
                  className="w-full h-full object-cover opacity-60 grayscale" 
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-slate-900/85 text-white text-xs font-bold px-3 py-1.5 rounded-full">Out of Stock</span>
                </div>
                <div className="rounded-md px-2.5 py-0.5 font-semibold absolute top-2 left-2 bg-black/80 text-white text-[9px] flex items-center gap-1">
                  <Lock className="w-2.5 h-2.5" /> Fixed Design
                </div>
              </div>
              <div className="p-3">
                <p className="text-[10px] text-muted-foreground mb-0.5">{product.category}</p>
                <h3 className="font-bold text-xs text-foreground mb-1 line-clamp-1">{product.name}</h3>
                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                  <span className="text-[10px] text-muted-foreground">{product.rating}</span>
                </div>
                <p className="font-bold text-sm text-foreground mb-2">{product.price}</p>
                <Button disabled variant="secondary" className="w-full text-[11px] h-8 font-semibold gap-1">
                  <ShoppingCart className="w-3 h-3" /> Out of Stock
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Lock className="w-6 h-6 mx-auto mb-4 text-muted-foreground" />
          <h3 className="font-bold text-xl text-foreground mb-2">
            Want to Customize Your Own?
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            These products have fixed designs. For custom printing with your own design, visit our Design Studio.
          </p>
          <Link to="/design-studio">
            <Button className="px-6 font-semibold">
              Open Design Studio →
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Shop;
