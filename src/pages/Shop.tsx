import { Search, Lock, Star, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/SEOHead";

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
      price: "₦7,200",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/916caca3-9dc9-436e-b936-e6a46278ce4d.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/76aa50da-11ca-47de-89bf-a79125faa0a2.jpg"
    },
    {
      id: 2,
      name: "Naija Football Jersey",
      category: "Sports",
      rating: "4.8",
      price: "₦9,600",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/5c8f239e-3b96-4c2a-94ab-ae2c3b2e7466.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/71665564-566f-42a6-9626-f3de8db4e4da.jpg"
    },
    {
      id: 3,
      name: "Afrobeats Hoodie",
      category: "Afrobeats & Music",
      rating: "5",
      price: "₦16,800",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/3c1b8390-2844-494b-819f-513976fed437.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/a4d34640-cc4e-489c-947d-1d860fcb6dea.jpg"
    },
    {
      id: 4,
      name: "Corporate Blue Polo",
      category: "Corporate",
      rating: "4.7",
      price: "₦10,800",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/c57508c5-fe71-4476-a34d-8765e765be89.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/bf8f4f4f-ca2a-44e4-b047-41fceb92bfe1.jpg"
    },
    {
      id: 5,
      name: "Ankara Print Tote Bag",
      category: "Art & Culture",
      rating: "4.9",
      price: "₦6,000",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/f2b84234-2b0c-4779-ac3f-44cc3248bba7.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/eb7321f6-9f8b-40d4-8da4-70d882fa5a7a.jpg"
    },
    {
      id: 6,
      name: "Faith & Grace Tee",
      category: "Faith",
      rating: "5",
      price: "₦6,600",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/1021f343-fd44-4b72-87a9-cf5092389be2.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/cb8b8057-4a0e-4f8f-aa82-5cc92cf7aa8d.jpg"
    },
    {
      id: 7,
      name: "Birthday Queen Cap",
      category: "Events",
      rating: "4.8",
      price: "₦5,400",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/7b46f359-c9b8-4f25-8811-98e7160d53ab.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/2955fda5-eb92-414b-8240-74d6f55af225.jpg"
    },
    {
      id: 8,
      name: "Funny Naija Mug",
      category: "Funny",
      rating: "4.7",
      price: "₦4,800",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/1908c7d6-6fe1-4f51-8241-18057739cd18.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/1e64603f-f76d-48d6-b5be-a6985f57e6d8.jpg"
    },
    {
      id: 9,
      name: "Nature Walk Hoodie",
      category: "Nature",
      rating: "4.9",
      price: "₦15,600",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/90361f06-9cb8-4090-8618-8c9e5d11cbd1.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/9b389b26-9f90-409b-8f8d-c9d9a0a94d8b.jpg"
    },
    {
      id: 10,
      name: "Abstract Geo Tee",
      category: "Abstract",
      rating: "4.8",
      price: "₦7,200",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/56eeaceb-e862-4703-9991-aa6de0f53811.jpg",
      overlay: "https://vibe.filesafe.space/1779608567073341451/assets/5a3aa7a9-bed2-4066-bff3-212f3855e247.jpg"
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
            Ready to Ship
          </div>
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">
            Ready-Made Collection
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Premium pre-designed products — professionally crafted, ready to order. These designs are fixed and cannot be edited. Pick your size, colour and buy.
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

        <p className="text-sm text-muted-foreground mb-6">50 products available</p>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {products.map((product) => (
            <div key={product.id} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all group">
              <div className="relative aspect-square overflow-hidden bg-muted">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <img 
                    src={product.overlay} 
                    alt="design" 
                    className="w-20 h-20 object-cover rounded-lg opacity-90" 
                  />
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
                <Button className="w-full text-[11px] h-8 font-semibold gap-1">
                  <ShoppingCart className="w-3 h-3" /> Add to Cart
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
