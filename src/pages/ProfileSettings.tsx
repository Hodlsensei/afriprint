import { useEffect, useState } from "react";
import { Package, Palette, Heart, MapPin, CreditCard, Settings, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link, useNavigate } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { useToast } from "@/components/ui/use-toast";
import { ApiError, auth } from "@/lib/api";
import { useAuth } from "@/lib/useAuth";

const ProfileSettings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, setUser, loading } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate("/auth?next=/settings");
      return;
    }
    const [first, ...rest] = user.name.split(" ");
    setFirstName(first ?? "");
    setLastName(rest.join(" "));
    setPhone(user.phone ?? "");
  }, [user, loading, navigate]);

  if (loading || !user) return <div className="min-h-screen" />;

  const save = async () => {
    setSaving(true);
    try {
      const updated = await auth.updateMe({ name: `${firstName} ${lastName}`.trim(), phone: phone.trim() || null });
      setUser(updated);
      if (currentPassword || newPassword) {
        await auth.changePassword(currentPassword, newPassword);
        setCurrentPassword("");
        setNewPassword("");
      }
      toast({ title: "Saved", description: "Your settings have been updated." });
    } catch (err) {
      const details = err instanceof ApiError && Array.isArray(err.details) ? (err.details as { message: string }[])[0]?.message : "";
      toast({ title: "Could not save", description: details || (err instanceof ApiError ? err.message : "Please try again."), variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const display = user.name.split(" ")[0];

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
              <span className="font-extrabold text-2xl text-primary">{display.charAt(0).toUpperCase()}</span>
            </div>
            <div>
              <h1 className="font-extrabold text-2xl text-white">Welcome back, {display}</h1>
              <p className="text-white/50 text-sm">{user.email}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="inline-flex h-9 items-center rounded-lg p-1 text-muted-foreground bg-muted w-full justify-start overflow-x-auto flex-nowrap mb-6">
          <Link to="/account" className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Package className="w-3.5 h-3.5" /> Orders
          </Link>
          <Link to="/designs" className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium transition-all hover:bg-background/50 gap-1.5">
            <Palette className="w-3.5 h-3.5" /> Designs
          </Link>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium gap-1.5 opacity-50 cursor-not-allowed" disabled>
            <Heart className="w-3.5 h-3.5" /> Wishlist
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium gap-1.5 opacity-50 cursor-not-allowed" disabled>
            <MapPin className="w-3.5 h-3.5" /> Addresses
          </button>
          <button className="inline-flex items-center justify-center whitespace-nowrap rounded-md px-3 py-1 text-sm font-medium gap-1.5 opacity-50 cursor-not-allowed" disabled>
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

          <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); save(); }}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input id="email" type="email" value={user.email} disabled />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number (WhatsApp)</Label>
              <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
            </div>

            <div className="pt-4 border-t border-border">
              <h3 className="text-lg font-semibold mb-4">Change Password</h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currentPassword">Current Password</Label>
                  <Input id="currentPassword" type="password" autoComplete="current-password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="newPassword">New Password</Label>
                  <Input id="newPassword" type="password" autoComplete="new-password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                  <p className="text-xs text-muted-foreground">Leave both blank to keep your current password.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Button type="submit" className="font-semibold px-8" disabled={saving}>{saving ? "Saving…" : "Save Changes"}</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
