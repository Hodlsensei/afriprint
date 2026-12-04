import { useEffect, useState } from "react";
import { CheckCircle2, Shield, Printer, Truck, MapPin, Download, Package, Clock, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useSearchParams } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { useToast } from "@/components/ui/use-toast";
import { ApiError, orders, type Order } from "@/lib/api";
import { formatNaira } from "@/lib/useAuth";

type Provider = "PAYSTACK" | "FLUTTERWAVE";

const readStored = (orderNumber: string | null): { order: Order; provider: Provider } | null => {
  try {
    const raw = sessionStorage.getItem("afrprint_last_order");
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return !orderNumber || parsed?.order?.orderNumber === orderNumber ? parsed : null;
  } catch {
    return null;
  }
};

const STEPS = [
  { key: "RECEIVED", label: "Order Received", icon: CheckCircle2 },
  { key: "REVIEW", label: "Design Review", icon: Shield },
  { key: "PRINTING", label: "Printing", icon: Printer },
  { key: "QC", label: "Quality Check", icon: Shield },
  { key: "SHIPPED", label: "Shipped", icon: Truck },
  { key: "DELIVERED", label: "Delivered", icon: MapPin },
];

// How far along the (real) order status is, on the 6-step display above.
const progress = (status: Order["status"]) =>
  ({ PENDING_PAYMENT: -1, RECEIVED: 1, PRINTING: 2, SHIPPED: 4, DELIVERED: 5, CANCELLED: -1 })[status];

const OrderConfirmation = () => {
  const [params] = useSearchParams();
  const { toast } = useToast();
  const orderParam = params.get("order");
  const reference = params.get("reference") ?? params.get("trxref") ?? params.get("tx_ref");

  const [order, setOrder] = useState<Order | null>(null);
  const [paid, setPaid] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retrying, setRetrying] = useState(false);
  const provider: Provider = order?.paymentProvider ?? readStored(orderParam)?.provider ?? "PAYSTACK";

  useEffect(() => {
    let cancelled = false;
    const stored = readStored(orderParam);

    (async () => {
      try {
        if (reference) {
          // Back from the payment gateway: confirm with the server (which asks the gateway).
          const res = await orders.verifyPayment(reference);
          if (cancelled) return;
          setOrder(res.order);
          setPaid(res.paid);
        } else if (stored) {
          setOrder(stored.order);
          setPaid(stored.order.paymentStatus === "PAID");
        } else {
          setError("We couldn't find this order. Use Track Order with your order number and email.");
        }
      } catch (err) {
        if (cancelled) return;
        if (stored) setOrder(stored.order);
        setError(err instanceof ApiError ? err.message : "Could not confirm your payment right now.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [reference, orderParam]);

  const retryPayment = async () => {
    if (!order) return;
    setRetrying(true);
    try {
      const res = await orders.retryPayment(order.orderNumber, order.customer.email, provider);
      window.location.assign(res.payment.authorizationUrl);
    } catch (err) {
      toast({ title: "Could not start payment", description: err instanceof ApiError ? err.message : "Please try again.", variant: "destructive" });
      setRetrying(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gap-3 text-muted-foreground">
        <Loader2 className="w-5 h-5 animate-spin" /> Confirming your payment…
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <h1 className="font-bold text-xl text-foreground mb-2">Order not found</h1>
          <p className="text-muted-foreground mb-6">{error}</p>
          <Link to="/tracking"><Button>Track an order</Button></Link>
        </div>
      </div>
    );
  }

  const done = progress(order.status);

  return (
    <div className="bg-background min-h-screen">
      <SEOHead
        title={paid ? "Order Confirmed" : "Complete Your Payment"}
        description="Your AfrPrint order."
        canonical="/order-confirmation"
        noIndex={true}
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="text-center mb-10">
          <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${paid ? "bg-green-500/10" : "bg-amber-500/10"}`}>
            {paid ? <CheckCircle2 className="w-10 h-10 text-green-500" /> : <Clock className="w-10 h-10 text-amber-500" />}
          </div>
          <h1 className="font-extrabold text-3xl text-foreground mb-2">{paid ? "Order Confirmed! 🎉" : "Payment not completed yet"}</h1>
          <p className="font-bold text-primary text-lg mb-2">Order #{order.orderNumber}</p>
          {paid ? (
            <p className="text-muted-foreground text-sm">A confirmation has been sent to {order.customer.email}.</p>
          ) : (
            <div className="space-y-3">
              <p className="text-muted-foreground text-sm">Your order is saved, but we haven't received payment. {error}</p>
              <Button onClick={retryPayment} disabled={retrying} className="font-semibold">
                {retrying ? "Opening payment…" : `Pay ${formatNaira(order.total)} now`}
              </Button>
            </div>
          )}
        </div>

        {paid && (
          <div className="bg-card rounded-2xl border border-border p-6 mb-6">
            <h3 className="font-bold text-foreground mb-6">What Happens Next</h3>
            <div className="overflow-x-auto">
              <div className="flex gap-0 min-w-[500px]">
                {STEPS.map((step, i) => {
                  const Icon = step.icon;
                  const reached = i <= done;
                  return (
                    <div key={step.key} className="flex-1 text-center relative">
                      {i < STEPS.length - 1 && (
                        <div className={`absolute top-4 left-1/2 right-0 h-0.5 ${i < done ? "bg-green-500" : "bg-border"}`}></div>
                      )}
                      <div className={`w-8 h-8 mx-auto rounded-full flex items-center justify-center z-10 relative mb-2 ${reached ? "bg-green-500 text-white" : "bg-muted text-muted-foreground"}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <p className="text-xs font-semibold text-foreground leading-tight">{step.label}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center">We'll notify you at every stage via email</p>
          </div>
        )}

        <div className="bg-card rounded-2xl border border-border p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-foreground">Order Details</h3>
            <Button variant="outline" size="sm" className="h-8 text-xs gap-1.5" onClick={() => window.print()}>
              <Download className="w-3.5 h-3.5" /> Download Receipt
            </Button>
          </div>
          <div className="space-y-3 mb-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-xl shrink-0">🛍️</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-foreground">{item.name} ({item.color}/{item.size})</p>
                  <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                </div>
                <p className="font-semibold text-foreground">{formatNaira(item.lineTotal)}</p>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-3 space-y-1 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Subtotal</span><span>{formatNaira(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-green-600">
                <span>Discount</span><span>-{formatNaira(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-muted-foreground">
              <span>Shipping</span><span>{formatNaira(order.shippingFee)}</span>
            </div>
            <div className="flex justify-between font-bold text-foreground text-base">
              <span>{paid ? "Total Charged" : "Total Due"}</span><span>{formatNaira(order.total)}</span>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">
              <strong>Delivery to:</strong> {order.shipping.line1}{order.shipping.line2 ? `, ${order.shipping.line2}` : ""}, {order.shipping.city}, {order.shipping.state}
            </p>
            {order.deliveryEta && (
              <p className="text-xs text-muted-foreground">
                <strong>Delivery (GIG Logistics):</strong> {order.deliveryEta}
              </p>
            )}
            {order.estimatedDelivery && !order.deliveryEta && (
              <p className="text-xs text-muted-foreground">
                <strong>Estimated delivery:</strong> {new Date(order.estimatedDelivery).toLocaleDateString("en-NG", { day: "numeric", month: "short" })}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Link to={`/tracking?order=${encodeURIComponent(order.orderNumber)}`}>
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
  );
};

export default OrderConfirmation;
