import { Shield, CheckCircle2, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/SEOHead";

const Checkout = () => {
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
                <Input placeholder="Full Name" />
                <Input type="email" placeholder="Email Address" />
              </div>
              <Input placeholder="Phone Number" />
              <Input placeholder="Address Line 1" />
              <Input placeholder="Address Line 2 (optional)" />
              <div className="grid sm:grid-cols-2 gap-4">
                <button type="button" className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm">
                  <span className="text-muted-foreground">State</span>
                  <ChevronDown className="h-4 w-4 opacity-50" />
                </button>
                <Input placeholder="City / Area" />
              </div>
              <label className="flex items-center gap-2 mt-4 cursor-pointer">
                <input type="checkbox" className="rounded border-input text-primary focus:ring-primary w-4 h-4 accent-primary" defaultChecked />
                <span className="text-sm text-foreground">Create an account for faster checkout next time</span>
              </label>
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-bold text-lg text-foreground mb-4">Delivery Method</h2>
              <div className="space-y-3">
                <label className="flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all border-primary bg-primary/5">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="delivery" className="accent-primary" value="standard" defaultChecked />
                    <div>
                      <p className="font-semibold text-sm text-foreground">Standard Delivery</p>
                      <p className="text-xs text-muted-foreground">3–5 business days</p>
                    </div>
                  </div>
                  <span className="font-semibold text-sm text-foreground">₦1,500</span>
                </label>
                <label className="flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all border-border hover:border-primary/30">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="delivery" className="accent-primary" value="express" />
                    <div>
                      <p className="font-semibold text-sm text-foreground">Express Delivery</p>
                      <p className="text-xs text-muted-foreground">Same-day / Next day (Lagos)</p>
                    </div>
                  </div>
                  <span className="font-semibold text-sm text-foreground">+₦1,500</span>
                </label>
              </div>
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h2 className="font-bold text-lg text-foreground mb-4">Payment Method</h2>
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all border-primary bg-primary/5">
                  <input type="radio" name="payment" className="accent-primary" value="paystack" defaultChecked />
                  <div>
                    <p className="font-semibold text-sm text-foreground">Paystack</p>
                    <p className="text-xs text-muted-foreground">Cards, bank transfer, USSD</p>
                  </div>
                </label>
                <label className="flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all border-border hover:border-primary/30">
                  <input type="radio" name="payment" className="accent-primary" value="flutterwave" />
                  <div>
                    <p className="font-semibold text-sm text-foreground">Flutterwave</p>
                    <p className="text-xs text-muted-foreground">All African payment methods</p>
                  </div>
                </label>
              </div>
            </div>

            <Link to="/order-confirmation" className="w-full">
              <Button className="w-full h-14 text-base font-semibold gap-2">
                <Shield className="w-4 h-4" /> Place Order — ₦17,000
              </Button>
            </Link>
            <p className="text-xs text-muted-foreground text-center">
              🔒 256-bit SSL Secured. By placing this order, you agree to our <Link className="text-primary underline" to="/terms">Terms & Conditions</Link>.
            </p>
          </div>

          <div>
            <div className="bg-card rounded-xl border border-border p-5 sticky top-24">
              <button className="w-full flex items-center justify-between mb-3">
                <h3 className="font-bold text-foreground">2 Items</h3>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>
              <div className="space-y-2 text-sm mb-4">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-semibold">₦15,500</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="font-semibold">₦1,500</span>
                </div>
                <div className="border-t border-border pt-2 flex justify-between">
                  <span className="font-bold text-foreground">Total</span>
                  <span className="font-bold text-lg text-foreground">₦17,000</span>
                </div>
              </div>
              <div className="flex gap-2">
                <Input className="h-8 text-xs" placeholder="Promo code" />
                <Button variant="outline" className="h-8 text-xs shrink-0">Apply</Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
