import { Package, Palette, Heart, MapPin, CreditCard, Settings, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const Account = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="My Account"
        description="Manage your orders, saved designs, wishlist, addresses, and account settings."
        canonical="/account"
        noIndex={true}
      />
      <div className="bg-[#0f172a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
              <span className="font-extrabold text-2xl text-primary">C</span>
            </div>
            <div>
              <h1 className="font-extrabold text-2xl text-white">Welcome back, Chukwuemeka</h1>
              <p className="text-white/50 text-sm">chukwuemeka@example.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-card rounded-xl border border-border p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-extrabold text-2xl text-foreground">3</p>
              <p className="text-xs text-muted-foreground">Total Orders</p>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Palette className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-extrabold text-2xl text-foreground">3</p>
              <p className="text-xs text-muted-foreground">Saved Designs</p>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Heart className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-extrabold text-2xl text-foreground">5</p>
              <p className="text-xs text-muted-foreground">Wishlist Items</p>
            </div>
          </div>
        </div>

        <div className="inline-flex h-9 items-center rounded-lg p-1 text-muted-foreground bg-muted w-full justify-start overflow-x-auto flex-nowrap mb-6">
          <Link to="/account" className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all bg-background text-foreground shadow gap-1.5">
            <Package className="w-3.5 h-3.5" /> Orders
          </Link>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Palette className="w-3.5 h-3.5" /> Designs
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Heart className="w-3.5 h-3.5" /> Wishlist
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> Addresses
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <CreditCard className="w-3.5 h-3.5" /> Billing
          </button>
          <Link to="/settings" className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Settings className="w-3.5 h-3.5" /> Settings
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          <button className="px-3 py-1.5 rounded-full text-xs font-medium transition-all bg-primary text-primary-foreground">All</button>
          <button className="px-3 py-1.5 rounded-full text-xs font-medium transition-all bg-muted text-muted-foreground hover:bg-muted/80">Processing</button>
          <button className="px-3 py-1.5 rounded-full text-xs font-medium transition-all bg-muted text-muted-foreground hover:bg-muted/80">Printing</button>
          <button className="px-3 py-1.5 rounded-full text-xs font-medium transition-all bg-muted text-muted-foreground hover:bg-muted/80">Shipped</button>
          <button className="px-3 py-1.5 rounded-full text-xs font-medium transition-all bg-muted text-muted-foreground hover:bg-muted/80">Delivered</button>
          <button className="px-3 py-1.5 rounded-full text-xs font-medium transition-all bg-muted text-muted-foreground hover:bg-muted/80">Cancelled</button>
        </div>

        <div className="bg-card rounded-xl border border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left px-4 py-3 font-semibold">Order ID</th>
                  <th className="text-left px-4 py-3 font-semibold">Date</th>
                  <th className="text-left px-4 py-3 font-semibold">Products</th>
                  <th className="text-center px-4 py-3 font-semibold">Total</th>
                  <th className="text-center px-4 py-3 font-semibold">Status</th>
                  <th className="text-center px-4 py-3 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border">
                  <td className="px-4 py-3 font-mono text-primary text-xs">AP-2025-1001</td>
                  <td className="px-4 py-3 text-muted-foreground">May 18, 2025</td>
                  <td className="px-4 py-3">
                    <p className="text-xs text-foreground">Custom T-Shirt (Black/L)</p>
                    <p className="text-xs text-foreground">Branded Mug</p>
                  </td>
                  <td className="px-4 py-3 text-center font-semibold">₦13,500</td>
                  <td className="px-4 py-3 text-center">
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-500/10 text-green-600">Delivered</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="text-primary hover:underline text-xs">Track</button>
                      <button className="text-muted-foreground hover:text-foreground">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="border-t border-border">
                  <td className="px-4 py-3 font-mono text-primary text-xs">AP-2025-1002</td>
                  <td className="px-4 py-3 text-muted-foreground">May 20, 2025</td>
                  <td className="px-4 py-3">
                    <p className="text-xs text-foreground">Phone Case (iPhone 14)</p>
                  </td>
                  <td className="px-4 py-3 text-center font-semibold">₦5,000</td>
                  <td className="px-4 py-3 text-center">
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">Printing</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="text-primary hover:underline text-xs">Track</button>
                      <button className="text-muted-foreground hover:text-foreground">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
                <tr className="border-t border-border">
                  <td className="px-4 py-3 font-mono text-primary text-xs">AP-2025-1003</td>
                  <td className="px-4 py-3 text-muted-foreground">May 21, 2025</td>
                  <td className="px-4 py-3">
                    <p className="text-xs text-foreground">Canvas Print (A3)</p>
                    <p className="text-xs text-foreground">Tote Bag</p>
                  </td>
                  <td className="px-4 py-3 text-center font-semibold">₦19,000</td>
                  <td className="px-4 py-3 text-center">
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-accent/10 text-accent">Processing</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button className="text-primary hover:underline text-xs">Track</button>
                      <button className="text-muted-foreground hover:text-foreground">
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
