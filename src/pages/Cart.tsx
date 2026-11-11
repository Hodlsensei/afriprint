import { useState } from "react";
import { ShoppingBag, Trash2, Edit2, ShieldCheck, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/SEOHead";
import { products } from "./Products";

const Cart = () => {
  const [items, setItems] = useState([
    {
      id: 1,
      name: "Premium Heavyweight T-Shirt",
      color: "Black",
      size: "L",
      price: 7500,
      quantity: 1,
      image: "https://vibe.filesafe.space/1779608567073341451/assets/351623ee-36e8-4e00-b3ee-223dc7878f21.jpg",
      design: "YOUR DESIGN"
    },
    {
      id: 2,
      name: "Ceramic Coffee Mug",
      color: "White",
      size: "11oz",
      price: 4200,
      quantity: 2,
      image: "https://vibe.filesafe.space/1779608567073341451/assets/8d3c9994-da9b-4933-9517-141a4d3a4967.jpg",
      design: "YOUR LOGO"
    }
  ]);

  const updateQuantity = (id: number, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = items.length > 0 ? 2500 : 0;
  const total = subtotal + shipping;

  return (
    <div className="bg-background min-h-screen pb-20">
      <SEOHead 
        title="Your Cart"
        description="Review your custom print-on-demand products before securely checking out."
        canonical="/cart"
        noIndex={true}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
          <Link className="text-foreground font-semibold" to="/cart">Cart</Link>
          <span>→</span>
          <Link className="hover:text-foreground" to="/checkout">Checkout</Link>
          <span>→</span>
          <span>Confirmation</span>
        </div>
        
        <h1 className="font-extrabold text-2xl md:text-3xl text-foreground mb-8">
          Your Cart <span className="text-muted-foreground font-normal text-lg">({items.length} items)</span>
        </h1>
        
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-border text-sm font-semibold text-muted-foreground">
              <div className="col-span-6">Product</div>
              <div className="col-span-2 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
              <div className="col-span-2 text-right">Total</div>
            </div>

            {items.length === 0 && (
              <div className="text-center py-12 bg-card rounded-xl border border-border">
                <ShoppingBag className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-bold text-lg mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground mb-6">Looks like you haven't added any custom designs yet.</p>
                <Link to="/products">
                  <Button>Start Designing</Button>
                </Link>
              </div>
            )}
            {items.length > 0 && items.map((item) => (
                <div key={item.id} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-4 border-b border-border items-center">
                  <div className="col-span-1 md:col-span-6 flex gap-4">
                    <div className="w-24 h-24 rounded-lg bg-muted border border-border overflow-hidden shrink-0 relative">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      <div className="absolute inset-2 border border-dashed border-primary/50 bg-primary/10 rounded flex items-center justify-center">
                        <span className="text-[8px] font-bold text-primary">{item.design}</span>
                      </div>
                    </div>
                    <div className="flex flex-col justify-center">
                      <h3 className="font-bold text-foreground">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">Color: {item.color} | Size: {item.size}</p>
                      <div className="flex items-center gap-3 mt-2">
                        <Link to="/design-studio" className="text-xs font-semibold text-primary flex items-center gap-1 hover:underline">
                          <Edit2 className="w-3 h-3" /> Edit Design
                        </Link>
                        <button onClick={() => removeItem(item.id)} className="text-xs font-semibold text-destructive flex items-center gap-1 hover:underline">
                          <Trash2 className="w-3 h-3" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-1 md:col-span-2 flex justify-start md:justify-center">
                    <div className="flex items-center border border-border rounded-lg bg-card overflow-hidden">
                      <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-muted font-medium">-</button>
                      <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-muted font-medium">+</button>
                    </div>
                  </div>
                  <div className="col-span-1 md:col-span-2 text-left md:text-right text-sm text-muted-foreground hidden md:block">
                    ₦{item.price.toLocaleString()}
                  </div>
                  <div className="col-span-1 md:col-span-2 text-right font-bold text-foreground">
                    ₦{(item.price * item.quantity).toLocaleString()}
                  </div>
                </div>
              ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
              <h3 className="font-bold text-lg text-foreground mb-4">Order Summary</h3>
              
              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-foreground font-medium">₦{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping Estimate</span>
                  <span className="text-foreground font-medium">₦{shipping.toLocaleString()}</span>
                </div>
                <div className="pt-3 border-t border-border flex justify-between items-center">
                  <span className="font-bold text-foreground text-base">Total</span>
                  <span className="font-bold text-xl text-foreground">₦{total.toLocaleString()}</span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs font-medium text-muted-foreground mb-2">Estimated Delivery: <span className="text-foreground">Oct 12 - Oct 15</span></p>
                <div className="flex gap-2">
                  <Input placeholder="Discount code" className="h-10" />
                  <Button variant="secondary" className="font-semibold">Apply</Button>
                </div>
              </div>

              <Link to="/checkout" className="block w-full mb-4">
                <Button className="w-full h-12 text-base font-semibold" disabled={items.length === 0}>
                  Proceed to Checkout
                </Button>
              </Link>
              
              <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground mb-6">
                <Lock className="w-3 h-3" /> 256-bit SSL Secured Checkout
              </div>

              <div className="bg-primary/5 rounded-xl p-4 border border-primary/10 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <h4 className="font-semibold text-sm text-foreground">Quality Guarantee</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">Free reprints if quality falls short of our standards.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upsell Section */}
        <div className="mt-20">
          <h2 className="font-bold text-2xl text-foreground mb-8">You might also want</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {products.slice(6, 10).map((p) => (
              <Link key={p.id} to={`/product/${p.id}`} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all group block">
                <div className="aspect-square bg-muted overflow-hidden">
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-foreground group-hover:text-primary transition-colors">{p.name}</h3>
                  <p className="text-muted-foreground text-sm mt-1">From {p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;