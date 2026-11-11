import { useState, useMemo } from "react";
import { Table2, ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
export const products = [
  {
    id: 1,
    name: "Classic Round Neck T-Shirt",
    category: "Apparel",
    spec: "100% Combed Cotton",
    price: "₦5,400",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/4a130c9f-6605-4f84-be96-78f6e9f61024.png"
  },
  {
    id: 2,
    name: "Premium Hoodie",
    category: "Apparel",
    spec: "80% Cotton, 20% Polyester",
    price: "₦14,400",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/b8cd6476-b250-4348-ab34-93b7de904ed5.png"
  },
  {
    id: 3,
    name: "Ceramic Coffee Mug",
    category: "Drinkware",
    spec: "Ceramic",
    price: "₦4,200",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/6447c3cd-bf04-439c-b440-72988ff32c74.png"
  },
  {
    id: 4,
    name: "Stainless Steel Tumbler",
    category: "Drinkware",
    spec: "Stainless Steel",
    price: "₦7,800",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/1e4a8505-50dc-4518-b374-9e38e414203a.png"
  },
  {
    id: 5,
    name: "iPhone Snap Case",
    category: "Phone Cases",
    spec: "Hard Plastic",
    price: "₦6,000",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/3dab67f2-603a-469d-a94d-da5cf0a5fa26.png"
  },
  {
    id: 6,
    name: "Canvas Wall Art Print",
    category: "Home & Living",
    spec: "Canvas & Wood Frame",
    price: "₦18,000",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/d13c0666-50e7-4c05-87cf-8ff6ff71233c.png"
  },
  {
    id: 7,
    name: "Custom Tote Bag",
    category: "Bags & Accessories",
    spec: "Cotton Canvas",
    price: "₦4,800",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/abf30c00-6a43-4002-96f4-14e7ba11129f.png"
  },
  {
    id: 8,
    name: "Branded Notebook",
    category: "Stationery",
    spec: "PU Cover, 100gsm Paper",
    price: "₦3,600",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/c64f91b5-89d5-4f64-b456-776d808fa36d.png"
  },
  {
    id: 9,
    name: "Polo Shirt",
    category: "Corporate Wear",
    spec: "100% Cotton Pique",
    price: "₦9,000",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/a313a9df-0bd7-473d-b4cf-79088b8d27bd.png"
  },
  {
    id: 10,
    name: "Insulated Water Bottle",
    category: "Drinkware",
    spec: "Stainless Steel Double-Wall",
    price: "₦6,600",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/43e2ccac-f796-44b3-b0c9-15ba4ee819b4.png"
  },
  {
    id: 11,
    name: "Android Phone Case",
    category: "Phone Cases",
    spec: "TPU Rubber",
    price: "₦5,400",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/d3f25771-5d10-43c5-9b6a-7df18fe6326d.png"
  },
  {
    id: 12,
    name: "Promotional Pen Set",
    category: "Promotional Gifts",
    spec: "Aluminum & Plastic",
    price: "₦3,000",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/4f786698-bf70-4b6a-a61a-13e68ee9cae4.png"
  },
  {
    id: 13,
    name: "Custom Cap / Hat",
    category: "Apparel",
    spec: "Cotton Twill",
    price: "₦4,800",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/a36b020a-7a69-4a91-9459-047fdee53623.png"
  },
  {
    id: 14,
    name: "Framed Photo Print",
    category: "Home Decor",
    spec: "Photo Paper & Wood Frame",
    price: "₦12,000",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/b511519a-6896-4043-9a6f-e97ee2c26bbf.png"
  },
  {
    id: 15,
    name: "Corporate Lanyard",
    category: "Corporate Wear",
    spec: "Polyester",
    price: "₦1,800",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/c9d8d1a0-3018-4404-933f-4697ab0e2c8d.png"
  },
  {
    id: 16,
    name: "Embroidered Polo Shirt",
    category: "Corporate Wear",
    spec: "100% Cotton Pique",
    price: "₦10,800",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/594a4242-29a3-4481-9984-361d7c48a12a.png"
  },
  {
    id: 17,
    name: "Custom Pillow Case",
    category: "Home Decor",
    spec: "Polyester Satin",
    price: "₦6,000",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/b203de81-5a08-483d-a7f2-9f4908630368.png"
  },
  {
    id: 18,
    name: "Backpack",
    category: "Bags & Accessories",
    spec: "Oxford Polyester",
    price: "₦15,600",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/f4f295fc-4ca8-46f7-a460-20bd1a0a081d.png"
  },
  {
    id: 19,
    name: "Event Banner",
    category: "Promotional Gifts",
    spec: "PVC Vinyl",
    price: "₦24,000",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/c2b7f477-4baf-463e-ab29-275a7a598c3a.png"
  },
  {
    id: 20,
    name: "Branded Sticker Sheet",
    category: "Promotional Gifts",
    spec: "Vinyl",
    price: "₦1,200",
    image: "https://vibe.filesafe.space/1779608567073341451/assets/9e568b15-f191-4df3-b698-354d199e155d.png"
  }
];

const Products = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [priceRange, setPriceRange] = useState(25000);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [sortOrder, setSortOrder] = useState("Newest");

  const categories = [
    "All", "Apparel", "Drinkware", "Phone Cases", "Home & Living", 
    "Bags & Accessories", "Stationery", "Promotional Items", 
    "Corporate Wear", "Home Decor", "Promotional Gifts"
  ];


  const filteredProducts = useMemo(() => {
    return products
      .filter(p => selectedCategory === "All" || p.category === selectedCategory)
      .filter(p => parseInt(p.price.replace(/[^\d]/g, '')) <= priceRange)
      .sort((a, b) => {
        if (sortOrder === "Price: Low to High") return parseInt(a.price.replace(/[^\d]/g, '')) - parseInt(b.price.replace(/[^\d]/g, ''));
        if (sortOrder === "Price: High to Low") return parseInt(b.price.replace(/[^\d]/g, '')) - parseInt(a.price.replace(/[^\d]/g, ''));
        return 0;
      });
  }, [selectedCategory, priceRange, sortOrder]);

  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="All Products"
        description="Browse our full catalog of customizable products. From everyday wearables to corporate merchandise."
        canonical="/products"
      />
      <div className="bg-[#0f172a] py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-white/50 text-sm mb-2">Home / Products</p>
          <h1 className="font-extrabold text-3xl md:text-4xl text-white">All Products</h1>
          <p className="text-white/60 mt-2">Browse our full catalog of customizable products</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          {categories.map((category, index) => (
            <button 
              key={index} 
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="w-full lg:w-1/4 shrink-0 space-y-8">
            <div>
              <h3 className="font-bold text-foreground mb-4">Category</h3>
              <div className="space-y-2">
                {categories.slice(1).map((cat, i) => (
                  <label key={i} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="rounded border-input text-primary focus:ring-primary" 
                      checked={selectedCategory === cat}
                      onChange={() => setSelectedCategory(selectedCategory === cat ? "All" : cat)}
                    />
                    <span className="text-sm text-muted-foreground hover:text-foreground">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-foreground mb-4">Price Range</h3>
              <input 
                type="range" 
                className="w-full accent-primary" 
                min="0" 
                max="25000" 
                step="1000"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-2">
                <span>₦0</span>
                <span>₦{priceRange.toLocaleString()}{priceRange >= 25000 ? '+' : ''}</span>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-foreground mb-4">Color</h3>
              <div className="flex flex-wrap gap-2">
                {["black", "white", "navy", "red", "gray", "green"].map((color) => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColors(prev => prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color])}
                    className={`w-8 h-8 rounded-full border hover:scale-110 transition-transform ${selectedColors.includes(color) ? 'ring-2 ring-primary ring-offset-2' : 'border-border'}`}
                    style={{ backgroundColor: color === 'black' ? '#111827' : color === 'white' ? '#f9fafb' : color === 'navy' ? '#1e3a8a' : color === 'red' ? '#dc2626' : color === 'green' ? '#16a34a' : '#9ca3af' }}
                  />
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-bold text-foreground mb-4">Size</h3>
              <div className="grid grid-cols-3 gap-2">
                {["S", "M", "L", "XL", "2XL", "3XL"].map((size) => (
                  <button 
                    key={size} 
                    onClick={() => setSelectedSizes(prev => prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size])}
                    className={`py-1.5 text-xs font-medium border rounded transition-colors ${selectedSizes.includes(size) ? 'border-primary text-primary bg-primary/5' : 'border-border hover:border-primary hover:text-primary'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="w-full lg:w-3/4">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <p className="text-sm text-muted-foreground">Showing {filteredProducts.length} products</p>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border transition-colors border-border text-muted-foreground hover:border-primary/40">
                  <Table2 className="w-4 h-4" /> Compare
                </button>
                <select 
                  className="h-9 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm outline-none focus:ring-1 focus:ring-primary cursor-pointer text-foreground"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option>Newest</option>
                  <option>Popular</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col">
              <Link to={`/product/${product.id}`} className="block relative aspect-square bg-muted overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold absolute top-3 left-3 bg-primary text-primary-foreground text-[10px]">
                  Customizable
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                <h3 className="font-bold text-sm text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-[11px] text-muted-foreground mb-2">{product.spec}</p>
                <p className="font-bold text-foreground mt-auto">From {product.price}</p>
                <Link to={`/design-studio/${product.id}`} className="w-full mt-3">
                  <Button className="w-full h-8 text-xs font-semibold">
                    Customize Now
                  </Button>
                </Link>
              </div>
            </div>
          ))}
            </div>
            
            <div className="mt-8 flex justify-center">
              <Button variant="outline" className="font-semibold">Load More Products</Button>
            </div>
          </div>
        </div>

        <div className="mt-16 bg-amber-500/10 rounded-2xl border border-amber-500/20 p-8 text-center">
          <h3 className="font-bold text-xl text-foreground mb-2">
            Save More With Bundles — Up to 30% Off
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            Mix and match products for bigger discounts
          </p>
          <Link to="/bundles">
            <Button className="bg-amber-500 hover:bg-amber-600 text-white px-8 font-semibold">
              View Bundles
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Products;
