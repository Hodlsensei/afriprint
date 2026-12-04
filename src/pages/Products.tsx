import { useState, useMemo } from "react";
import { Table2, ChevronDown, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
import { STATIC_PRODUCTS, formatNaira, isBuyable, statusLabel, useCatalog } from "@/lib/catalog";
import { hexForColor, productImage } from "@/lib/images";
/**
 * Kept for pages that still read a plain product list (cart suggestions, design studio).
 * Prices here are display strings; live prices/statuses come from useCatalog().
 */
export const products = STATIC_PRODUCTS.map((p) => ({
  ...p,
  price: formatNaira(p.price),
  image: productImage(p),
}));

const Products = () => {
  const { products: catalogProducts } = useCatalog();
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
    return catalogProducts
      .filter(p => selectedCategory === "All" || p.category === selectedCategory)
      .filter(p => p.price <= priceRange)
      .sort((a, b) => {
        // Products you can buy come first, then coming soon / out of stock.
        const open = Number(isBuyable(b)) - Number(isBuyable(a));
        if (open !== 0) return open;
        if (sortOrder === "Price: Low to High") return a.price - b.price;
        if (sortOrder === "Price: High to Low") return b.price - a.price;
        return 0;
      });
  }, [catalogProducts, selectedCategory, priceRange, sortOrder]);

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
                {["black", "white", "blue", "gray", "navy", "red", "green"].map((color) => (
                  <button 
                    key={color}
                    onClick={() => setSelectedColors(prev => prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color])}
                    className={`w-8 h-8 rounded-full border hover:scale-110 transition-transform ${selectedColors.includes(color) ? 'ring-2 ring-primary ring-offset-2' : 'border-border'}`}
                    style={{ backgroundColor: hexForColor(color) }}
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
                  src={productImage(product)} 
                  alt={product.name} 
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${isBuyable(product) ? "" : "opacity-80"}`} 
                />
                <div className={`inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold absolute top-3 left-3 text-[10px] ${isBuyable(product) ? "bg-primary text-primary-foreground" : product.status === "COMING_SOON" ? "bg-amber-500 text-white" : "bg-slate-700 text-white"}`}>
                  {isBuyable(product) ? "Customizable" : statusLabel(product.status)}
                </div>
              </Link>
              <div className="p-4 flex flex-col flex-1">
                <p className="text-xs text-muted-foreground mb-1">{product.category}</p>
                <h3 className="font-bold text-sm text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-[11px] text-muted-foreground mb-2">{product.spec}</p>
                <p className="font-bold text-foreground mt-auto">{isBuyable(product) ? formatNaira(product.price) : `From ${formatNaira(product.price)}`}</p>
                {isBuyable(product) ? (
                  <Link to={`/design-studio/${product.id}`} className="w-full mt-3">
                    <Button className="w-full h-8 text-xs font-semibold">
                      Customize Now
                    </Button>
                  </Link>
                ) : (
                  <Button disabled variant="secondary" className="w-full mt-3 h-8 text-xs font-semibold">
                    {statusLabel(product.status)}
                  </Button>
                )}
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
