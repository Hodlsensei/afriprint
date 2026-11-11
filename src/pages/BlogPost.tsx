import { ArrowLeft, Clock, Calendar, Share2, Facebook, Twitter, Linkedin, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const BlogPost = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="How to Start a Custom Merch Business in Nigeria With Zero Inventory"
        description="Starting a clothing brand or merchandise business used to require significant capital. You had to find a manufacturer, order hundreds of units in various sizes, pay for storage, and hope you could sell everything before trends changed. Today, the game has completely changed."
        canonical="/BlogPost"
        ogImage="https://vibe.filesafe.space/1779608567073341451/assets/2cdd6271-19c0-48ba-ad21-143e37c1c46a.jpg"
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link to="/blog" className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Blog
        </Link>
        
        <div className="mb-8">
          <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full uppercase tracking-wider mb-4">
            Business Tips
          </span>
          <h1 className="font-extrabold text-3xl md:text-5xl text-foreground mb-6 leading-tight">
            How to Start a Custom Merch Business in Nigeria With Zero Inventory
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground border-b border-border pb-8">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                A
              </div>
              <span className="font-medium text-foreground">AfrPrint Team</span>
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" /> May 20, 2025
            </div>
            <span>•</span>
            <div className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> 8 min read
            </div>
          </div>
        </div>

        <div className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-primary hover:prose-a:text-primary/80">
          <img 
            src="https://vibe.filesafe.space/1779608567073341451/assets/2cdd6271-19c0-48ba-ad21-143e37c1c46a.jpg" 
            alt="Starting a merch business" 
            className="w-full h-[400px] object-cover rounded-2xl mb-8"
          />
          
          <p className="text-lg leading-relaxed text-muted-foreground mb-6">
            Starting a clothing brand or merchandise business used to require significant capital. You had to find a manufacturer, order hundreds of units in various sizes, pay for storage, and hope you could sell everything before trends changed. Today, the game has completely changed.
          </p>
          
          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">The Print-on-Demand Revolution in Africa</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">
            Print-on-demand (POD) is a fulfillment model where products are only printed after a sale is made. This means you don't hold any inventory. When a customer buys a t-shirt from your store, the order is automatically sent to a fulfillment partner (like AfrPrint), who prints, packages, and ships the product directly to your customer under your brand name.
          </p>
          
          <h3 className="text-xl font-bold text-foreground mt-8 mb-3">Why this model works perfectly for Nigerian creators:</h3>
          <ul className="space-y-2 mb-8 text-muted-foreground list-disc pl-5">
            <li><strong>Zero Upfront Capital:</strong> You only pay for a product after your customer has paid you.</li>
            <li><strong>No Storage Costs:</strong> Say goodbye to boxes of unsold inventory sitting in your living room.</li>
            <li><strong>Test Designs Risk-Free:</strong> Want to see if a new slogan sells? Put it on a shirt. If it doesn't sell, you haven't lost a dime.</li>
            <li><strong>Focus on What Matters:</strong> You focus on designing and marketing; the printing and logistics are handled for you.</li>
          </ul>

          <div className="bg-accent/10 border-l-4 border-accent p-6 rounded-r-xl my-8">
            <h4 className="font-bold text-foreground mb-2">Pro Tip</h4>
            <p className="text-sm text-muted-foreground">
              The most successful merch brands don't just sell logos—they sell community, inside jokes, and cultural moments. Think about what your specific audience connects with.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Step-by-Step Guide to Getting Started</h2>
          
          <h3 className="text-xl font-bold text-foreground mt-6 mb-2">1. Define Your Niche</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            "Everyone" is not a target market. The best brands speak directly to a specific group of people. Are you designing for tech bros in Yaba? Fitness enthusiasts in Abuja? Afrobeats lovers in the diaspora? Choose a niche you understand intimately.
          </p>

          <h3 className="text-xl font-bold text-foreground mt-6 mb-2">2. Create Your Designs</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            You don't need to be a professional graphic designer. Tools like Canva or our built-in Design Studio make it easy to create text-based or simple graphic designs. Ensure your files are high-resolution (at least 300 DPI) and have transparent backgrounds (PNG format).
          </p>

          <h3 className="text-xl font-bold text-foreground mt-6 mb-2">3. Set Up Your Store</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            You have several options here. You can use platforms like Shopify or WooCommerce, or simply start by taking orders via Instagram and Email. If you use a website, you can integrate directly with the AfrPrint API to automate the entire fulfillment process.
          </p>

          <h3 className="text-xl font-bold text-foreground mt-6 mb-2">4. Market Your Brand</h3>
          <p className="text-muted-foreground leading-relaxed mb-8">
            Order a few samples for yourself to wear and photograph. Use these photos for your social media marketing. Leverage TikTok and Instagram Reels to show the "behind the scenes" of your brand—people love supporting creators they feel connected to.
          </p>

          <div className="bg-card border border-border rounded-2xl p-8 text-center mt-12 mb-8">
            <h3 className="font-bold text-2xl text-foreground mb-4">Ready to start your merch brand?</h3>
            <p className="text-muted-foreground mb-6">Join thousands of creators using AfrPrint to power their businesses.</p>
            <Link to="/design-studio">
              <Button size="lg" className="font-semibold">Create Your First Product</Button>
            </Link>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-foreground">Share this article:</span>
            <Button variant="outline" size="icon" className="rounded-full w-8 h-8">
              <Twitter className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full w-8 h-8">
              <Facebook className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full w-8 h-8">
              <Linkedin className="w-4 h-4" />
            </Button>
            <Button variant="outline" size="icon" className="rounded-full w-8 h-8">
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;