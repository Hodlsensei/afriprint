import { useState } from "react";
import { Calculator, ChevronDown, ChevronRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const Pricing = () => {
  const [quantity, setQuantity] = useState(10);
  const [activeTab, setActiveTab] = useState<"individual" | "business">("individual");
  
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Simple, Transparent Pricing"
        description="No hidden fees. No surprises. Just honest pricing. See our individual and business pricing plans."
        canonical="/pricing"
      />
      <div className="bg-[#0f172a] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-white/60 text-lg mb-8">
            No hidden fees. No surprises. Just honest pricing.
          </p>
          <div className="bg-white/10 rounded-xl p-1.5 inline-flex gap-1">
            <button 
              onClick={() => setActiveTab("individual")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === "individual" ? "bg-primary text-white" : "text-white/60 hover:text-white"}`}>
              Individual
            </button>
            <button 
              onClick={() => setActiveTab("business")}
              className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === "business" ? "bg-primary text-white" : "text-white/60 hover:text-white"}`}>
              Business
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {activeTab === "individual" ? (
          <div className="bg-card rounded-2xl border border-border overflow-hidden mb-12">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="text-left px-4 py-3 font-semibold text-foreground">Product</th>
                    <th className="text-center px-4 py-3 font-semibold text-foreground">Base</th>
                    <th className="text-center px-4 py-3 font-semibold text-foreground">Custom Fee</th>
                    <th className="text-center px-4 py-3 font-semibold text-foreground">1–4 units</th>
                    <th className="text-center px-4 py-3 font-semibold text-foreground">5–9 units</th>
                    <th className="text-center px-4 py-3 font-semibold text-foreground">10–19 units</th>
                    <th className="text-center px-4 py-3 font-semibold text-foreground">20+</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">Classic T-Shirt</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">₦4,200</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">+₦1,200</td>
                    <td className="px-4 py-3 text-center font-semibold text-foreground">₦5,400</td>
                    <td className="px-4 py-3 text-center text-foreground">₦4,800</td>
                    <td className="px-4 py-3 text-center text-foreground">₦4,560</td>
                    <td className="px-4 py-3 text-center text-primary font-semibold">Custom</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">Premium Hoodie</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">₦10,800</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">+₦3,600</td>
                    <td className="px-4 py-3 text-center font-semibold text-foreground">₦14,400</td>
                    <td className="px-4 py-3 text-center text-foreground">₦12,960</td>
                    <td className="px-4 py-3 text-center text-foreground">₦12,120</td>
                    <td className="px-4 py-3 text-center text-primary font-semibold">Custom</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">Ceramic Mug</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">₦3,000</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">+₦1,200</td>
                    <td className="px-4 py-3 text-center font-semibold text-foreground">₦4,200</td>
                    <td className="px-4 py-3 text-center text-foreground">₦3,780</td>
                    <td className="px-4 py-3 text-center text-foreground">₦3,528</td>
                    <td className="px-4 py-3 text-center text-primary font-semibold">Custom</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">Phone Case</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">₦4,200</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">+₦1,800</td>
                    <td className="px-4 py-3 text-center font-semibold text-foreground">₦6,000</td>
                    <td className="px-4 py-3 text-center text-foreground">₦5,400</td>
                    <td className="px-4 py-3 text-center text-foreground">₦5,040</td>
                    <td className="px-4 py-3 text-center text-primary font-semibold">Custom</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">Canvas Print</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">₦14,400</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">+₦3,600</td>
                    <td className="px-4 py-3 text-center font-semibold text-foreground">₦18,000</td>
                    <td className="px-4 py-3 text-center text-foreground">₦16,200</td>
                    <td className="px-4 py-3 text-center text-foreground">₦15,120</td>
                    <td className="px-4 py-3 text-center text-primary font-semibold">Custom</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">Tote Bag</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">₦3,600</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">+₦1,200</td>
                    <td className="px-4 py-3 text-center font-semibold text-foreground">₦4,800</td>
                    <td className="px-4 py-3 text-center text-foreground">₦4,320</td>
                    <td className="px-4 py-3 text-center text-foreground">₦4,032</td>
                    <td className="px-4 py-3 text-center text-primary font-semibold">Custom</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 flex flex-col">
              <h3 className="font-bold text-xl text-foreground mb-2">Starter</h3>
              <p className="text-muted-foreground text-sm mb-6">For small stores just starting out.</p>
              <div className="text-3xl font-extrabold text-foreground mb-6">Free<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> 100 API Calls Included</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> All Products Available</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Standard Volume Discount</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Basic Reporting Dashboard</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Standard Support Priority</li>
              </ul>
              <Button className="w-full font-semibold" variant="outline">Get Started</Button>
            </div>
            
            <div className="bg-card rounded-2xl border-2 border-primary p-6 sm:p-8 flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">Most Popular</div>
              <h3 className="font-bold text-xl text-foreground mb-2">Growth</h3>
              <p className="text-muted-foreground text-sm mb-6">For scaling e-commerce brands.</p>
              <div className="text-3xl font-extrabold text-foreground mb-6">₦25,000<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> 1,000 API Calls Included</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> All Products Available</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Enhanced Volume Discount</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Advanced Reporting Dashboard</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Priority Support</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> White-label Options</li>
              </ul>
              <Button className="w-full font-semibold">Upgrade to Growth</Button>
            </div>
            
            <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 flex flex-col">
              <h3 className="font-bold text-xl text-foreground mb-2">Enterprise</h3>
              <p className="text-muted-foreground text-sm mb-6">For large platforms and agencies.</p>
              <div className="text-3xl font-extrabold text-foreground mb-6">Custom</div>
              <ul className="space-y-3 mb-8 flex-1">
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Unlimited API Calls</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> All Products Available</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Maximum Volume Discount</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Custom Reporting Dashboard</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> Dedicated Account Manager</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> White-label Options</li>
                <li className="flex items-center gap-2 text-sm text-foreground"><div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></div> SLA Guarantee</li>
              </ul>
              <Button className="w-full font-semibold" variant="outline">Contact Sales</Button>
            </div>
          </div>
        )}

        <div className="mb-12">
          <h2 className="font-bold text-2xl text-foreground mb-2">Instant Cost Estimator</h2>
          <p className="text-muted-foreground text-sm mb-6">
            Adjust product, print area, quantity and delivery zone to see your estimated price instantly.
          </p>

          <div className="bg-card rounded-2xl border-2 border-primary/20 p-6 md:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Calculator className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-lg text-foreground">Cost Estimator</h3>
                <p className="text-xs text-muted-foreground">Get an instant price estimate for your order</p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5 block">Product</label>
                <button type="button" className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background focus:outline-none focus:ring-1 focus:ring-ring">
                  <span>Classic T-Shirt</span>
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </button>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5 block">Print Area</label>
                <button type="button" className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background focus:outline-none focus:ring-1 focus:ring-ring">
                  <span>Front Only</span>
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </button>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5 block">
                  Quantity: <span className="text-primary">{quantity} units</span>
                </label>
                <input 
                  type="range" 
                  min="1" 
                  max="100" 
                  className="w-full accent-primary cursor-pointer" 
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value))}
                />
                <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                  <span>1</span><span>25</span><span>50</span><span>75</span><span>100</span>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1.5 block">Delivery Zone</label>
                <button type="button" className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background focus:outline-none focus:ring-1 focus:ring-ring">
                  <span>Lagos</span>
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </button>
              </div>
            </div>

            <div className="bg-primary/5 rounded-xl border border-primary/20 p-5">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs text-muted-foreground">Estimated Total</p>
                  <p className="font-extrabold text-3xl text-foreground">₦39,300</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-muted-foreground">Per Unit</p>
                  <p className="font-bold text-xl text-primary">₦3,780</p>
                </div>
              </div>
              <div className="bg-green-500/10 border border-green-500/20 rounded-lg px-3 py-2 mb-4 flex items-center justify-between">
                <span className="text-xs text-green-600 font-semibold">🎉 Volume discount (16% off) applied</span>
                <span className="text-xs text-green-600 font-semibold">Saving ₦7,200</span>
              </div>
              <button className="text-xs text-primary font-semibold hover:underline mb-3 flex items-center gap-1">
                Show breakdown <ChevronRight className="w-3 h-3" />
              </button>
              <Link to="/design-studio">
                <Button className="w-full font-semibold gap-2">
                  Start Your Order — ₦39,300 <ChevronRight className="w-4 h-4" />
                </Button>
              </Link>
              <p className="text-center text-[10px] text-muted-foreground mt-2">
                * Estimate only. Final price shown at checkout.
              </p>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="font-bold text-2xl text-foreground mb-6">Shipping Rates</h2>
          <div className="bg-card rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="text-left px-4 py-3 font-semibold">Zone</th>
                    <th className="text-center px-4 py-3 font-semibold">Standard Rate</th>
                    <th className="text-center px-4 py-3 font-semibold">Express Rate</th>
                    <th className="text-center px-4 py-3 font-semibold">Standard Days</th>
                    <th className="text-center px-4 py-3 font-semibold">Express Days</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">Lagos</td>
                    <td className="px-4 py-3 text-center text-foreground">₦1,800</td>
                    <td className="px-4 py-3 text-center text-foreground">₦3,600</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">2–3 days</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">Same/Next day</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">South-West Nigeria</td>
                    <td className="px-4 py-3 text-center text-foreground">₦2,400</td>
                    <td className="px-4 py-3 text-center text-foreground">₦4,800</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">3–4 days</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">1–2 days</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">Other Nigerian States</td>
                    <td className="px-4 py-3 text-center text-foreground">₦3,000</td>
                    <td className="px-4 py-3 text-center text-foreground">₦6,000</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">4–6 days</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">2–3 days</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">West Africa</td>
                    <td className="px-4 py-3 text-center text-foreground">₦6,000</td>
                    <td className="px-4 py-3 text-center text-foreground">₦12,000</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">7–10 days</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">4–5 days</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">East Africa</td>
                    <td className="px-4 py-3 text-center text-foreground">₦8,400</td>
                    <td className="px-4 py-3 text-center text-foreground">₦16,800</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">10–14 days</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">5–7 days</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">South Africa</td>
                    <td className="px-4 py-3 text-center text-foreground">₦10,000</td>
                    <td className="px-4 py-3 text-center text-foreground">₦20,000</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">12–16 days</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">6–8 days</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">North Africa</td>
                    <td className="px-4 py-3 text-center text-foreground">₦12,000</td>
                    <td className="px-4 py-3 text-center text-foreground">₦24,000</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">12–16 days</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">6–8 days</td>
                  </tr>
                  <tr className="border-t border-border">
                    <td className="px-4 py-3 font-medium text-foreground">International</td>
                    <td className="px-4 py-3 text-center text-foreground">₦14,400</td>
                    <td className="px-4 py-3 text-center text-foreground">₦30,000</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">14–21 days</td>
                    <td className="px-4 py-3 text-center text-muted-foreground">7–10 days</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="font-bold text-2xl text-foreground mb-6">Frequently Asked Questions</h2>
          <div className="bg-card rounded-2xl border border-border">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                  Are there any setup or subscription fees for individuals?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-muted-foreground">
                  No. Setting up an account is completely free. You only pay for the products you order and shipping.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                  When am I charged for my order?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-muted-foreground">
                  You are charged at the time of checkout before production begins.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                  How does bulk pricing work?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-muted-foreground">
                  Our system automatically applies discounts based on the quantity of items in your cart. The more you order, the lower the per-unit cost.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                  Can I get a custom quote for a large order?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-muted-foreground">
                  Yes, for orders over 100 units, please contact our sales team for a custom quote and special wholesale pricing.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                  What payment methods are accepted?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-muted-foreground">
                  We accept all major credit/debit cards (Visa, Mastercard, Verve), Paystack, Flutterwave, and bank transfers.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        <div className="bg-amber-500/10 rounded-2xl border border-amber-500/20 p-8 text-center">
          <h3 className="font-bold text-xl text-foreground mb-2">
            Need pricing for a large corporate order or custom project?
          </h3>
          <p className="text-muted-foreground text-sm mb-4">
            Get a custom quote tailored to your exact requirements
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/contact">
              <Button className="bg-amber-500 hover:bg-amber-600 text-white gap-2">
                <MessageCircle className="w-4 h-4" /> Get Custom Quote
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
