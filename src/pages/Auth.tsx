import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SEOHead } from "@/components/SEOHead";
import { useToast } from "@/components/ui/use-toast";
import { ApiError, auth, type User } from "@/lib/api";

type Mode = "login" | "register" | "forgot";

const Auth = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [mode, setMode] = useState<Mode>("login");
  const [accountType, setAccountType] = useState<"individual" | "partner">("individual");
  const [form, setForm] = useState({ name: "", email: "", password: "", businessName: "" });
  const [loading, setLoading] = useState(false);

  const isLogin = mode === "login";
  const isForgot = mode === "forgot";
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("type") === "partner") {
      setMode("register");
      setAccountType("partner");
    }
  }, [location]);

  const goAfterAuth = (user: User) => {
    const next = new URLSearchParams(location.search).get("next");
    if (user.role === "ADMIN") navigate("/admin");
    else if (user.role === "PARTNER") navigate("/partner-dashboard");
    else navigate(next && next.startsWith("/") && !next.startsWith("//") ? next : "/account");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isForgot) {
        await auth.forgotPassword(form.email);
        toast({ title: "Check your email", description: "If an account exists for that address, we've sent a reset link." });
        setMode("login");
      } else if (isLogin) {
        goAfterAuth(await auth.login(form.email, form.password));
      } else {
        goAfterAuth(
          await auth.register({
            name: form.name,
            email: form.email,
            password: form.password,
            accountType,
            businessName: accountType === "partner" ? form.businessName || undefined : undefined,
          }),
        );
      }
    } catch (err) {
      const details = err instanceof ApiError && Array.isArray(err.details) ? (err.details as { message: string }[])[0]?.message : "";
      toast({
        title: isLogin ? "Could not sign in" : "Something went wrong",
        description: details || (err instanceof ApiError ? err.message : "Please try again."),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const soon = () => toast({ title: "Coming soon", description: "Social sign-in isn't available yet. Please use your email." });

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <SEOHead
        title={isLogin ? "Login - AfrPrint" : "Sign Up - AfrPrint"}
        description="Access your AfrPrint account to manage orders, designs, and track shipments."
        canonical="/auth"
      />

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex justify-center mb-6">
          <img src="https://vibe.filesafe.space/1779608567073341451/assets/38260bc0-6d06-4bc3-8f91-047e39aa732f.png" alt="AfrPrint Logo" className="w-12 h-12 object-contain" />
        </Link>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
          {isForgot ? "Reset your password" : isLogin ? "Sign in to your account" : "Create a new account"}
        </h2>
        <p className="mt-2 text-center text-sm text-slate-600">
          {isForgot ? (
            <button onClick={() => setMode("login")} className="font-medium text-primary hover:text-primary/80">Back to sign in</button>
          ) : (
            <>
              Or{" "}
              <button onClick={() => setMode(isLogin ? "register" : "login")} className="font-medium text-primary hover:text-primary/80">
                {isLogin ? "create an account instead" : "sign in to your existing account"}
              </button>
            </>
          )}
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-slate-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {mode === "register" && (
              <div>
                <Label htmlFor="name">Full Name</Label>
                <div className="mt-1">
                  <Input id="name" name="name" type="text" required minLength={2} value={form.name} onChange={set("name")} autoComplete="name" />
                </div>
              </div>
            )}

            {mode === "register" && (
              <div>
                <Label>Account Type</Label>
                <div className="mt-2 flex gap-4">
                  <label className="flex items-center gap-2">
                    <input type="radio" name="accountType" value="individual" checked={accountType === "individual"} onChange={() => setAccountType("individual")} className="text-primary focus:ring-primary" />
                    <span className="text-sm">Individual</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" name="accountType" value="partner" checked={accountType === "partner"} onChange={() => setAccountType("partner")} className="text-primary focus:ring-primary" />
                    <span className="text-sm">Business Partner</span>
                  </label>
                </div>
              </div>
            )}

            {mode === "register" && accountType === "partner" && (
              <div>
                <Label htmlFor="businessName">Business Name</Label>
                <div className="mt-1">
                  <Input id="businessName" name="businessName" type="text" required value={form.businessName} onChange={set("businessName")} />
                </div>
              </div>
            )}

            <div>
              <Label htmlFor="email">Email address</Label>
              <div className="mt-1">
                <Input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={set("email")} />
              </div>
            </div>

            {!isForgot && (
              <div>
                <Label htmlFor="password">Password</Label>
                <div className="mt-1">
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={isLogin ? "current-password" : "new-password"}
                    required
                    minLength={isLogin ? 1 : 8}
                    value={form.password}
                    onChange={set("password")}
                  />
                </div>
                {!isLogin && <p className="text-xs text-slate-500 mt-1">At least 8 characters.</p>}
              </div>
            )}

            {isLogin && (
              <div className="text-sm text-right">
                <button type="button" onClick={() => setMode("forgot")} className="font-medium text-primary hover:text-primary/80">
                  Forgot your password?
                </button>
              </div>
            )}

            <div>
              <Button type="submit" className="w-full font-semibold" disabled={loading}>
                {loading ? "Please wait…" : isForgot ? "Send reset link" : isLogin ? "Sign in" : "Sign up"}
              </Button>
            </div>
          </form>

          {!isForgot && (
            <div className="mt-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-slate-500">Or continue with</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <Button variant="outline" className="w-full" onClick={soon} type="button">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="currentColor" d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.761H12.545z" />
                  </svg>
                  Google
                </Button>
                <Button variant="outline" className="w-full" onClick={soon} type="button">
                  Apple
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Auth;
