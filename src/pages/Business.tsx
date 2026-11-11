import { 
  Code, Package, TrendingUp, Activity, CheckCircle2,
  UserPlus, Key, Plug, ShoppingCart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

import { useState } from "react";

const Business = () => {
  const [formData, setFormData] = useState({
    businessName: "",
    website: "",
    platform: "",
    volume: "",
    description: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "Business API Application Form",
      formData: {
        organization: formData.businessName,
        website: formData.website,
        "contact.ecommerce_platform": formData.platform,
        "contact.expected_monthly_volume": formData.volume,
        "contact.brief_description": formData.description,
      },
      formLabels: {
        organization: "Business Name",
        website: "Website",
        "contact.ecommerce_platform": "E-commerce Platform",
        "contact.expected_monthly_volume": "Expected Monthly Volume",
        "contact.brief_description": "Brief Description",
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

    setFormData({ businessName: "", website: "", platform: "", volume: "", description: "" });
    alert("Application submitted successfully!");
  };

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
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="For Businesses"
        description="Add Print-on-Demand to Your Website. Connect your e-commerce store to our print infrastructure via API. We handle all printing, quality control, packaging, and delivery."
        canonical="/business"
      />
      <div className="bg-[#0f172a] py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-4xl md:text-6xl text-white mb-6">
            Add Print-on-Demand to <span className="text-primary">Your Website</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto mb-8">
            Connect your e-commerce store to our print infrastructure via API. We handle all printing, quality control, packaging, and delivery. You focus on selling.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/partner-auth">
              <Button className="px-8 h-10 font-semibold">Get API Access</Button>
            </Link>
            <Link to="/api-docs">
              <Button variant="outline" className="px-8 h-10 font-semibold bg-transparent border-2 border-white/30 text-white hover:bg-white hover:text-black">
                See Documentation
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-20 border-b border-border">
<h2 className="font-bold text-3xl text-foreground text-center mb-12">How Integration Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center relative">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <UserPlus className="w-8 h-8 text-primary" />
              </div>
              <div className="text-xs font-bold text-primary mb-1">Step 1</div>
              <h3 className="font-bold text-foreground mb-1">Create a Partner Account</h3>
              <p className="text-muted-foreground text-sm">Register your business profile to gain access to the secure merchant ecosystem.</p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Key className="w-8 h-8 text-primary" />
              </div>
              <div className="text-xs font-bold text-primary mb-1">Step 2</div>
              <h3 className="font-bold text-foreground mb-1">Get API Key</h3>
              <p className="text-muted-foreground text-sm">Generate your unique, secure API key directly from your newly created merchant dashboard.</p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Plug className="w-8 h-8 text-primary" />
              </div>
              <div className="text-xs font-bold text-primary mb-1">Step 3</div>
              <h3 className="font-bold text-foreground mb-1">Connect to Your Store</h3>
              <p className="text-muted-foreground text-sm">Integrate seamlessly via our REST API endpoints with any major e-commerce platform.</p>
            </div>
            <div className="text-center relative">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <ShoppingCart className="w-8 h-8 text-primary" />
              </div>
              <div className="text-xs font-bold text-primary mb-1">Step 4</div>
              <h3 className="font-bold text-foreground mb-1">Start Fulfilling Orders</h3>
              <p className="text-muted-foreground text-sm">Your orders will now flow automatically into our system—we handle printing, packaging, and shipping.</p>
            </div>
          </div>
        </div>

        <div className="py-20">
          <div className="bg-[#0f172a] rounded-2xl p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <h2 className="font-bold text-2xl text-white mb-4">Simple, Powerful API</h2>
                <p className="text-white/60 mb-6">
                  Create orders, track fulfillment, and manage products programmatically. Full REST API with webhook support.
                </p>
                <div className="flex flex-wrap gap-3 mb-6">
                  <div className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold bg-white/10 text-white/80">WooCommerce</div>
                  <div className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold bg-white/10 text-white/80">Shopify</div>
                  <div className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold bg-white/10 text-white/80">Wix</div>
                  <div className="inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-semibold bg-white/10 text-white/80">Custom API</div>
                </div>
                <Link to="/api-docs">
                  <Button className="font-semibold">View Full Documentation</Button>
                </Link>
              </div>
              <div className="bg-white/5 rounded-xl p-4 font-mono text-sm text-white/80 overflow-x-auto">
                <pre>{`curl -X POST \\
  https://api.afrprint.com/v1/orders \\
  -H "X-API-Key: pk_live_xxx" \\
  -d '{
    "product_id": "tshirt_001",
    "design_url": "https://...",
    "quantity": 10,
    "variant": {
      "color": "black",
      "size": "L"
    },
    "shipping": {
      "name": "Adaeze Okonkwo",
      "city": "Lagos",
      "state": "Lagos",
      "country": "NG"
    }
  }'`}</pre>
              </div>
            </div>
          </div>
        </div>

        <div className="pb-20">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-bold text-3xl text-foreground mb-4">Apply for API Access</h2>
              <div className="bg-muted p-4 rounded-lg text-sm text-muted-foreground text-left space-y-2 mb-4">
                <p><strong>Why is this required after creating an account?</strong></p>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Operational Capacity:</strong> We need to anticipate server load and physical inventory demands based on your expected volume.</li>
                  <li><strong>Technical Vetting:</strong> Helps our team approve configurations that match your platform, preventing broken API calls.</li>
                  <li><strong>Automated Provisioning:</strong> Your answers determine whether your account stays on a trial tier or gets routed to high-volume enterprise infrastructure.</li>
                </ul>
              </div>
              <p className="text-muted-foreground">Once approved, your account status will activate and unlock your API keys and Partner Dashboard.</p>
            </div>
            <div className="bg-card rounded-2xl border border-border p-6 md:p-8 space-y-4">
              <Input placeholder="Business / Brand Name" />
              <Input placeholder="Website URL" />
              <select className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring">
                <option value="" disabled selected hidden>Current e-commerce platform</option>
                <option value="woocommerce">WooCommerce</option>
                <option value="shopify">Shopify</option>
                <option value="wix">Wix</option>
                <option value="squarespace">Squarespace</option>
                <option value="magento">Magento</option>
                <option value="bigcommerce">BigCommerce</option>
                <option value="custom">Custom Built / Other</option>
              </select>
              <select className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-ring">
                <option value="" disabled selected hidden>Expected monthly order volume</option>
                <option value="1-50">1 - 50 orders</option>
                <option value="51-200">51 - 200 orders</option>
                <option value="201-1000">201 - 1,000 orders</option>
                <option value="1000+">1,000+ orders</option>
              </select>
              <Textarea placeholder="Brief description of your use case" className="min-h-[60px]" />
              <Button className="w-full font-semibold">Apply for API Access</Button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Business;
