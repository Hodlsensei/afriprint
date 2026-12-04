import { SEOHead } from "@/components/SEOHead";

const ShippingPolicy = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Shipping Policy"
        description="Shipping rates, delivery times, and order processing information for AfrPrint."
        canonical="/shipping-policy"
      />
      <div className="bg-[#0f172a] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-extrabold text-3xl text-white mb-2">Shipping Policy</h1>
          <p className="text-white/50 text-sm">Last Updated: May 22, 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <div>
          <h2 className="font-bold text-2xl text-foreground mb-4">Shipping Rates & Delivery Times</h2>
          <div className="bg-card rounded-xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-muted">
                    <th className="text-left px-4 py-3 font-semibold">Destination</th>
                    <th className="text-center px-4 py-3 font-semibold">Delivery time</th>
                    <th className="text-center px-4 py-3 font-semibold">Delivery fee</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { zone: "Ibadan", days: "Same day", fee: "Calculated by GIG Logistics at checkout" },
                    { zone: "Other states in Nigeria", days: "1–3 working days", fee: "Calculated by GIG Logistics at checkout" },
                  ].map((row, i) => (
                    <tr key={i} className="border-t border-border">
                      <td className="px-4 py-3 font-medium text-foreground">{row.zone}</td>
                      <td className="px-4 py-3 text-center text-muted-foreground">{row.days}</td>
                      <td className="px-4 py-3 text-center text-muted-foreground">{row.fee}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-2">* All deliveries are handled by GIG Logistics. Delivery times start from dispatch. Production time (1–3 days) is additional.</p>
        </div>

        <div className="space-y-8">
          <div id="processing">
            <h2 className="font-bold text-xl text-foreground mb-3">1. Order Processing Time</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              All orders include a production time before shipping. Standard production takes 1–3 business days depending on the product type and current order volume. Production time is separate from shipping time.
            </p>
          </div>

          <div id="tracking">
            <h2 className="font-bold text-xl text-foreground mb-3">2. How Orders Are Tracked</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Once your order ships, you will receive a tracking number via email. You can track your order on our Order Tracking page or directly on the courier's website. Tracking updates are sent at each stage: production, dispatch, in transit, out for delivery, and delivered.
            </p>
          </div>

          <div id="couriers">
            <h2 className="font-bold text-xl text-foreground mb-3">3. Our Courier Partners</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              All deliveries are handled by GIG Logistics. The delivery fee and delivery time for your address are calculated by GIG Logistics at checkout: same day within Ibadan and 1–3 working days to other states.
            </p>
          </div>

          <div id="lost">
            <h2 className="font-bold text-xl text-foreground mb-3">4. Lost or Damaged in Transit</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              If your package is lost or damaged in transit, contact us within 72 hours of the expected delivery date. We will open an investigation with the courier. If the package is confirmed lost, we will reprint and reship at no additional cost within 5–7 business days.
            </p>
          </div>

          <div id="delivery-attempt">
            <h2 className="font-bold text-xl text-foreground mb-3">5. Delivery Attempt Policy</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Our couriers will attempt delivery up to 3 times. If delivery fails after 3 attempts, the package may be returned to us. Re-delivery will incur a re-shipping fee. Please ensure your delivery address and phone number are accurate when placing your order.
            </p>
          </div>

          <div id="customs">
            <h2 className="font-bold text-xl text-foreground mb-3">6. International Customs</h2>
            <p className="text-muted-foreground text-sm leading-relaxed">
              International orders may be subject to customs duties and taxes in the destination country. These fees are the responsibility of the recipient and are not included in our shipping rates. We are not responsible for delays caused by customs clearance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShippingPolicy;