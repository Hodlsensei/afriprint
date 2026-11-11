import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";

const RefundPolicy = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Refund & Return Policy"
        description="Our refund and return policy for custom printed products."
        canonical="/refund"
      />
      <div className="bg-[#0f172a] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-extrabold text-3xl text-white mb-2">Refund & Return Policy</h1>
          <p className="text-white/50 text-sm">Last Updated: May 22, 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="bg-accent/10 border border-accent/20 rounded-xl p-4 mb-8">
          <p className="text-sm font-semibold text-foreground">
            ⚠️ Important: Custom printed products are non-refundable unless there is a verified quality defect. Please review our policy below carefully before placing an order.
          </p>
        </div>

        <div className="grid lg:grid-cols-[220px_1fr] gap-8">
          <aside className="hidden lg:block">
            <div className="bg-card rounded-xl border border-border p-4 sticky top-24">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">Contents</p>
              <nav className="space-y-1">
                <a href="#policy" className="block text-xs text-muted-foreground hover:text-primary py-1">1. Our Refund Policy</a>
                <a href="#defects" className="block text-xs text-muted-foreground hover:text-primary py-1">2. What Qualifies as a Quality Defect</a>
                <a href="#claim" className="block text-xs text-muted-foreground hover:text-primary py-1">3. How to Raise a Quality Claim</a>
                <a href="#resolution" className="block text-xs text-muted-foreground hover:text-primary py-1">4. Reprint vs Refund Policy</a>
                <a href="#timeline" className="block text-xs text-muted-foreground hover:text-primary py-1">5. Resolution Timeline</a>
                <a href="#exclusions" className="block text-xs text-muted-foreground hover:text-primary py-1">6. Exclusions</a>
                <a href="#contact" className="block text-xs text-muted-foreground hover:text-primary py-1">7. Contact for Refund Issues</a>
              </nav>
            </div>
          </aside>

          <div className="space-y-8">
            <div id="policy">
              <h2 className="font-bold text-xl text-foreground mb-3">1. Our Refund Policy</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Custom printed products are non-refundable unless there is a verified quality defect or error on our part. Because every product is printed specifically for your order, we cannot accept returns for change of mind, ordering the wrong size, or incorrect design uploads by the customer.
              </p>
            </div>

            <div id="defects">
              <h2 className="font-bold text-xl text-foreground mb-3">2. What Qualifies as a Quality Defect</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                A quality defect includes: significant misalignment of print (more than 5mm from specified position); noticeably wrong or faded colors compared to approved design file; wrong product sent (different item, color, or size than ordered); product damaged in transit; print quality visibly below our published standard. Design issues caused by the customer uploading a low-resolution file or incorrect format do not qualify as a defect.
              </p>
            </div>

            <div id="claim">
              <h2 className="font-bold text-xl text-foreground mb-3">3. How to Raise a Quality Claim</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                You must raise a quality claim within 48 hours of delivery. Contact us via Email at afrprint@gmail.com. Your claim must include: your order number; clear photos of the defective product from multiple angles; a brief description of the issue. Claims submitted after 48 hours of delivery will not be accepted.
              </p>
            </div>

            <div id="resolution">
              <h2 className="font-bold text-xl text-foreground mb-3">4. Reprint vs Refund Policy</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                For confirmed quality defects, our first resolution is always a free reprint of the affected items at no cost to you. Reprints are dispatched within 3–5 business days. Refunds are issued only in cases where: a reprint is technically not possible; we are unable to fulfill the reprint within 14 days; the order was incorrectly charged. Refunds are processed within 5–7 business days to the original payment method.
              </p>
            </div>

            <div id="timeline">
              <h2 className="font-bold text-xl text-foreground mb-3">5. Resolution Timeline</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Upon receiving your quality claim with photos: within 24 hours, we will acknowledge your claim; within 48 hours, we will review and make a decision; within 3–5 days, your reprint will be in production (if approved); within 7–10 days, reprint delivered. For refunds: processed within 5–7 business days of approval.
              </p>
            </div>

            <div id="exclusions">
              <h2 className="font-bold text-xl text-foreground mb-3">6. Exclusions</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                The following are not covered under this policy: damage caused by misuse or improper care after delivery; size issues where the correct size was printed; designs uploaded by the customer that were low resolution or contained errors; orders where the customer did not follow the design placement guidelines.
              </p>
            </div>

            <div id="contact">
              <h2 className="font-bold text-xl text-foreground mb-3">7. Contact for Refund Issues</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Email: afrprint@gmail.com | Hours: Monday–Friday 8am–6pm WAT, Saturday 9am–2pm WAT
              </p>
            </div>

            <div className="bg-primary/5 rounded-xl border border-primary/20 p-6 text-center">
              <h3 className="font-bold text-foreground mb-2">Have a quality issue?</h3>
              <p className="text-sm text-muted-foreground mb-4">Contact us within 48 hours of delivery with photos</p>
              <a href="https://wa.me/234XXXXXXXXXX" target="_blank" rel="noopener noreferrer">
                <Button className="bg-green-500 hover:bg-green-600 text-white font-semibold gap-2">
                  <MessageCircle className="w-4 h-4" /> WhatsApp Support
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RefundPolicy;