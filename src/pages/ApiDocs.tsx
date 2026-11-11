import { Copy } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";

const ApiDocs = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="API Documentation"
        description="API Reference for AfrPrint. Integrate our print-on-demand platform into your e-commerce store programmatically."
        canonical="/api-docs"
      />
      <div className="flex">
        <aside className="hidden lg:block w-64 border-r border-border bg-card h-screen sticky top-0 pt-20 px-4">
          <h3 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4 px-3">
            API Reference
          </h3>
          <nav className="space-y-1">
            <button onClick={() => document.getElementById('getting-started')?.scrollIntoView({ behavior: 'smooth' })} className="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors text-muted-foreground hover:text-foreground hover:bg-muted">
              Getting Started
            </button>
            <button onClick={() => document.getElementById('authentication')?.scrollIntoView({ behavior: 'smooth' })} className="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors text-muted-foreground hover:text-foreground hover:bg-muted">
              Authentication
            </button>
            <button onClick={() => document.getElementById('products-api')?.scrollIntoView({ behavior: 'smooth' })} className="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors text-muted-foreground hover:text-foreground hover:bg-muted">
              Products API
            </button>
            <button onClick={() => document.getElementById('orders-api')?.scrollIntoView({ behavior: 'smooth' })} className="w-full text-left px-3 py-2 rounded-lg text-sm transition-colors text-muted-foreground hover:text-foreground hover:bg-muted">
              Orders API
            </button>
          </nav>
        </aside>

        <main className="flex-1 max-w-4xl px-4 sm:px-6 lg:px-12 py-8 lg:py-12">
          <h1 className="font-extrabold text-3xl text-foreground mb-2">
            API Documentation
          </h1>
          <p className="text-muted-foreground mb-8">
            Base URL: <code className="bg-muted px-2 py-0.5 rounded text-sm font-mono">https://api.afrprint.com</code>
          </p>

          <section id="getting-started" className="mb-12 scroll-mt-24">
            <h2 className="font-bold text-xl text-foreground mb-4">Getting Started</h2>
            <ol className="space-y-3 text-sm text-muted-foreground list-decimal list-inside">
              <li>Create a partner account at <span className="text-primary">afrprint.com/business</span></li>
              <li>Navigate to API Keys in your partner dashboard</li>
              <li>Generate your API key</li>
              <li>Make your first test call using sandbox mode</li>
              <li>Go live when ready</li>
            </ol>
          </section>

          <section id="authentication" className="mb-12 scroll-mt-24">
            <h2 className="font-bold text-xl text-foreground mb-4">Authentication</h2>
            <p className="text-sm text-muted-foreground mb-4">Pass your API key in the request header:</p>
            <div className="relative bg-[#0f172a] rounded-lg p-4">
              <button className="absolute top-2 right-2 p-1.5 rounded bg-white/10 hover:bg-white/20 transition-colors">
                <Copy className="w-3.5 h-3.5 text-white/60" />
              </button>
              <code className="text-sm text-white/80 font-mono">X-API-Key: pk_live_your_api_key</code>
            </div>
          </section>

          <section>
            <h2 className="font-bold text-xl text-foreground mb-6">Endpoints</h2>
            <div className="space-y-8">
              
              <div id="products-api" className="bg-card rounded-xl border border-border overflow-hidden scroll-mt-24">
                <div className="p-4 border-b border-border flex items-center gap-3">
                  <div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold bg-green-500/10 text-green-600 border-green-500/20 border font-mono text-xs">
                    GET
                  </div>
                  <code className="text-sm font-mono text-foreground">/v1/products</code>
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground mb-4">List all available products</p>
                  
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Parameters</h4>
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="bg-muted">
                          <th className="text-left px-3 py-2 font-semibold">Name</th>
                          <th className="text-left px-3 py-2 font-semibold">Type</th>
                          <th className="text-left px-3 py-2 font-semibold">Required</th>
                          <th className="text-left px-3 py-2 font-semibold">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t border-border">
                          <td className="px-3 py-2 font-mono text-primary">page</td>
                          <td className="px-3 py-2 text-muted-foreground">integer</td>
                          <td className="px-3 py-2"><span className="text-muted-foreground">Optional</span></td>
                          <td className="px-3 py-2 text-muted-foreground">Page number (default: 1)</td>
                        </tr>
                        <tr className="border-t border-border">
                          <td className="px-3 py-2 font-mono text-primary">limit</td>
                          <td className="px-3 py-2 text-muted-foreground">integer</td>
                          <td className="px-3 py-2"><span className="text-muted-foreground">Optional</span></td>
                          <td className="px-3 py-2 text-muted-foreground">Results per page (default: 20, max: 100)</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Response</h4>
                  <div className="relative bg-[#0f172a] rounded-lg p-4">
                    <button className="absolute top-2 right-2 p-1.5 rounded bg-white/10 hover:bg-white/20 transition-colors">
                      <Copy className="w-3.5 h-3.5 text-white/60" />
                    </button>
                    <pre className="text-xs text-white/80 font-mono overflow-x-auto">
{`{
  "data": [
    {
      "id": "tshirt_001",
      "name": "Classic T-Shirt",
      "base_price": 3500,
      "customization_fee": 1000,
      "variants": [
        { "color": "black", "sizes": ["S","M","L","XL","XXL"] }
      ],
      "print_areas": ["front", "back"]
    }
  ],
  "pagination": { "page": 1, "total": 45 }
}`}
                    </pre>
                  </div>
                </div>
              </div>

              <div id="orders-api" className="bg-card rounded-xl border border-border overflow-hidden scroll-mt-24">
                <div className="p-4 border-b border-border flex items-center gap-3">
                  <div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold bg-primary/10 text-primary border-primary/20 border font-mono text-xs">
                    POST
                  </div>
                  <code className="text-sm font-mono text-foreground">/v1/orders</code>
                </div>
                <div className="p-4">
                  <p className="text-sm text-muted-foreground mb-4">Create a new print order</p>
                  
                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Parameters</h4>
                  <div className="overflow-x-auto mb-4">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="bg-muted">
                          <th className="text-left px-3 py-2 font-semibold">Name</th>
                          <th className="text-left px-3 py-2 font-semibold">Type</th>
                          <th className="text-left px-3 py-2 font-semibold">Required</th>
                          <th className="text-left px-3 py-2 font-semibold">Description</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t border-border">
                          <td className="px-3 py-2 font-mono text-primary">product_id</td>
                          <td className="px-3 py-2 text-muted-foreground">string</td>
                          <td className="px-3 py-2"><div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold bg-destructive/10 text-destructive text-[10px]">Required</div></td>
                          <td className="px-3 py-2 text-muted-foreground">Product ID from catalog</td>
                        </tr>
                        <tr className="border-t border-border">
                          <td className="px-3 py-2 font-mono text-primary">variant_id</td>
                          <td className="px-3 py-2 text-muted-foreground">string</td>
                          <td className="px-3 py-2"><div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold bg-destructive/10 text-destructive text-[10px]">Required</div></td>
                          <td className="px-3 py-2 text-muted-foreground">Specific variant (color/size)</td>
                        </tr>
                        <tr className="border-t border-border">
                          <td className="px-3 py-2 font-mono text-primary">design_url</td>
                          <td className="px-3 py-2 text-muted-foreground">string</td>
                          <td className="px-3 py-2"><div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold bg-destructive/10 text-destructive text-[10px]">Required</div></td>
                          <td className="px-3 py-2 text-muted-foreground">Publicly accessible URL to design file</td>
                        </tr>
                        <tr className="border-t border-border">
                          <td className="px-3 py-2 font-mono text-primary">quantity</td>
                          <td className="px-3 py-2 text-muted-foreground">integer</td>
                          <td className="px-3 py-2"><div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold bg-destructive/10 text-destructive text-[10px]">Required</div></td>
                          <td className="px-3 py-2 text-muted-foreground">Number of units</td>
                        </tr>
                        <tr className="border-t border-border">
                          <td className="px-3 py-2 font-mono text-primary">shipping_address</td>
                          <td className="px-3 py-2 text-muted-foreground">object</td>
                          <td className="px-3 py-2"><div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold bg-destructive/10 text-destructive text-[10px]">Required</div></td>
                          <td className="px-3 py-2 text-muted-foreground">Delivery address object</td>
                        </tr>
                        <tr className="border-t border-border">
                          <td className="px-3 py-2 font-mono text-primary">partner_reference</td>
                          <td className="px-3 py-2 text-muted-foreground">string</td>
                          <td className="px-3 py-2"><span className="text-muted-foreground">Optional</span></td>
                          <td className="px-3 py-2 text-muted-foreground">Your internal order ID</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Response</h4>
                  <div className="relative bg-[#0f172a] rounded-lg p-4">
                    <button className="absolute top-2 right-2 p-1.5 rounded bg-white/10 hover:bg-white/20 transition-colors">
                      <Copy className="w-3.5 h-3.5 text-white/60" />
                    </button>
                    <pre className="text-xs text-white/80 font-mono overflow-x-auto">
{`{
  "id": "ord_abc123",
  "status": "received",
  "product_id": "tshirt_001",
  "quantity": 10,
  "total_amount": 45000,
  "estimated_delivery": "2025-05-25",
  "created_at": "2025-05-20T10:30:00Z"
}`}
                    </pre>
                  </div>
                </div>
              </div>

            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default ApiDocs;
