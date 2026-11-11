import { Package, Palette, Heart, MapPin, CreditCard, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const ProfileSettings = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Account Settings"
        description="Manage your profile and settings."
        canonical="/settings"
        noIndex={true}
      />
      <div className="bg-[#0f172a] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
              <span className="font-extrabold text-2xl text-primary">C</span>
            </div>
            <div>
              <h1 className="font-extrabold text-2xl text-white">Welcome back, Chukwuemeka</h1>
              <p className="text-white/50 text-sm">chukwuemeka@example.com</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="inline-flex h-9 items-center rounded-lg p-1 text-muted-foreground bg-muted w-full justify-start overflow-x-auto flex-nowrap mb-6">
          <Link to="/account" className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Package className="w-3.5 h-3.5" /> Orders
          </Link>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Palette className="w-3.5 h-3.5" /> Designs
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Heart className="w-3.5 h-3.5" /> Wishlist
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <MapPin className="w-3.5 h-3.5" /> Addresses
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <CreditCard className="w-3.5 h-3.5" /> Billing
          </button>
          <Link to="/settings" className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all bg-background text-foreground shadow gap-1.5">
            <Settings className="w-3.5 h-3.5" /> Settings
          </Link>
        </div>

        <div className="bg-card rounded-xl border border-border p-6 max-w-2xl">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <User className="w-5 h-5 text-primary" /> Profile Settings
          </h2>
          
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" defaultValue="Chukwuemeka" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" defaultValue="A." />
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" defaultValue="chukwuemeka@example.com" />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number (WhatsApp)</Label>
              <Input id="phone" type="tel" defaultValue="+234 800 000 0000" />
            </div>
            
            <div className="pt-4 border-t border-border">
              <h3 className="text-lg font-semibold mb-4">Change Password</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input id="currentPassword" type="password" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" />
                </div>
              </div>
            </div>
            
            <div className="pt-4">
              <Button type="button" className="font-semibold px-8">Save Changes</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;