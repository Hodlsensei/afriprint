import { SEOHead } from "@/components/SEOHead";

const Terms = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Terms & Conditions"
        description="Terms and Conditions for using the AfrPrint platform."
        canonical="/terms"
      />
      <div className="bg-[#0f172a] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-extrabold text-3xl text-white mb-2">Terms & Conditions</h1>
          <p className="text-white/50 text-sm">Last Updated: May 22, 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-[220px_1fr] gap-8">
          <aside className="hidden lg:block">
            <div className="bg-card rounded-xl border border-border p-4 sticky top-24">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Contents</p>
              <nav className="space-y-1">
                <a href="#usage" className="block text-xs text-muted-foreground hover:text-primary py-1">1. Platform Usage</a>
                <a href="#ip" className="block text-xs text-muted-foreground hover:text-primary py-1">2. Intellectual Property</a>
                <a href="#orders" className="block text-xs text-muted-foreground hover:text-primary py-1">3. Order Process</a>
                <a href="#payment" className="block text-xs text-muted-foreground hover:text-primary py-1">4. Payment Terms</a>
                <a href="#liability" className="block text-xs text-muted-foreground hover:text-primary py-1">5. Limitation of Liability</a>
                <a href="#governing" className="block text-xs text-muted-foreground hover:text-primary py-1">6. Governing Law</a>
                <a href="#changes" className="block text-xs text-muted-foreground hover:text-primary py-1">7. Changes to Terms</a>
                <a href="#contact" className="block text-xs text-muted-foreground hover:text-primary py-1">8. Contact</a>
              </nav>
            </div>
          </aside>
          
          <div className="space-y-8">
            <p className="text-muted-foreground text-sm leading-relaxed">
              Please read these Terms & Conditions carefully before using AfrPrint. By placing an order or using our platform, you agree to be bound by these terms.
            </p>

            <div id="usage">
              <h2 className="font-bold text-xl text-foreground mb-3">1. Platform Usage</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                By accessing and using AfrPrint, you agree to these Terms. You must be at least 18 years old to use this platform. You are responsible for all activities conducted through your account. You must not use this platform for illegal purposes, to infringe intellectual property rights, or to transmit harmful or offensive content.
              </p>
            </div>

            <div id="ip">
              <h2 className="font-bold text-xl text-foreground mb-3">2. Intellectual Property — User Designs</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                You retain all intellectual property rights to designs you upload. By uploading a design, you grant AfrPrint a non-exclusive license to reproduce that design solely for the purpose of fulfilling your order. You warrant that you own the rights to any design you upload and that printing it does not infringe any third-party rights. AfrPrint is not liable for intellectual property infringement resulting from user-uploaded designs.
              </p>
            </div>

            <div id="orders">
              <h2 className="font-bold text-xl text-foreground mb-3">3. Order Process & Acceptance</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                An order is accepted only when we confirm it in writing via email. We reserve the right to cancel orders that violate these terms, contain offensive content, or cannot be fulfilled due to technical reasons. Prices are displayed in Nigerian Naira (₦) and are inclusive of applicable fees unless otherwise stated.
              </p>
            </div>

            <div id="payment">
              <h2 className="font-bold text-xl text-foreground mb-3">4. Payment Terms</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Payment is due at the time of ordering. All payments are processed securely through Paystack, Flutterwave, Stripe, or PayPal. We do not store payment card information on our servers. Failed payments will result in order cancellation after 24 hours.
              </p>
            </div>

            <div id="liability">
              <h2 className="font-bold text-xl text-foreground mb-3">5. Limitation of Liability</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                AfrPrint's total liability for any claim arising from the use of this platform shall not exceed the amount paid for the specific order giving rise to the claim. We are not liable for indirect, incidental, or consequential damages. We are not responsible for delays caused by courier partners, customs, or force majeure events.
              </p>
            </div>

            <div id="governing">
              <h2 className="font-bold text-xl text-foreground mb-3">6. Governing Law</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                These Terms are governed by the laws of the Federal Republic of Nigeria. Any disputes shall first be attempted to be resolved through good-faith negotiation. If unresolved, disputes shall be subject to the jurisdiction of Nigerian courts.
              </p>
            </div>

            <div id="changes">
              <h2 className="font-bold text-xl text-foreground mb-3">7. Changes to Terms</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We reserve the right to modify these Terms at any time. Changes will be communicated via email and posted on this page. Continued use of the platform after changes constitutes acceptance of the new Terms.
              </p>
            </div>

            <div id="contact">
              <h2 className="font-bold text-xl text-foreground mb-3">8. Contact</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                For legal inquiries: afrprint@gmail.com | AfrPrint, Lagos, Nigeria
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;