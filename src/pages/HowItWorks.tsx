import { useState } from "react";
import { ShoppingBag, Upload, Eye, CreditCard, Package, CheckCircle2, Code2, Globe2, ShieldCheck, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const HowItWorks = () => {
  const [activeTab, setActiveTab] = useState<"individuals" | "businesses">("individuals");

  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="How It Works"
        description="From idea to delivery — here's the complete process of how AfrPrint works for individuals and businesses."
        canonical="/how-it-works"
      />
      <div className="bg-[#0f172a] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">How It Works</h1>
          <p className="text-white/60 text-lg">From idea to delivery — here's the complete process</p>
        </div>
      </div>
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-center mb-16">
          <div className="bg-muted rounded-xl p-1.5 flex gap-1">
            <button 
              onClick={() => setActiveTab("individuals")}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === "individuals" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              For Individuals
            </button>
            <button 
              onClick={() => setActiveTab("businesses")}
              className={`px-6 py-3 rounded-lg text-sm font-semibold transition-all ${activeTab === "businesses" ? "bg-primary text-primary-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
            >
              For Businesses
            </button>
          </div>
        </div>

        {activeTab === "individuals" ? (
          <>
            <div className="space-y-12 mb-20">
              <div className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <ShoppingBag className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step 1</div>
                  <h3 className="font-bold text-xl text-foreground mb-2">Choose Your Product</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Browse our catalog of 100+ customizable products. T-shirts, mugs, phone cases, canvas prints, bags, and more. Select the one that fits your vision.</p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Upload className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step 2</div>
                  <h3 className="font-bold text-xl text-foreground mb-2">Upload or Pick a Design</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Upload your own design file (PNG, JPG, PDF, SVG) or browse our library of hundreds of ready-made designs. Use our design tool to customize placement, size, text, and colors.</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Eye className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step 3</div>
                  <h3 className="font-bold text-xl text-foreground mb-2">Preview Your Order</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">See exactly what your finished product will look like with our live mockup preview. Front, back, side views — no surprises when it arrives.</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <CreditCard className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step 4</div>
                  <h3 className="font-bold text-xl text-foreground mb-2">Pay Securely</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Checkout with Paystack, Flutterwave, or any major card. All payments are 256-bit SSL encrypted. We never store your card details.</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Package className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step 5</div>
                  <h3 className="font-bold text-xl text-foreground mb-2">Delivered to Your Door</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">We print, inspect for quality, package, and ship. Track your order at every stage. Delivery across all 36 Nigerian states and 20+ African countries.</p>
                </div>
              </div>
            </div>

            <div className="text-center">
              <Link to="/design-studio">
                <Button size="lg" className="font-semibold px-8">Start Your First Order</Button>
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-12 mb-20">
              <div className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Code2 className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step 1</div>
                  <h3 className="font-bold text-xl text-foreground mb-2">Connect Your Store</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Integrate our API with your Shopify, WooCommerce, Wix, or custom website. Setup takes minutes with our developer-friendly documentation.</p>
                </div>
              </div>
              
              <div className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Globe2 className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step 2</div>
                  <h3 className="font-bold text-xl text-foreground mb-2">Publish Products</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">Push our products to your store with your custom designs. Set your own retail prices and profit margins.</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <Zap className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step 3</div>
                  <h3 className="font-bold text-xl text-foreground mb-2">Automated Orders</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">When a customer buys from your store, the order is automatically routed to our facility. You do nothing.</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <ShieldCheck className="w-7 h-7 text-primary" />
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">Step 4</div>
                  <h3 className="font-bold text-xl text-foreground mb-2">White-Label Fulfillment</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">We print, pack, and ship directly to your customer under your brand name. They'll never know we exist.</p>
                </div>
              </div>
            </div>
            
            <div className="text-center">
              <Link to="/api-docs">
                <Button size="lg" className="font-semibold px-8">View API Documentation</Button>
              </Link>
            </div>
          </>
        )}

        <div className="mt-20 mb-20">
          <h2 className="font-bold text-2xl md:text-3xl text-foreground text-center mb-10">Production Timeline</h2>
          <div className="overflow-x-auto pb-4">
            <div className="flex gap-2 min-w-[700px]">
              {[
                { title: "Order Placed", day: "Day 0", active: true },
                { title: "Design Review", day: "Day 0", active: true },
                { title: "Print Queue", day: "Day 1", num: "3" },
                { title: "Printing", day: "Day 1–2", num: "4" },
                { title: "Quality Check", day: "Day 2", num: "5" },
                { title: "Packaging", day: "Day 2–3", num: "6" },
                { title: "Shipped", day: "Day 3", num: "7" },
                { title: "Out for Delivery", day: "Day 4–5", num: "8" },
                { title: "Delivered", day: "Day 4–7", num: "9", last: true }
              ].map((step, i) => (
                <div key={i} className="flex-1 text-center">
                  <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center mb-2 ${step.active ? 'bg-green-500 text-white' : 'bg-muted text-muted-foreground'}`}>
                    {step.active ? <CheckCircle2 className="w-4 h-4" /> : <span className="text-xs font-bold">{step.num}</span>}
                  </div>
                  <p className="text-xs font-semibold text-foreground">{step.title}</p>
                  <p className="text-[10px] text-muted-foreground">{step.day}</p>
                  {!step.last && <div className="h-0.5 bg-border mt-4"></div>}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl border border-border p-8 md:p-12 text-center mb-12">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-green-500/10 flex items-center justify-center mb-4">
            <CheckCircle2 className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="font-bold text-2xl text-foreground mb-4">Quality Guarantee</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Every product goes through a multi-point quality inspection before it leaves our facility. We check print clarity, color accuracy, alignment, and material quality. If it's not right, we reprint it — no questions asked.
          </p>
        </div>
      </div>
    </div>
  );
};

export default HowItWorks;