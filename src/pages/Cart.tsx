import { useEffect, useState } from "react";
import { ShoppingBag, Trash2, Edit2, ShieldCheck, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/SEOHead";
import { isBuyable, statusLabel, useCatalog } from "@/lib/catalog";
import { productImage } from "@/lib/images";
import { ApiError, orders, type Quote } from "@/lib/api";
import { cart, useCart } from "@/lib/cart";
import { formatNaira } from "@/lib/useAuth";

const PROMO_KEY = "afrprint_promo";
const readPromo = () => {
  try {
    return sessionStorage.getItem(PROMO_KEY) ?? "";
  } catch {
    return "";
  }
};

const Cart = () => {
  const { products: catalogProducts } = useCatalog();
  const { items, count, subtotal } = useCart();
  const [promoInput, setPromoInput] = useState(readPromo());
  const [promo, setPromo] = useState(readPromo());
  const [promoError, setPromoError] = useState("");
  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoteError, setQuoteError] = useState("");

  // Ask the server for the real totals whenever the cart or promo changes.
  useEffect(() => {
    if (items.length === 0) {
      setQuote(null);
      setQuoteError("");
      return;
    }
    let cancelled = false;
    const timer = setTimeout(() => {
      orders
        .quote({ items: cart.toLines(items), promoCode: promo || undefined })
        .then((q) => {
          if (cancelled) return;
          setQuote(q);
          setQuoteError("");
          setPromoError("");
        })
        .catch((err: unknown) => {
          if (cancelled) return;
          const message = err instanceof ApiError ? err.message : "Could not reach the server";
          if (promo && /promo/i.test(message)) {
            setPromoError(message);
            setPromo("");
            try {
              sessionStorage.removeItem(PROMO_KEY);
            } catch {
              /* ignore */
            }
          } else {
            setQuote(null);
            setQuoteError(message);
          }
        });
    }, 250);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [items, promo]);

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    setPromoError("");
    setPromo(code);
    try {
      if (code) sessionStorage.setItem(PROMO_KEY, code);
      else sessionStorage.removeItem(PROMO_KEY);
    } catch {
      /* ignore */
    }
  };

  const discount = quote?.discount ?? 0;
  const total = quote?.total ?? subtotal;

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
          Your Cart <span className="text-muted-foreground font-normal text-lg">({count} {count === 1 ? "item" : "items"})</span>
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

            {items.map((item) => (
              <div key={item.key} className="grid grid-cols-1 md:grid-cols-12 gap-4 py-4 border-b border-border items-center">
                <div className="col-span-1 md:col-span-6 flex gap-4">
                  <div className="w-24 h-24 rounded-lg bg-muted border border-border overflow-hidden shrink-0 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {item.designLabel && (
                      <div className="absolute inset-2 border border-dashed border-primary/50 bg-primary/10 rounded flex items-center justify-center">
                        <span className="text-[8px] font-bold text-primary text-center">{item.designLabel}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col justify-center">
                    <h3 className="font-bold text-foreground">{item.name}</h3>
                    <p className="text-sm text-muted-foreground">Color: {item.color} | Size: {item.size}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <Link to={`/design-studio/${item.productId}`} className="text-xs font-semibold text-primary flex items-center gap-1 hover:underline">
                        <Edit2 className="w-3 h-3" /> Edit Design
                      </Link>
                      <button onClick={() => cart.remove(item.key)} className="text-xs font-semibold text-destructive flex items-center gap-1 hover:underline">
                        <Trash2 className="w-3 h-3" /> Remove
                      </button>
                    </div>
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2 flex justify-start md:justify-center">
                  <div className="flex items-center border border-border rounded-lg bg-card overflow-hidden">
                    <button onClick={() => cart.setQuantity(item.key, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-muted font-medium">-</button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button onClick={() => cart.setQuantity(item.key, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-foreground hover:bg-muted font-medium">+</button>
                  </div>
                </div>
                <div className="col-span-1 md:col-span-2 text-left md:text-right text-sm text-muted-foreground hidden md:block">
                  {formatNaira(item.unitPrice)}
                </div>
                <div className="col-span-1 md:col-span-2 text-right font-bold text-foreground">
                  {formatNaira(item.unitPrice * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
              <h3 className="font-bold text-lg text-foreground mb-4">Order Summary</h3>

              {quoteError && (
                <p className="text-sm text-destructive bg-destructive/10 rounded-lg p-3 mb-4">{quoteError}</p>
              )}

              <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span className="text-foreground font-medium">{formatNaira(quote?.subtotal ?? subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({quote?.promoCode})</span>
                    <span className="font-medium">-{formatNaira(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Delivery (GIG Logistics)</span>
                  <span className="text-foreground font-medium">{items.length > 0 ? "Calculated at checkout" : "₦0"}</span>
                </div>
                <div className="pt-3 border-t border-border flex justify-between items-center">
                  <span className="font-bold text-foreground text-base">Total</span>
                  <span className="font-bold text-xl text-foreground">{formatNaira(items.length > 0 ? total : 0)}</span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs font-medium text-muted-foreground mb-2">Estimated Delivery: <span className="text-foreground">3–5 business days</span></p>
                <div className="flex gap-2">
                  <Input
                    placeholder="Discount code"
                    className="h-10"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                  />
                  <Button variant="secondary" className="font-semibold" onClick={applyPromo}>Apply</Button>
                </div>
                {promoError && <p className="text-xs text-destructive mt-2">{promoError}</p>}
              </div>

              {items.length === 0 ? (
                <Button className="w-full h-12 text-base font-semibold mb-4" disabled>
                  Proceed to Checkout
                </Button>
              ) : (
                <Link to="/checkout" className="block w-full mb-4">
                  <Button className="w-full h-12 text-base font-semibold" disabled={!!quoteError}>
                    Proceed to Checkout
                  </Button>
                </Link>
              )}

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
            {[...catalogProducts].sort((x, y) => Number(isBuyable(y)) - Number(isBuyable(x))).slice(0, 4).map((p) => (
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

export default Cart;
