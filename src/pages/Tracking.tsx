import { useEffect, useState } from "react";
import { Search, Mail, CheckCircle2, Circle } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/SEOHead";
import { ApiError, orders, type Order } from "@/lib/api";
import { formatNaira } from "@/lib/useAuth";

const STATUS_LABEL: Record<Order["status"], string> = {
  PENDING_PAYMENT: "Awaiting payment",
  RECEIVED: "Order received",
  PRINTING: "Printing",
  SHIPPED: "Shipped",
  DELIVERED: "Delivered",
  CANCELLED: "Cancelled",
};

const Tracking = () => {
  const [params] = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(params.get("order") ?? "");
  const [contact, setContact] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const o = params.get("order");
    if (o) setOrderNumber(o);
  }, [params]);

  const track = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setOrder(null);
    if (!orderNumber.trim() || !contact.trim()) {
      setError("Enter your order number and the email or phone number used at checkout.");
      return;
    }
    setLoading(true);
    try {
      setOrder(await orders.track(orderNumber, contact));
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Could not look up your order. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-background min-h-screen">
      <SEOHead
        title="Track Your Order"
        description="Enter your order details to see real-time status of your AfrPrint order."
        canonical="/tracking"
        noIndex={true}
      />
      <div className="bg-[#0f172a] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">Track Your Order</h1>
          <p className="text-white/60 text-lg">Enter your order details to see real-time status</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <form onSubmit={track} className="bg-card rounded-2xl border border-border p-6 md:p-8 mb-8">
          <div className="space-y-4">
            <Input placeholder="Order Number (e.g., AP-2026-1001)" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} />
            <Input placeholder="Email Address or Phone Number" value={contact} onChange={(e) => setContact(e.target.value)} />
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" className="w-full font-semibold gap-2" disabled={loading}>
              <Search className="w-4 h-4" /> {loading ? "Looking up…" : "Track My Order"}
            </Button>
          </div>
        </form>

        {order && (
          <div className="bg-card rounded-2xl border border-border p-6 md:p-8 mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
              <div>
                <p className="text-xs text-muted-foreground">Order</p>
                <p className="font-bold text-primary text-lg">{order.orderNumber}</p>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary">{STATUS_LABEL[order.status]}</span>
            </div>

            <ol className="space-y-4 mb-6">
              {order.timeline.map((ev, i) => {
                const last = i === order.timeline.length - 1;
                return (
                  <li key={i} className="flex gap-3">
                    {last ? <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" /> : <Circle className="w-5 h-5 text-green-500 shrink-0 fill-green-500" />}
                    <div>
                      <p className="text-sm font-semibold text-foreground">{ev.note ?? STATUS_LABEL[ev.status]}</p>
                      <p className="text-xs text-muted-foreground">{new Date(ev.at).toLocaleString("en-NG", { dateStyle: "medium", timeStyle: "short" })}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="border-t border-border pt-4 space-y-2 text-sm">
              {order.items.map((i) => (
                <div key={i.id} className="flex justify-between">
                  <span className="text-foreground">{i.quantity}× {i.name} ({i.color}/{i.size})</span>
                  <span className="font-medium">{formatNaira(i.lineTotal)}</span>
                </div>
              ))}
              <div className="flex justify-between font-bold pt-2 border-t border-border">
                <span>Total</span><span>{formatNaira(order.total)}</span>
              </div>
              {order.trackingNumber && <p className="text-xs text-muted-foreground pt-2">Courier tracking number: <strong>{order.trackingNumber}</strong></p>}
              {order.deliveryEta && order.status !== "DELIVERED" && order.status !== "CANCELLED" && (
                <p className="text-xs text-muted-foreground">Delivery by GIG Logistics: {order.deliveryEta}</p>
              )}
              {order.estimatedDelivery && !order.deliveryEta && order.status !== "DELIVERED" && order.status !== "CANCELLED" && (
                <p className="text-xs text-muted-foreground">Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString("en-NG", { day: "numeric", month: "short" })}</p>
              )}
            </div>
          </div>
        )}

        <div className="bg-accent/10 rounded-2xl border border-accent/20 p-6 text-center">
          <h3 className="font-bold text-lg text-foreground mb-2">Something not right with your order?</h3>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            <a href="/contact">
              <Button className="font-semibold gap-2">
                <Mail className="w-4 h-4" /> Email Support
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;
