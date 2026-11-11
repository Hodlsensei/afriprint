import { Search, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/SEOHead";

const Tracking = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Track Your Order"
        description="Enter your order details to see real-time status of your AfrPrint order."
        canonical="/tracking"
        noIndex={true}
      />
      <div className="bg-[#0f172a] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">Track Your Order</h1>
          <p className="text-white/60 text-lg">Enter your order details to see real-time status</p>
        </div>
      </div>
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-card rounded-2xl border border-border p-6 md:p-8 mb-8">
          <div className="space-y-4">
            <Input placeholder="Order Number (e.g., AP-2025-1234)" />
            <Input placeholder="Email Address or Phone Number" />
            <Button className="w-full font-semibold gap-2">
              <Search className="w-4 h-4" /> Track My Order
            </Button>
          </div>
        </div>
        
        <div className="bg-accent/10 rounded-2xl border border-accent/20 p-6 text-center">
          <h3 className="font-bold text-lg text-foreground mb-2">Something not right with your order?</h3>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
            <a href="https://wa.me/234XXXXXXXXXX" target="_blank" rel="noopener noreferrer">
              <Button className="font-semibold gap-2">
                <Mail className="w-4 h-4" /> Email Support
              </Button>
            </a>
            <a href="/contact">
              <Button className="font-semibold gap-2">
                <Mail className="w-4 h-4" /> Email Support
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Tracking;