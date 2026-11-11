import { Instagram, Twitter, Facebook, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

export const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "Newsletter Form",
      formData: {
        email: email,
      },
      formLabels: {
        email: "Email Address",
      },
      url: window.location.href,
      title: document.title,
      path: window.location.pathname,
      userAgent: navigator.userAgent,
      trackingId: "tk_da08d4c2ba4440c9a0ef55fc6c855244",
      locationId: "t0FEGxyRw6YyXtXVMmLe",
      sessionId: crypto.randomUUID(),
      properties: {
        deviceType: /Mobile|Android|iPhone/i.test(navigator.userAgent)
          ? "mobile"
          : "desktop",
      },
    };

    fetch("https://backend.leadconnectorhq.com/external-tracking/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        version: "2021-07-28",
      },
      body: JSON.stringify(trackingPayload),
    }).catch(() => {});

    setEmail("");
    alert("Subscribed successfully!");
  };

  return (
    <footer className="bg-[#0f172a] text-white pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link className="flex items-center gap-2 mb-6" to="/">
              <img src="https://vibe.filesafe.space/1779608567073341451/assets/38260bc0-6d06-4bc3-8f91-047e39aa732f.png" alt="AfrPrint Logo" className="w-8 h-8 object-contain" />
              <span className="font-bold text-2xl">AfrPrint</span>
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-sm mb-6">
              Africa's premier print-on-demand platform. We print, package, and deliver custom products for creators and businesses across Nigeria and the African continent.
            </p>
            <div className="mb-8 max-w-sm">
              <h4 className="font-semibold text-sm mb-3">Subscribe to our newsletter</h4>
              <form className="flex gap-2" onSubmit={handleSubscribe}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-primary flex-1"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button 
                  type="submit" 
                  className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
            <div className="flex gap-4">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6">Products</h4>
            <ul className="space-y-3">
              <li><Link to="/products" className="text-white/70 hover:text-white text-sm transition-colors">All Products</Link></li>
              <li><Link to="/products?category=Apparel" className="text-white/70 hover:text-white text-sm transition-colors">Apparel</Link></li>
              <li><Link to="/products?category=Drinkware" className="text-white/70 hover:text-white text-sm transition-colors">Drinkware</Link></li>
              <li><Link to="/products?category=Phone+Cases" className="text-white/70 hover:text-white text-sm transition-colors">Phone Cases</Link></li>
              <li><Link to="/products?category=Home+Living" className="text-white/70 hover:text-white text-sm transition-colors">Wall Art & Canvas</Link></li>
              <li><Link to="/products?category=Bags+Accessories" className="text-white/70 hover:text-white text-sm transition-colors">Bags & Accessories</Link></li>
              <li><Link to="/products?category=Stationery" className="text-white/70 hover:text-white text-sm transition-colors">Stationery</Link></li>
              <li><Link to="/products?category=Promotional+Items" className="text-white/70 hover:text-white text-sm transition-colors">Promotional Items</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-white/70 hover:text-white text-sm transition-colors">About Us</Link></li>
              <li><Link to="/how-it-works" className="text-white/70 hover:text-white text-sm transition-colors">How It Works</Link></li>
              <li><Link to="/pricing" className="text-white/70 hover:text-white text-sm transition-colors">Pricing</Link></li>
              <li><Link to="/business" className="text-white/70 hover:text-white text-sm transition-colors">For Businesses</Link></li>
              <li><Link to="/api-docs" className="text-white/70 hover:text-white text-sm transition-colors">API Documentation</Link></li>
              <li><Link to="/partner-dashboard" className="text-white/70 hover:text-white text-sm transition-colors">Partner Program</Link></li>
              <li><Link to="/business" className="text-white/70 hover:text-white text-sm transition-colors">Affiliate Program</Link></li>
              <li><Link to="/blog" className="text-white/70 hover:text-white text-sm transition-colors">Blog & Resources</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-lg mb-6">Support</h4>
            <ul className="space-y-3 mb-6">
              <li><Link to="/contact" className="text-white/70 hover:text-white text-sm transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="text-white/70 hover:text-white text-sm transition-colors">FAQ</Link></li>
              <li><Link to="/tracking" className="text-white/70 hover:text-white text-sm transition-colors">Order Tracking</Link></li>
            </ul>
            <div className="space-y-2 text-sm text-white/70">
              <p>Email: afrprint@gmail.com</p>
              <p>Mon–Fri: 8am–6pm WAT</p>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>© 2025 AfrPrint. All rights reserved.</p>
          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link>
            <Link to="/refund" className="hover:text-white transition-colors">Refund Policy</Link>
            <Link to="/shipping-policy" className="hover:text-white transition-colors">Shipping Policy</Link>
          </div>
          <div className="flex gap-2">
            <div className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold opacity-60">Paystack</div>
            <div className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold opacity-60">Flutterwave</div>
            <div className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold opacity-60">Visa</div>
            <div className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold opacity-60">MC</div>
            <div className="px-2 py-1 bg-white/10 rounded text-[10px] font-bold opacity-60">Verve</div>
          </div>
        </div>
      </div>
    </footer>
  );
};
