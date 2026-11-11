import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SEOHead } from "@/components/SEOHead";
import { Code, Plug, Shield } from "lucide-react";

const PartnerAuth = () => {
  const [isLogin, setIsLogin] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate authentication and route to partner dashboard
    navigate("/partner-dashboard");
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      <SEOHead 
        title={isLogin ? "Partner Login - AfrPrint" : "Partner Sign Up - AfrPrint"}
        description="Access the AfrPrint Partner Portal to manage your API integrations and B2B orders."
        canonical="/partner-auth"
      />
      
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 bg-primary/10 blur-[120px] rounded-full" />
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <Link to="/" className="flex justify-center mb-6">
          <img src="https://vibe.filesafe.space/1779608567073341451/assets/38260bc0-6d06-4bc3-8f91-047e39aa732f.png" alt="AfrPrint Logo" className="w-12 h-12 object-contain brightness-0 invert" />
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
          {isLogin ? "Partner Portal Login" : "Create a Partner Account"}
        </h2>
        <p className="mt-2 text-center text-sm text-white/60">
          {isLogin ? "Don't have a partner account? " : "Already an integrated partner? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="font-medium text-primary hover:text-primary/80 transition-colors"
          >
            {isLogin ? "Apply here" : "Sign in here"}
          </button>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
        <div className="bg-card/50 backdrop-blur-xl py-8 px-4 shadow-2xl sm:rounded-2xl sm:px-10 border border-white/10">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {!isLogin && (
              <>
                <div>
                  <Label htmlFor="businessName" className="text-white/80">Business / Organization Name</Label>
                  <div className="mt-1">
                    <Input id="businessName" name="businessName" type="text" required className="bg-background/50 border-white/10 text-white" />
                  </div>
                </div>
                <div>
                  <Label htmlFor="website" className="text-white/80">Website URL</Label>
                  <div className="mt-1">
                    <Input id="website" name="website" type="url" required className="bg-background/50 border-white/10 text-white" />
                  </div>
                </div>
              </>
            )}

            <div>
              <Label htmlFor="email" className="text-white/80">Work Email Address</Label>
              <div className="mt-1">
                <Input id="email" name="email" type="email" autoComplete="email" required className="bg-background/50 border-white/10 text-white" />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-white/80">Password</Label>
              <div className="mt-1">
                <Input id="password" name="password" type="password" autoComplete="current-password" required className="bg-background/50 border-white/10 text-white" />
              </div>
            </div>

            {isLogin && (
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <input
                    id="remember-me"
                    name="remember-me"
                    type="checkbox"
                    className="h-4 w-4 text-primary focus:ring-primary border-white/20 rounded bg-transparent"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm text-white/80">
                    Remember me
                  </label>
                </div>

                <div className="text-sm">
                  <a href="#" className="font-medium text-primary hover:text-primary/80">
                    Forgot password?
                  </a>
                </div>
              </div>
            )}

            <div>
              <Button type="submit" className="w-full font-semibold h-11">
                {isLogin ? "Access Dashboard" : "Apply for API Access"}
              </Button>
            </div>
          </form>

          {!isLogin && (
            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="grid grid-cols-1 gap-4 text-sm text-white/60">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Code className="w-4 h-4 text-primary" />
                  </div>
                  <span>Full REST API access for custom integrations</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Plug className="w-4 h-4 text-primary" />
                  </div>
                  <span>Pre-built plugins for Shopify & WooCommerce</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4 text-primary" />
                  </div>
                  <span>White-label fulfillment & dedicated support</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PartnerAuth;
