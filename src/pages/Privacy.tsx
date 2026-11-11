import { SEOHead } from "@/components/SEOHead";

const Privacy = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Privacy Policy"
        description="Privacy Policy for AfrPrint. Explains how we collect, use, share, and protect your information."
        canonical="/privacy"
      />
      <div className="bg-[#0f172a] py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-extrabold text-3xl text-white mb-2">Privacy Policy</h1>
          <p className="text-white/50 text-sm">Last Updated: May 22, 2025</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-[220px_1fr] gap-8">
          <aside className="hidden lg:block">
            <div className="bg-card rounded-xl border border-border p-4 sticky top-24">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                Contents
              </p>
              <nav className="space-y-1">
                <a href="#data-collected" className="block text-xs text-muted-foreground hover:text-primary py-1">1. Data We Collect</a>
                <a href="#how-used" className="block text-xs text-muted-foreground hover:text-primary py-1">2. How We Use Your Data</a>
                <a href="#third-party" className="block text-xs text-muted-foreground hover:text-primary py-1">3. Third-Party Sharing</a>
                <a href="#cookies" className="block text-xs text-muted-foreground hover:text-primary py-1">4. Cookies Policy</a>
                <a href="#user-rights" className="block text-xs text-muted-foreground hover:text-primary py-1">5. Your Rights</a>
                <a href="#retention" className="block text-xs text-muted-foreground hover:text-primary py-1">6. Data Retention</a>
                <a href="#ndpr" className="block text-xs text-muted-foreground hover:text-primary py-1">7. Nigerian Data Protection (NDPR)</a>
                <a href="#international" className="block text-xs text-muted-foreground hover:text-primary py-1">8. International Users (GDPR)</a>
                <a href="#contact" className="block text-xs text-muted-foreground hover:text-primary py-1">9. Contact Us</a>
              </nav>
            </div>
          </aside>

          <div className="space-y-8">
            <p className="text-muted-foreground text-sm leading-relaxed">
              AfrPrint ("we," "us," or "our") is committed to protecting your personal data. This Privacy Policy explains how we collect, use, share, and protect your information when you use our platform.
            </p>

            <div id="data-collected">
              <h2 className="font-bold text-xl text-foreground mb-3">1. Data We Collect</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We collect information you provide directly, including your full name, email address, phone number, delivery address, and payment information (processed securely via Paystack and Flutterwave — we never store your card details). We also collect design files you upload to our platform. Automatically collected data includes IP address, browser type, device type, pages visited, and interaction data (via cookies and analytics tools).
              </p>
            </div>

            <div id="how-used">
              <h2 className="font-bold text-xl text-foreground mb-3">2. How We Use Your Data</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Your data is used to: process and fulfill your orders; send order confirmation, tracking updates, and delivery notifications via email; provide customer support; send promotional emails and offers (with opt-out option); improve our platform and user experience; comply with legal obligations.
              </p>
            </div>

            <div id="third-party">
              <h2 className="font-bold text-xl text-foreground mb-3">3. Third-Party Sharing</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We share your data only with trusted partners necessary to fulfill orders and operate our platform: payment processors (Paystack, Flutterwave, Stripe, PayPal); logistics and courier partners (for delivery); analytics providers (Google Analytics, Facebook Pixel for marketing); email and SMS providers (for transactional and marketing communications). We do not sell your personal data to third parties.
              </p>
            </div>

            <div id="user-rights">
              <h2 className="font-bold text-xl text-foreground mb-3">5. Your Rights</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                You have the right to: access the personal data we hold about you; request correction of inaccurate data; request deletion of your data (subject to legal retention requirements); opt out of marketing communications at any time; withdraw consent where processing is based on consent. To exercise these rights, contact us at afrprint@gmail.com.
              </p>
            </div>

            <div id="retention">
              <h2 className="font-bold text-xl text-foreground mb-3">6. Data Retention</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                We retain your personal data for as long as your account is active or as needed to provide services and comply with legal obligations. Order data is retained for 7 years for tax and legal compliance. Design files are retained until you delete them from your account.
              </p>
            </div>

            <div id="ndpr">
              <h2 className="font-bold text-xl text-foreground mb-3">7. Nigerian Data Protection (NDPR)</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                This platform complies with the Nigeria Data Protection Regulation (NDPR) 2019. We are committed to protecting the personal data of all Nigerian users in accordance with applicable law.
              </p>
            </div>

            <div id="international">
              <h2 className="font-bold text-xl text-foreground mb-3">8. International Users (GDPR)</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                For users in the European Economic Area, we process data under legitimate interests and contractual necessity. You have additional rights under GDPR including data portability.
              </p>
            </div>

            <div id="contact">
              <h2 className="font-bold text-xl text-foreground mb-3">9. Contact Us</h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                For privacy-related inquiries, contact our Data Protection Officer at: afrprint@gmail.com | AfrPrint, Lagos, Nigeria
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
