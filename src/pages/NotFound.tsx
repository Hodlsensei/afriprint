import { Search, Home, ShoppingBag, Palette, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const NotFound = () => {
  return (
    <div className="bg-background min-h-screen flex items-center justify-center px-4 py-20">
      <SEOHead 
        title="Page Not Found"
        description="Looks Like This Page Got Lost in Transit. Don't worry — let's get you back on track."
        noIndex={true}
      />
      <div className="text-center max-w-2xl w-full">
        <div className="w-32 h-32 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
          <span className="text-6xl">📦</span>
        </div>
        <h1 className="font-extrabold text-4xl md:text-5xl text-foreground mb-4">Looks Like This Page Got Lost in Transit.</h1>
        <p className="text-muted-foreground text-lg mb-8">Don't worry — let's get you back on track.</p>
        
        <div className="relative max-w-sm mx-auto mb-10">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input className="pl-10" placeholder="Search our platform..." />
        </div>
        
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <Link to="/">
            <Button className="font-semibold gap-2"><Home className="w-4 h-4" /> Go to Homepage</Button>
          </Link>
          <Link to="/products">
            <Button variant="outline" className="font-semibold gap-2"><ShoppingBag className="w-4 h-4" /> Browse Products</Button>
          </Link>
          <Link to="/design-studio">
            <Button variant="outline" className="font-semibold gap-2"><Palette className="w-4 h-4" /> Design Studio</Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" className="font-semibold gap-2"><MessageCircle className="w-4 h-4" /> Contact Support</Button>
          </Link>
        </div>
        
        <h3 className="font-bold text-lg text-foreground mb-4">While You're Here, Check These Out</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link to="/products?category=Apparel" className="bg-card rounded-xl border border-border p-4 text-center hover:shadow-md hover:border-primary/20 transition-all">
            <div className="text-3xl mb-2">👕</div>
            <p className="text-xs font-semibold text-foreground">Custom T-Shirt</p>
          </Link>
          <Link to="/products?category=Drinkware" className="bg-card rounded-xl border border-border p-4 text-center hover:shadow-md hover:border-primary/20 transition-all">
            <div className="text-3xl mb-2">☕</div>
            <p className="text-xs font-semibold text-foreground">Branded Mug</p>
          </Link>
          <Link to="/products?category=Phone+Cases" className="bg-card rounded-xl border border-border p-4 text-center hover:shadow-md hover:border-primary/20 transition-all">
            <div className="text-3xl mb-2">📱</div>
            <p className="text-xs font-semibold text-foreground">Phone Case</p>
          </Link>
          <Link to="/products?category=Home+%26+Living" className="bg-card rounded-xl border border-border p-4 text-center hover:shadow-md hover:border-primary/20 transition-all">
            <div className="text-3xl mb-2">🖼️</div>
            <p className="text-xs font-semibold text-foreground">Canvas Print</p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;