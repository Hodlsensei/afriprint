import { Search, Heart, ShoppingCart, Menu, User, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useCart } from "@/lib/cart";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";

export const Navbar = () => {
  const { count } = useCart();
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <Link className="flex items-center gap-2 shrink-0" to="/">
            <img src="https://vibe.filesafe.space/1779608567073341451/assets/38260bc0-6d06-4bc3-8f91-047e39aa732f.png" alt="AfrPrint Logo" className="w-8 h-8 object-contain" />
            <span className="font-bold text-xl text-foreground hidden sm:block">AfrPrint</span>
          </Link>
          
          <nav className="hidden lg:flex items-center gap-1">
            <Link className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-muted" to="/products">Products</Link>
            <Link className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-muted" to="/design-studio">Design Studio</Link>
            <Link className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-muted" to="/designs">Ready-Made Designs</Link>
            <Link className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-muted" to="/bundles">Bundles</Link>
            <Link className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-muted" to="/business">For Businesses</Link>
            <Link className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-muted" to="/pricing">Pricing</Link>
            <Link className="px-3 py-2 text-sm font-medium rounded-lg transition-colors text-muted-foreground hover:text-foreground hover:bg-muted" to="/blog">Blog</Link>
          </nav>

          <div className="flex items-center gap-1">
            <Link to="/products" className="p-2 text-muted-foreground hover:text-foreground transition-colors hidden sm:flex rounded-lg hover:bg-muted" title="Search">
              <Search className="w-5 h-5" />
            </Link>
            <Link to="/account" className="p-2 text-muted-foreground hover:text-foreground transition-colors hidden sm:flex rounded-lg hover:bg-muted" title="Account">
              <User className="w-5 h-5" />
            </Link>

            <Link to="/account" className="p-2 text-muted-foreground hover:text-foreground transition-colors hidden sm:flex rounded-lg hover:bg-muted" title="Wishlist">
              <Heart className="w-5 h-5" />
            </Link>
            <Link to="/cart" className="p-2 text-muted-foreground hover:text-foreground transition-colors relative rounded-lg hover:bg-muted" title="Cart">
              <ShoppingCart className="w-5 h-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                  {count > 99 ? "99+" : count}
                </span>
              )}
            </Link>
            <Link to="/design-studio">
              <Button size="sm" className="hidden md:flex ml-2 font-semibold">
                Start Designing →
              </Button>
            </Link>
            
            <Sheet>
              <SheetTrigger asChild>
                <button className="lg:hidden p-2 text-foreground ml-1 hover:bg-muted rounded-lg transition-colors">
                  <Menu className="w-6 h-6" />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] border-l border-border">
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <SheetDescription className="sr-only">Main navigation links for mobile</SheetDescription>
                <nav className="flex flex-col gap-4 mt-8">
                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors" to="/products">Products</Link>
                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors" to="/design-studio">Design Studio</Link>
                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors" to="/designs">Ready-Made Designs</Link>
                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors" to="/bundles">Bundles</Link>
                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors" to="/business">For Businesses</Link>
                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors" to="/pricing">Pricing</Link>
                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors" to="/blog">Blog</Link>
                  <div className="h-px bg-border my-2" />
                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2" to="/auth">
                    <User className="w-5 h-5" /> Account
                  </Link>
                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2" to="/account">
                    <Heart className="w-5 h-5" /> Wishlist
                  </Link>

                  <Link className="text-lg font-medium text-foreground hover:text-primary transition-colors flex items-center gap-2" to="/products">
                    <Search className="w-5 h-5" /> Search
                  </Link>
                  <Link to="/design-studio" className="mt-4">
                    <Button className="w-full font-semibold">
                      Start Designing →
                    </Button>
                  </Link>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
