import { useEffect, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { products } from "./Products";
import { CheckCircle2, ShieldCheck, Truck, Palette, Upload, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useToast } from "@/components/ui/use-toast";
import { SEOHead } from "@/components/SEOHead";
import { catalog, type Product as ApiProduct } from "@/lib/api";
import { cart } from "@/lib/cart";
import { formatNaira, isBuyable, statusLabel, useCatalog } from "@/lib/catalog";
import { hexForColor, productImage } from "@/lib/images";

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id)) || products[0];

  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isReadyMade = searchParams.get('readyMade') === 'true';
  const designTitle = searchParams.get('designTitle') || '';
  const designPriceStr = searchParams.get('designPrice') || 'Free';
  const designImg = searchParams.get('designImg') || '';

  // Live product (price + real color/size variants) from the backend.
  const [apiProduct, setApiProduct] = useState<ApiProduct | null>(null);
  useEffect(() => {
    let off = false;
    catalog.product(product.id).then((p) => !off && setApiProduct(p)).catch(() => {});
    return () => { off = true; };
  }, [product.id]);

  const basePriceNum = apiProduct?.price ?? (parseInt(product.price.replace(/[^\d]/g, '')) || 0);
  const designPriceNum = designPriceStr.toLowerCase() === 'free' ? 0 : parseInt(designPriceStr.replace(/[^\d]/g, '')) || 0;
  const totalPriceNum = basePriceNum + designPriceNum;
  const totalPriceStr = `₦${totalPriceNum.toLocaleString()}`;

  const [pickedColor, setSelectedColor] = useState("");
  const [pickedSize, setSelectedSize] = useState("");
  const variants = apiProduct?.variants ?? [];
  const colors = [...new Set(variants.map((v) => v.color))];
  const selectedColorName = colors.find((c) => c.toLowerCase() === pickedColor.toLowerCase()) ?? colors[0] ?? "";
  const sizes = variants.filter((v) => v.color === selectedColorName).map((v) => v.size);
  const selectedSize = sizes.includes(pickedSize) ? pickedSize : sizes.includes("M") ? "M" : sizes[0] ?? "";
  const selectedColor = selectedColorName.toLowerCase();
  const hexOfColor = (name: string) => variants.find((v) => v.color === name)?.colorHex ?? hexForColor(name);
  const status = apiProduct?.status ?? product.status;
  const buyable = isBuyable({ status });
  // A real photo (uploaded in the admin panel) wins; otherwise a clean mock-up in the chosen colour.
  const photo = apiProduct?.image ?? "";
  const imageFor = (colorName: string) => productImage({ name: product.name, image: photo }, hexOfColor(colorName));
  const { products: catalogList } = useCatalog();
  const [quantity, setQuantity] = useState(1);
  const { toast } = useToast();

  const handleAddToCart = () => {
    const variant = variants.find((v) => v.color === selectedColorName && v.size === selectedSize);
    if (!buyable) {
      toast({ title: statusLabel(status), description: "This product can't be ordered yet.", variant: "destructive" });
      return;
    }
    if (!apiProduct || !variant) {
      toast({ title: "Please wait", description: "Product options are still loading.", variant: "destructive" });
      return;
    }
    if (!variant.inStock) {
      toast({ title: "Out of stock", description: "That color/size is unavailable right now.", variant: "destructive" });
      return;
    }
    cart.add({
      productId: product.id,
      name: isReadyMade && designTitle ? `${designTitle} on ${product.name}` : product.name,
      image: isReadyMade && designImg ? designImg : imageFor(selectedColorName),
      color: variant.color,
      size: variant.size,
      unitPrice: apiProduct.price,
      quantity,
      designLabel: isReadyMade ? designTitle : undefined,
      designUrl: isReadyMade && /^https?:\/\//i.test(designImg) ? designImg : undefined,
    });
    toast({
      title: "Added to cart!",
      description: `${quantity}x ${product.name} (${variant.color}, ${variant.size}) added.`,
    });
  };

  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title={product.name}
        description={`Our premium ${product.name.toLowerCase()} is built for durability and ultimate comfort. ${product.spec}`}
        canonical={`/product/${product.id}`}
        ogImage={photo || undefined}
      />
      <div className="bg-[#0f172a] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-sm text-white/60 mb-6">
            <Link to="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <Link to="/products" className="hover:text-white">Products</Link>
            <span>/</span>
            <span className="text-white">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            <div className="aspect-square bg-muted rounded-2xl overflow-hidden border border-border relative flex items-center justify-center">
              <img 
                src={isReadyMade && designImg ? designImg : imageFor(selectedColorName)}
                alt={product.name} 
                className="absolute inset-0 w-full h-full object-cover transition-opacity duration-300"
              />
            </div>
            {!isReadyMade && !photo && colors.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {colors.slice(0, 8).map((c) => (
                  <button key={c} title={c} onClick={() => setSelectedColor(c)} className={`aspect-square bg-muted rounded-xl overflow-hidden border-2 ${selectedColorName === c ? "border-primary" : "border-transparent hover:border-primary/40"}`}>
                    <img src={imageFor(c)} alt={`${product.name} in ${c}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div>
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-3">
                <span className={`px-2.5 py-1 rounded text-xs font-bold uppercase tracking-wider ${buyable ? "bg-primary/10 text-primary" : status === "COMING_SOON" ? "bg-amber-100 text-amber-700" : "bg-slate-200 text-slate-700"}`}>{buyable ? "Best Seller" : statusLabel(status)}</span>
                <span className="text-muted-foreground text-sm flex items-center gap-1">
                  <span className="text-amber-400">★</span> 4.9 (128 reviews)
                </span>
              </div>
              <h1 className="font-extrabold text-3xl sm:text-4xl text-foreground mb-4">
                {isReadyMade ? `${designTitle} on ${product.name}` : product.name}
              </h1>
              
              {isReadyMade ? (
                <div className="bg-muted/50 p-5 rounded-xl border border-border mb-4">
                  <h3 className="font-semibold text-sm mb-3">Pricing Breakdown</h3>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Base Product</span>
                    <span className="font-medium">{formatNaira(basePriceNum)}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-3 pb-3 border-b border-border">
                    <span className="text-muted-foreground">Design ({designTitle})</span>
                    <span className="font-medium">{designPriceStr}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-foreground">Total Price</span>
                    <span className="font-bold text-2xl text-primary">{totalPriceStr}</span>
                  </div>
                </div>
              ) : (
                <p className="text-2xl font-bold text-foreground">{formatNaira(basePriceNum)}</p>
              )}
            </div>

            <div className="space-y-6 mb-8">
              {colors.length > 1 && (
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-semibold text-foreground">Color: <span className="text-muted-foreground capitalize">{selectedColor}</span></span>
                  </div>
                  <div className="flex gap-3">
                    {colors.map((color) => (
                      <button 
                        key={color}
                        title={color}
                        onClick={() => setSelectedColor(color)}
                        className={`w-10 h-10 rounded-full border-2 transition-all ${selectedColorName === color ? 'border-primary scale-110' : 'border-border hover:border-primary/50'}`}
                        style={{ backgroundColor: hexOfColor(color) }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold text-foreground">Size</span>
                  <Dialog>
                    <DialogTrigger asChild>
                      <button className="text-sm text-primary hover:underline">Size Guide</button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Size Guide - T-Shirts</DialogTitle>
                      </DialogHeader>
                      <div className="mt-4">
                        <table className="w-full text-sm text-left">
                          <thead className="bg-muted/50">
                            <tr>
                              <th className="p-2">Size</th>
                              <th className="p-2">Chest (in)</th>
                              <th className="p-2">Length (in)</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b"><td className="p-2 font-medium">S</td><td className="p-2">34-36</td><td className="p-2">27</td></tr>
                            <tr className="border-b"><td className="p-2 font-medium">M</td><td className="p-2">38-40</td><td className="p-2">28</td></tr>
                            <tr className="border-b"><td className="p-2 font-medium">L</td><td className="p-2">42-44</td><td className="p-2">29</td></tr>
                            <tr className="border-b"><td className="p-2 font-medium">XL</td><td className="p-2">46-48</td><td className="p-2">30</td></tr>
                            <tr><td className="p-2 font-medium">XXL</td><td className="p-2">50-52</td><td className="p-2">31</td></tr>
                          </tbody>
                        </table>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {sizes.map((size) => (
                    <button 
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-2 rounded-lg text-sm font-semibold border transition-all ${selectedSize === size ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-foreground border-border hover:border-primary/50'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-sm font-semibold text-foreground mb-2 block">Quantity</span>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border border-border rounded-lg bg-card">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-2 text-foreground hover:bg-muted transition-colors rounded-l-lg">-</button>
                    <span className="w-12 text-center font-semibold">{quantity}</span>
                    <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-2 text-foreground hover:bg-muted transition-colors rounded-r-lg">+</button>
                  </div>
                  <span className="text-sm text-muted-foreground">Bulk pricing available for 50+ items</span>
                </div>
              </div>
            </div>

            {buyable ? (
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                {!isReadyMade && (
                  <Link to={`/design-studio/${product.id}`} className="flex-1">
                    <Button size="lg" className="w-full font-semibold gap-2 h-14 text-base">
                      <Palette className="w-5 h-5" /> Customize This Product
                    </Button>
                  </Link>
                )}
                <Button onClick={handleAddToCart} size="lg" variant={isReadyMade ? "default" : "outline"} className="flex-1 font-semibold gap-2 h-14 text-base">
                  <ShoppingBag className="w-5 h-5" /> Add to Cart
                </Button>
              </div>
            ) : (
              <div className="mb-10 rounded-xl border border-border bg-muted/50 p-5">
                <Button disabled size="lg" variant="secondary" className="w-full h-14 text-base font-semibold">{statusLabel(status)}</Button>
                <p className="text-sm text-muted-foreground mt-3">
                  {status === "COMING_SOON" ? "This product is coming soon. We'll have it available shortly." : "This product is currently out of stock."}{" "}
                  <Link to="/products" className="text-primary hover:underline">See what's available now</Link>
                </p>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4 border-y border-border py-6 mb-8">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Delivery by GIG Logistics</p>
                  <p className="text-xs text-muted-foreground">Same day in Ibadan · 1-3 working days to other states</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Quality Guarantee</p>
                  <p className="text-xs text-muted-foreground">Free reprints for defects</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Tabs & Bulk Pricing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-border">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="flex gap-8 border-b border-border mb-8 overflow-x-auto hide-scrollbar pb-2">
              <button className="font-semibold text-primary border-b-2 border-primary pb-2 whitespace-nowrap">Description</button>
              <button className="font-medium text-muted-foreground hover:text-foreground pb-2 whitespace-nowrap">Specifications</button>
              <button className="font-medium text-muted-foreground hover:text-foreground pb-2 whitespace-nowrap">Reviews (128)</button>
              <button className="font-medium text-muted-foreground hover:text-foreground pb-2 whitespace-nowrap">FAQ</button>
            </div>
            <div className="prose prose-slate max-w-none">
              <h3 className="text-xl font-bold mb-4 text-foreground">Product Details</h3>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                Our {product.name.toLowerCase()} is built for durability and ultimate comfort. {product.spec}. Perfect for streetwear brands or anyone looking for a substantial, high-quality blank.
              </p>
              <ul className="space-y-2 text-muted-foreground mb-6">
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> {product.spec}</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Premium quality</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Customizable design</li>
                <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-primary" /> Pre-shrunk to minimize shrinkage</li>
              </ul>
            </div>
          </div>
          
          <div>
            <div className="bg-muted/50 rounded-2xl p-6 border border-border">
              <h3 className="font-bold text-lg mb-4 text-foreground">Bulk Pricing</h3>
              <p className="text-sm text-muted-foreground mb-6">Save more when you order for your team, event, or business.</p>
              
              <div className="space-y-3 mb-6 text-foreground">
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-medium">1 - 4 units</span>
                  <span className="font-bold">{totalPriceStr} <span className="text-xs font-normal text-muted-foreground">/ea</span></span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-medium text-primary">5 - 9 units (11% off)</span>
                  <span className="font-bold text-primary">₦{Math.floor(totalPriceNum * 0.89).toLocaleString()} <span className="text-xs font-normal opacity-70">/ea</span></span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-border">
                  <span className="font-medium">10 - 19 units (16% off)</span>
                  <span className="font-bold">₦{Math.floor(totalPriceNum * 0.84).toLocaleString()} <span className="text-xs font-normal text-muted-foreground">/ea</span></span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium">20+ units</span>
                  <span className="font-bold text-sm bg-primary/10 text-primary px-2 py-1 rounded">Custom Quote</span>
                </div>
              </div>
              <Button variant="outline" className="w-full">Request Custom Quote</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="bg-slate-50 py-16 dark:bg-slate-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-bold text-2xl text-foreground mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[...catalogList].filter((p) => p.id !== product.id).sort((x, y) => Number(isBuyable(y)) - Number(isBuyable(x))).slice(0, 4).map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all group block">
                <div className="aspect-square bg-muted overflow-hidden">
                  <img 
                    src={productImage(p)} 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{p.name}</h3>
                  <p className="text-muted-foreground text-sm mt-1">{isBuyable(p) ? formatNaira(p.price) : statusLabel(p.status)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;