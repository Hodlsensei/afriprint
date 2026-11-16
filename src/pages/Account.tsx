import { useEffect, useState } from "react";
import { Package, Palette, Heart, MapPin, CreditCard, Settings, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { useToast } from "@/components/ui/use-toast";
import { ApiError, auth, designs, orders, type Order } from "@/lib/api";
import { formatNaira, useAuth } from "@/lib/useAuth";

const FILTERS: { label: string; status?: Order["status"] }[] = [
  { label: "All" },
  { label: "Processing", status: "RECEIVED" },
  { label: "Printing", status: "PRINTING" },
  { label: "Shipped", status: "SHIPPED" },
  { label: "Delivered", status: "DELIVERED" },
  { label: "Cancelled", status: "CANCELLED" },
];

const BADGE: Record<Order["status"], { label: string; cls: string }> = {
  PENDING_PAYMENT: { label: "Awaiting payment", cls: "bg-amber-500/10 text-amber-600" },
  RECEIVED: { label: "Processing", cls: "bg-accent/10 text-accent" },
  PRINTING: { label: "Printing", cls: "bg-primary/10 text-primary" },
  SHIPPED: { label: "Shipped", cls: "bg-blue-500/10 text-blue-600" },
  DELIVERED: { label: "Delivered", cls: "bg-green-500/10 text-green-600" },
  CANCELLED: { label: "Cancelled", cls: "bg-destructive/10 text-destructive" },
};

const Account = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, loading } = useAuth();
  const [all, setAll] = useState<Order[]>([]);
  const [designCount, setDesignCount] = useState(0);
  const [filter, setFilter] = useState(0);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate("/auth?next=/account");
      return;
    }
    orders.mine().then(setAll).catch(() => {}).finally(() => setFetching(false));
    designs.list().then((r) => setDesignCount(r.data.length)).catch(() => {});
  }, [user, loading, navigate]);

  if (loading || !user) return <div className="min-h-screen" />;

  const shown = FILTERS[filter].status ? all.filter((o) => o.status === FILTERS[filter].status) : all;
  const active = all.filter((o) => ["RECEIVED", "PRINTING", "SHIPPED"].includes(o.status)).length;
  const firstName = user.name.split(" ")[0];

  const payNow = async (o: Order) => {
    try {
      const res = await orders.retryPayment(o.orderNumber, o.customer.email, o.paymentProvider ?? "PAYSTACK");
      window.location.assign(res.payment.authorizationUrl);
    } catch (err) {
      toast({ title: "Could not start payment", description: err instanceof ApiError ? err.message : "Please try again.", variant: "destructive" });
    }
  };

  const signOut = () => {
    auth.logout();
    navigate("/auth");
  };

  return (
    <div className="bg-background min-h-screen">
      <SEOHead
        title="My Account"
        description="Manage your orders, saved designs, wishlist, addresses, and account settings."
        canonical="/account"
        noIndex={true}
      />
      <div className="bg-[#0f172a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
              <span className="font-extrabold text-2xl text-primary">{firstName.charAt(0).toUpperCase()}</span>
            </div>
            <div>
              <h1 className="font-extrabold text-2xl text-white">Welcome back, {firstName}</h1>
              <p className="text-white/50 text-sm">{user.email}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={signOut}>Sign out</Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-card rounded-xl border border-border p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Package className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-extrabold text-2xl text-foreground">{all.length}</p>
              <p className="text-xs text-muted-foreground">Total Orders</p>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Palette className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-extrabold text-2xl text-foreground">{designCount}</p>
              <p className="text-xs text-muted-foreground">Saved Designs</p>
            </div>
          </div>
          <div className="bg-card rounded-xl border border-border p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Truck className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-extrabold text-2xl text-foreground">{active}</p>
              <p className="text-xs text-muted-foreground">Active Orders</p>
            </div>
          </div>
        </div>

        <div className="inline-flex h-9 items-center rounded-lg p-1 text-muted-foreground bg-muted w-full justify-start overflow-x-auto flex-nowrap mb-6">
          <Link to="/account" className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all bg-background text-foreground shadow gap-1.5">
            <Package className="w-3.5 h-3.5" /> Orders
          </Link>
          <Link to="/designs" className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Palette className="w-3.5 h-3.5" /> Designs
          </Link>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5 opacity-50 cursor-not-allowed" disabled>
            <Heart className="w-3.5 h-3.5" /> Wishlist
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5 opacity-50 cursor-not-allowed" disabled>
            <MapPin className="w-3.5 h-3.5" /> Addresses
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5 opacity-50 cursor-not-allowed" disabled>
            <CreditCard className="w-3.5 h-3.5" /> Billing
          </button>
          <Link to="/settings" className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Settings className="w-3.5 h-3.5" /> Settings
          </Link>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {FILTERS.map((f, i) => (
            <button
              key={f.label}
              onClick={() => setFilter(i)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${filter === i ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
            >
              {f.label}
            </button>
          ))}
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
                {shown.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-muted-foreground">
                      {fetching ? "Loading your orders…" : "No orders here yet."}
                    </td>
                  </tr>
                )}
                {shown.map((o) => (
                  <tr key={o.id} className="border-t border-border">
                    <td className="px-4 py-3 font-mono text-primary text-xs">{o.orderNumber}</td>
                    <td className="px-4 py-3 text-muted-foreground">{new Date(o.createdAt).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" })}</td>
                    <td className="px-4 py-3">
                      {o.items.map((i) => (
                        <p key={i.id} className="text-xs text-foreground">{i.quantity}× {i.name} ({i.color}/{i.size})</p>
                      ))}
                    </td>
                    <td className="px-4 py-3 text-center font-semibold">{formatNaira(o.total)}</td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${BADGE[o.status].cls}`}>{BADGE[o.status].label}</span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-3">
                        {o.status === "PENDING_PAYMENT" && (
                          <button onClick={() => payNow(o)} className="text-primary hover:underline text-xs font-semibold">Pay now</button>
                        )}
                        <Link to={`/tracking?order=${encodeURIComponent(o.orderNumber)}`} className="text-primary hover:underline text-xs">Track</Link>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
