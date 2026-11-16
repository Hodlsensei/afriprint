import { useEffect, useState } from "react";
import { Shield, CheckCircle2, Loader2 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/SEOHead";
import { useToast } from "@/components/ui/use-toast";
import { ApiError, orders, type Quote } from "@/lib/api";
import { cart, useCart } from "@/lib/cart";
import { formatNaira, useAuth } from "@/lib/useAuth";

const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT (Abuja)", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina",
  "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau",
  "Rivers", "Sokoto", "Taraba", "Yobe", "Zamfara",
];

type Method = "STANDARD" | "EXPRESS";
type Provider = "PAYSTACK" | "FLUTTERWAVE";

const readPromo = () => {
  try {
    return sessionStorage.getItem("afrprint_promo") ?? "";
  } catch {
    return "";
  }
};

const Checkout = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const { items, count } = useCart();

  const [form, setForm] = useState({ name: "", email: "", phone: "", line1: "", line2: "", state: "", city: "" });
  const [method, setMethod] = useState<Method>("STANDARD");
  const [provider, setProvider] = useState<Provider>("PAYSTACK");
  const [promoInput, setPromoInput] = useState(readPromo());
  const [promo, setPromo] = useState(readPromo());
  const [quotes, setQuotes] = useState<Partial<Record<Method, Quote>>>({});
  const [quoteError, setQuoteError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // Prefill from the signed-in account.
  useEffect(() => {
    if (!user) return;
    setForm((f) => ({ ...f, name: f.name || user.name, email: f.email || user.email, phone: f.phone || (user.phone ?? "") }));
  }, [user]);

  // Real totals from the server, for both delivery options.
  useEffect(() => {
    if (items.length === 0) return;
    let cancelled = false;
    const lines = cart.toLines(items);
    Promise.all(
      (["STANDARD", "EXPRESS"] as Method[]).map((m) =>
        orders.quote({ items: lines, deliveryMethod: m, promoCode: promo || undefined }).then((q) => [m, q] as const),
      ),
    )
      .then((pairs) => {
        if (cancelled) return;
        setQuotes(Object.fromEntries(pairs));
        setQuoteError("");
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const message = err instanceof ApiError ? err.message : "Could not reach the server";
        if (promo && /promo/i.test(message)) {
          toast({ title: "Promo code not applied", description: message, variant: "destructive" });
          setPromo("");
          setPromoInput("");
        } else {
          setQuoteError(message);
        }
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, promo]);

  const quote = quotes[method];

  const applyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    setPromo(code);
    try {
      if (code) sessionStorage.setItem("afrprint_promo", code);
      else sessionStorage.removeItem("afrprint_promo");
    } catch {
      /* ignore */
    }
  };

  const placeOrder = async () => {
    const missing = (["name", "email", "phone", "line1", "state", "city"] as const).filter((k) => !form[k].trim());
    if (missing.length) {
      toast({ title: "Missing details", description: "Please fill in your name, email, phone, address, state and city.", variant: "destructive" });
      return;
    }
    setSubmitting(true);
    try {
      const res = await orders.checkout({
        customer: { name: form.name, email: form.email, phone: form.phone },
        shipping: { line1: form.line1, line2: form.line2 || undefined, state: form.state, city: form.city },
        deliveryMethod: method,
        paymentProvider: provider,
        promoCode: promo || undefined,
        items: cart.toLines(items),
      });

      // The confirmation page reads this when the gateway redirect doesn't carry the order.
      try {
        sessionStorage.setItem("afrprint_last_order", JSON.stringify({ order: res.order, provider }));
        sessionStorage.removeItem("afrprint_promo");
      } catch {
        /* ignore */
      }
      cart.clear();

      if (res.payment?.authorizationUrl) {
        window.location.assign(res.payment.authorizationUrl);
        return;
      }
      toast({ title: "Order created", description: res.paymentError ?? "Payment could not be started. You can retry on the next page." });
      navigate(`/order-confirmation?order=${encodeURIComponent(res.order.orderNumber)}`);
    } catch (err) {
      toast({
        title: "Could not place order",
        description: err instanceof ApiError ? err.message : "Something went wrong. Please try again.",
        variant: "destructive",
      });
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-background min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-bold text-xl text-foreground mb-2">Your cart is empty</h1>
          <p className="text-muted-foreground mb-6">Add something to your cart before checking out.</p>
          <Link to="/products"><Button>Browse products</Button></Link>
        </div>
      </div>
    );
  }

  const optionClass = (active: boolean) =>
    `flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all ${active ? "border-primary bg-primary/5" : "border-border hover:border-primary/30"}`;

  return (
    <div className="bg-background min-h-screen">
      <SEOHead
        title="Secure Checkout"
        description="Securely complete your order on AfrPrint."
        canonical="/checkout"
        noIndex={true}
      />
      <header className="border-b border-border bg-card px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-extrabold text-sm">AP</span>
          </div>
          <span className="font-bold text-foreground">AfrPrint</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Shield className="w-3.5 h-3.5 text-green-500" />
          Secure Checkout
        </div>
      </header>

      <div className="bg-muted px-4 py-3">
        <div className="max-w-4xl mx-auto flex items-center gap-2 text-xs">
          <Link to="/cart" className="text-green-600 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Cart
          </Link>
          <span className="text-muted-foreground mx-1">→</span>
          <span className="text-primary font-semibold">Delivery</span>
          <span className="text-muted-foreground mx-1">→</span>
          <span className="text-muted-foreground">Payment</span>
          <span className="text-muted-foreground mx-1">→</span>
          <span className="text-muted-foreground">Confirmed</span>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid lg:grid-cols-[1fr_360px] gap-8">
          <div className="space-y-6">
            <div className="bg-card rounded-xl border border-border p-6 space-y-4">
              <h2 className="font-bold text-lg text-foreground">Delivery Information</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Input placeholder="Full Name" value={form.name} onChange={set("name")} autoComplete="name" />
                <Input type="email" placeholder="Email Address" value={form.email} onChange={set("email")} autoComplete="email" />
              </div>
              <Input placeholder="Phone Number" value={form.phone} onChange={set("phone")} autoComplete="tel" />
              <Input placeholder="Address Line 1" value={form.line1} onChange={set("line1")} autoComplete="address-line1" />
              <Input placeholder="Address Line 2 (optional)" value={form.line2} onChange={set("line2")} autoComplete="address-line2" />
              <div className="grid sm:grid-cols-2 gap-4">
                <select
                  value={form.state}
                  onChange={set("state")}
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  <option value="">State</option>
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <Input placeholder="City / Area" value={form.city} onChange={set("city")} />
              </div>
              {!user && (
                <p className="text-xs text-muted-foreground">
                  Have an account? <Link to="/auth?next=/checkout" className="text-primary underline">Sign in</Link> to use it for this order and see it in your account.
                </p>
              )}
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-bold text-lg text-foreground mb-4">Delivery Method</h2>
              <div className="space-y-3">
                <label className={optionClass(method === "STANDARD")}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="delivery" className="accent-primary" checked={method === "STANDARD"} onChange={() => setMethod("STANDARD")} />
                    <div>
                      <p className="font-semibold text-sm text-foreground">Standard Delivery</p>
                      <p className="text-xs text-muted-foreground">3–5 business days</p>
                    </div>
                  </div>
                  <span className="font-semibold text-sm text-foreground">{quotes.STANDARD ? formatNaira(quotes.STANDARD.shippingFee) : "…"}</span>
                </label>
                <label className={optionClass(method === "EXPRESS")}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="delivery" className="accent-primary" checked={method === "EXPRESS"} onChange={() => setMethod("EXPRESS")} />
                    <div>
                      <p className="font-semibold text-sm text-foreground">Express Delivery</p>
                      <p className="text-xs text-muted-foreground">Same-day / Next day (Lagos)</p>
                    </div>
                  </div>
                  <span className="font-semibold text-sm text-foreground">{quotes.EXPRESS ? formatNaira(quotes.EXPRESS.shippingFee) : "…"}</span>
                </label>
              </div>
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-bold text-lg text-foreground mb-4">Payment Method</h2>
              <div className="space-y-3">
                <label className={optionClass(provider === "PAYSTACK")}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" className="accent-primary" checked={provider === "PAYSTACK"} onChange={() => setProvider("PAYSTACK")} />
                    <div>
                      <p className="font-semibold text-sm text-foreground">Paystack</p>
                      <p className="text-xs text-muted-foreground">Cards, bank transfer, USSD</p>
                    </div>
                  </div>
                </label>
                <label className={optionClass(provider === "FLUTTERWAVE")}>
                  <div className="flex items-center gap-3">
                    <input type="radio" name="payment" className="accent-primary" checked={provider === "FLUTTERWAVE"} onChange={() => setProvider("FLUTTERWAVE")} />
                    <div>
                      <p className="font-semibold text-sm text-foreground">Flutterwave</p>
                      <p className="text-xs text-muted-foreground">All African payment methods</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {quoteError && <p className="text-sm text-destructive bg-destructive/10 rounded-lg p-3">{quoteError}</p>}

            <Button className="w-full h-14 text-base font-semibold gap-2" onClick={placeOrder} disabled={submitting || !quote || !!quoteError}>
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
              {submitting ? "Placing order…" : `Place Order — ${quote ? formatNaira(quote.total) : "…"}`}
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              🔒 256-bit SSL Secured. By placing this order, you agree to our <Link className="text-primary underline" to="/terms">Terms & Conditions</Link>.
            </p>
          </div>

          <div>
            <div className="bg-card rounded-xl border border-border p-5 sticky top-24">
              <h3 className="font-bold text-foreground mb-3">{count} {count === 1 ? "Item" : "Items"}</h3>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map((i) => (
                  <div key={i.key} className="flex items-center gap-3">
                    <img src={i.image} alt={i.name} className="w-12 h-12 rounded-lg object-cover bg-muted shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-foreground truncate">{i.name}</p>
                      <p className="text-xs text-muted-foreground">{i.color} / {i.size} · Qty {i.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-2 text-sm mb-4 border-t border-border pt-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">{quote ? formatNaira(quote.subtotal) : "…"}</span>
                </div>
                {quote && quote.discount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({quote.promoCode})</span>
                    <span className="font-semibold">-{formatNaira(quote.discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold">{quote ? formatNaira(quote.shippingFee) : "…"}</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="font-bold text-lg text-foreground">{quote ? formatNaira(quote.total) : "…"}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Input
                  className="h-8 text-xs"
                  placeholder="Promo code"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && applyPromo()}
                />
                <Button variant="outline" className="h-8 text-xs shrink-0" onClick={applyPromo}>Apply</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
