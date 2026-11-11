import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import Index from "@/pages/Index";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import FAQ from "@/pages/FAQ";
import Pricing from "@/pages/Pricing";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Shop from "@/pages/Shop";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import Bundles from "@/pages/Bundles";
import Account from "@/pages/Account";
import ProfileSettings from "@/pages/ProfileSettings";
import Auth from "@/pages/Auth";
import AdminDashboard from "@/pages/AdminDashboard";
import Business from "@/pages/Business";
import PartnerDashboard from "@/pages/PartnerDashboard";
import PartnerAuth from "@/pages/PartnerAuth";
import OrderConfirmation from "@/pages/OrderConfirmation";
import Blog from "@/pages/Blog";
import BlogPost from "@/pages/BlogPost";
import ApiDocs from "@/pages/ApiDocs";
import Privacy from "@/pages/Privacy";
import GenericPage from "@/pages/GenericPage";
import HowItWorks from "@/pages/HowItWorks";
import DesignStudio from "@/pages/DesignStudio";
import Designs from "@/pages/Designs";
import Tracking from "@/pages/Tracking";
import Terms from "@/pages/Terms";
import ShippingPolicy from "@/pages/ShippingPolicy";
import NotFound from "@/pages/NotFound";
import RefundPolicy from "@/pages/RefundPolicy";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "@/components/ScrollToTop";
import { Toaster } from "@/components/ui/toaster";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Index />} />
            
            {/* Core Pages */}
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            
            {/* E-commerce & Shop */}
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/ProductDetail" element={<ProductDetail />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/bundles" element={<Bundles />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/order-confirmation" element={<OrderConfirmation />} />
            
            {/* User & Business */}
            <Route path="/auth" element={<Auth />} />
            <Route path="/account" element={<Account />} />
            <Route path="/settings" element={<ProfileSettings />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/:tab" element={<AdminDashboard />} />
            <Route path="/partner-dashboard" element={<PartnerDashboard />} />
            <Route path="/partner-auth" element={<PartnerAuth />} />
            <Route path="/business" element={<Business />} />
            <Route path="/design-studio" element={<DesignStudio />} />
            <Route path="/design-studio/:id" element={<DesignStudio />} />
            <Route path="/designs" element={<Designs />} />
            
            {/* Content Pages */}
            <Route path="/blog" element={<Blog />} />
            <Route path="/BlogPost" element={<BlogPost />} />
            <Route path="/api-docs" element={<ApiDocs />} />
            <Route path="/tracking" element={<Tracking />} />
            
            {/* Legal Pages */}
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/refund" element={<RefundPolicy />} />
            <Route path="/shipping-policy" element={<ShippingPolicy />} />
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <Toaster />
    </BrowserRouter>
  );
}

export default App;
