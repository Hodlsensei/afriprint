import { useState, useEffect } from "react";
import { 
  Package, TrendingUp, Activity, CheckCircle2,
  Code, Settings, CreditCard, LifeBuoy, ShoppingCart, Box, Copy
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";
import { Link, useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const PartnerDashboard = () => {
  const [activeTab, setActiveTab] = useState("overview");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Mock authentication check
    const authStatus = localStorage.getItem("partner_auth");
    if (authStatus !== "true") {
      navigate("/business");
    } else {
      setIsAuthenticated(true);
    }
  }, [navigate]);

  if (!isAuthenticated) return null;

  const chartData = [
    { name: 'Mon', value: 12 },
    { name: 'Tue', value: 18 },
    { name: 'Wed', value: 8 },
    { name: 'Thu', value: 25 },
    { name: 'Fri', value: 31 },
    { name: 'Sat', value: 18 },
    { name: 'Sun', value: 7 },
  ];

  return (
    <div className="bg-background min-h-screen pb-20">
      <SEOHead 
        title="Partner Dashboard"
        description="Manage your API integration, orders, and billing."
        canonical="/partner-dashboard"
        noIndex={true}
      />
      
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-extrabold text-2xl text-foreground">StyleHub Nigeria</h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-sm text-muted-foreground">Partner ID: PRT-8829</span>
                <span className="inline-flex items-center rounded-md px-2 py-0.5 font-semibold bg-primary/10 text-primary text-xs">
                  Growth Plan
                </span>
              </div>
            </div>
            <Link to="/api-docs">
              <Button variant="outline" className="gap-2">
                <Code className="w-4 h-4" /> API Docs
              </Button>
            </Link>
          </div>

          <div className="flex gap-6 mt-8 overflow-x-auto hide-scrollbar">
            {[
              { id: "overview", label: "Overview", icon: Activity },
              { id: "orders", label: "Orders", icon: ShoppingCart },
              { id: "products", label: "Products", icon: Box },
              { id: "api", label: "API & Webhooks", icon: Code },
              { id: "billing", label: "Billing", icon: CreditCard },
              { id: "settings", label: "Settings", icon: Settings },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id 
                    ? "border-primary text-primary" 
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
                }`}
              >
                <tab.icon className="w-4 h-4" /> {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground font-medium">Today's Orders</p>
                  <Package className="w-4 h-4 text-primary" />
                </div>
                <p className="font-extrabold text-3xl text-foreground">7</p>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground font-medium">This Week</p>
                  <TrendingUp className="w-4 h-4 text-green-500" />
                </div>
                <p className="font-extrabold text-3xl text-foreground">120</p>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground font-medium">This Month</p>
                  <Activity className="w-4 h-4 text-amber-500" />
                </div>
                <p className="font-extrabold text-3xl text-foreground">487</p>
              </div>
              <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground font-medium">Completion Rate</p>
                  <CheckCircle2 className="w-4 h-4 text-green-500" />
                </div>
                <p className="font-extrabold text-3xl text-foreground">98.7%</p>
              </div>
            </div>

            <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
              <h3 className="font-bold text-foreground mb-6">Orders This Week</h3>
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} />
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={50} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}

        {activeTab === "api" && (
          <div className="space-y-6">
            <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
              <h3 className="font-bold text-lg text-foreground mb-4">API Keys</h3>
              <p className="text-sm text-muted-foreground mb-6">Use these keys to authenticate your API requests. Keep your secret key safe.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-foreground mb-1.5 block">Public Key</label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-muted px-3 py-2 rounded-md text-sm font-mono text-foreground border border-border">pk_live_8f92j39f823j9f823j9</code>
                    <Button variant="outline" size="icon"><Copy className="w-4 h-4" /></Button>
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground mb-1.5 block">Secret Key</label>
                  <div className="flex items-center gap-2">
                    <code className="flex-1 bg-muted px-3 py-2 rounded-md text-sm font-mono text-foreground border border-border">sk_live_*************************</code>
                    <Button variant="outline" size="icon"><Copy className="w-4 h-4" /></Button>
                  </div>
                </div>
              </div>
              <Button className="mt-6 font-semibold" variant="secondary">Roll Keys</Button>
            </div>

            <div className="bg-card rounded-xl border border-border p-6 shadow-sm">
              <h3 className="font-bold text-lg text-foreground mb-4">Webhooks</h3>
              <p className="text-sm text-muted-foreground mb-6">Receive real-time updates about your orders.</p>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-semibold text-foreground mb-1.5 block">Endpoint URL</label>
                  <div className="flex items-center gap-2">
                    <input type="text" className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50" defaultValue="https://stylehub.ng/api/webhooks/afrprint" />
                    <Button className="font-semibold">Save</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other tabs can be placeholders or just show a coming soon message for now */}
        {["orders", "products", "billing", "settings"].includes(activeTab) && (
          <div className="text-center py-20 bg-card rounded-xl border border-border">
            <h3 className="font-bold text-xl text-foreground mb-2">Coming Soon</h3>
            <p className="text-muted-foreground">This section is currently under development.</p>
          </div>
        )}

      </div>
    </div>
  );
};

export default PartnerDashboard;