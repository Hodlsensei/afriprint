import { CheckCircle2, Shield, Printer, Truck, MapPin, Download, Share2, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const OrderConfirmation = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Order Confirmed"
        description="Your order has been confirmed. A confirmation has been sent to your email."
        canonical="/order-confirmation"
        noIndex={true}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-10">
          <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="font-extrabold text-3xl text-foreground mb-2">Order Confirmed! 🎉</h1>
          <p className="font-bold text-primary text-lg mb-2">Order #AP-2025-1004</p>
          <p className="text-muted-foreground text-sm">A confirmation has been sent to your email.</p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6 mb-6">
          <h3 className="font-bold text-foreground mb-6">What Happens Next</h3>
          <div className="overflow-x-auto">
            <div className="flex gap-0 min-w-[500px]">
              <div className="flex-1 text-center relative">
                <div className="absolute top-4 left-1/2 right-0 h-0.5 bg-green-500"></div>
                <div className="w-8 h-8 mx-auto rounded-full flex items-center justify-center z-10 relative mb-2 bg-green-500 text-white">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-foreground leading-tight">Order Received</p>
                <p className="text-[10px] text-muted-foreground">Today</p>
              </div>
              <div className="flex-1 text-center relative">
                <div className="absolute top-4 left-1/2 right-0 h-0.5 bg-border"></div>
                <div className="w-8 h-8 mx-auto rounded-full flex items-center justify-center z-10 relative mb-2 bg-muted text-muted-foreground">
                  <Shield className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-foreground leading-tight">Design Review</p>
                <p className="text-[10px] text-muted-foreground">Today</p>
              </div>
              <div className="flex-1 text-center relative">
                <div className="absolute top-4 left-1/2 right-0 h-0.5 bg-border"></div>
                <div className="w-8 h-8 mx-auto rounded-full flex items-center justify-center z-10 relative mb-2 bg-muted text-muted-foreground">
                  <Printer className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-foreground leading-tight">Printing</p>
                <p className="text-[10px] text-muted-foreground">Tomorrow</p>
              </div>
              <div className="flex-1 text-center relative">
                <div className="absolute top-4 left-1/2 right-0 h-0.5 bg-border"></div>
                <div className="w-8 h-8 mx-auto rounded-full flex items-center justify-center z-10 relative mb-2 bg-muted text-muted-foreground">
                  <Shield className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-foreground leading-tight">Quality Check</p>
                <p className="text-[10px] text-muted-foreground">Day 2</p>
              </div>
              <div className="flex-1 text-center relative">
                <div className="absolute top-4 left-1/2 right-0 h-0.5 bg-border"></div>
                <div className="w-8 h-8 mx-auto rounded-full flex items-center justify-center z-10 relative mb-2 bg-muted text-muted-foreground">
                  <Truck className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-foreground leading-tight">Shipped</p>
                <p className="text-[10px] text-muted-foreground">Day 3</p>
              </div>
              <div className="flex-1 text-center relative">
                <div className="w-8 h-8 mx-auto rounded-full flex items-center justify-center z-10 relative mb-2 bg-muted text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                </div>
                <p className="text-xs font-semibold text-foreground leading-tight">Delivered</p>
                <p className="text-[10px] text-muted-foreground">Day 4–7</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-4 text-center">We'll notify you at every stage via email</p>
        </div>

        <div className="bg-card rounded-2xl border border-border p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">Order Details</h3>
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5">
              <Download className="w-3.5 h-3.5" /> Download Receipt
            </Button>
          </div>
          <div className="space-y-3 mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-xl shrink-0">👕</div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">Classic T-Shirt (Black/L)</p>
                <p className="text-xs text-muted-foreground">Design: Lagos Skyline · Qty: 2</p>
              </div>
              <p className="font-semibold text-foreground">₦11,000</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-xl shrink-0">👕</div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">Ceramic Mug (White)</p>
                <p className="text-xs text-muted-foreground">Design: Company Logo · Qty: 1</p>
              </div>
              <p className="font-semibold text-foreground">₦4,500</p>
            </div>
          </div>
          <div className="border-t border-border pt-3 space-y-1 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span><span>₦15,500</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span><span>₦1,500</span>
            </div>
            <div className="flex justify-between font-bold text-foreground text-base">
              <span>Total Charged</span><span>₦17,000</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground"><strong>Delivery to:</strong> 12 Bode Thomas Street, Surulere, Lagos</p>
            <p className="text-xs text-muted-foreground"><strong>Payment:</strong> Paystack (Card)</p>
          </div>
        </div>

        <div className="bg-primary/5 rounded-2xl border border-primary/20 p-6 mb-6">
          <h3 className="font-bold text-foreground mb-2">Loved your experience? Share and earn! 🎁</h3>
          <p className="text-sm text-muted-foreground mb-4">Refer a friend and get ₦500 off your next order when they place their first.</p>
          <div className="flex gap-3">
            <Input className="font-mono text-xs" readOnly value="https://afrprint.com/ref/ChukyA123" />
            <Button className="bg-primary hover:bg-primary/90 text-white gap-1.5 shrink-0 h-9">
              <Share2 className="w-3.5 h-3.5" /> Share
            </Button>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-foreground mb-4 text-center">While You Wait, Explore More Products</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            <Link to="/products" className="bg-card rounded-xl border border-border p-3 text-center hover:shadow-md transition-shadow">
              <div className="text-3xl mb-2">🛍️</div>
              <p className="text-xs font-semibold text-foreground">Premium Hoodie</p>
            </Link>
            <Link to="/products" className="bg-card rounded-xl border border-border p-3 text-center hover:shadow-md transition-shadow">
              <div className="text-3xl mb-2">🛍️</div>
              <p className="text-xs font-semibold text-foreground">Canvas Print</p>
            </Link>
            <Link to="/products" className="bg-card rounded-xl border border-border p-3 text-center hover:shadow-md transition-shadow">
              <div className="text-3xl mb-2">🛍️</div>
              <p className="text-xs font-semibold text-foreground">Phone Case</p>
            </Link>
            <Link to="/products" className="bg-card rounded-xl border border-border p-3 text-center hover:shadow-md transition-shadow">
              <div className="text-3xl mb-2">🛍️</div>
              <p className="text-xs font-semibold text-foreground">Tote Bag</p>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/tracking">
              <Button variant="outline" className="font-semibold gap-2">
                <Package className="w-4 h-4" /> Track This Order
              </Button>
            </Link>
            <Link to="/products">
              <Button className="font-semibold">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;