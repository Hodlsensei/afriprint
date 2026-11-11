import { useState } from "react";
import { Search, ShoppingCart, Palette, Truck, Briefcase, RotateCcw, Shield, User, MessageCircle, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { SEOHead } from "@/components/SEOHead";

const faqs = [
  {
    category: "Ordering & Payments",
    items: [
      { q: "What payment methods do you accept?", a: "We accept all major credit/debit cards, bank transfers, USSD, and mobile money via Paystack and Flutterwave." },
      { q: "Is there a minimum order quantity?", a: "No! You can order just 1 item, or 10,000 items. However, we offer significant discounts for bulk orders." },
      { q: "Can I change my order after placing it?", a: "Orders enter our production queue almost immediately. If you need to make a change, please contact us within 1 hour of placing your order." }
    ]
  },
  {
    category: "Design & Customization",
    items: [
      { q: "What file formats do you accept?", a: "We accept PNG, JPG, PDF, SVG, AI, and EPS files. For the best print quality, we recommend high-resolution PNGs with transparent backgrounds (300 DPI)." },
      { q: "Will the printed colors match my screen?", a: "We use professional CMYK printing. While we strive for exact color matching, screen colors (RGB) can appear slightly different when printed on physical materials." },
      { q: "Can I use copyrighted images?", a: "You must own the rights or have permission to use any designs you upload. We reserve the right to reject orders containing copyrighted or inappropriate material." }
    ]
  },
  {
    category: "Shipping & Delivery",
    items: [
      { q: "How long does production take?", a: "Most orders are printed and ready to ship within 1-3 business days. Bulk orders may take slightly longer." },
      { q: "Where do you deliver?", a: "We deliver to all 36 states in Nigeria and over 20 African countries." },
      { q: "How can I track my order?", a: "Once your order ships, you'll receive an email with a tracking link. You can also track your order directly on our website using your order number." }
    ]
  },
  {
    category: "Business / API Partners",
    items: [
      { q: "How does the API integration work?", a: "Our API allows you to connect your e-commerce store directly to our print facility. When a customer orders on your site, the order is automatically sent to us for fulfillment." },
      { q: "Do you offer white-label shipping?", a: "Yes! For our business partners, all packages are shipped unbranded or with your brand's return address." }
    ]
  },
  {
    category: "Returns & Refunds",
    items: [
      { q: "What is your return policy?", a: "Because all items are custom printed, we do not accept returns for buyer's remorse or sizing issues. However, if there is a defect or printing error, we will gladly reprint the item at no cost." },
      { q: "My item arrived damaged. What do I do?", a: "Please contact us within 48 hours of delivery with photos of the damaged item. We will arrange a replacement immediately." }
    ]
  }
];

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState("Ordering & Payments");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredFaqs = faqs.map(category => {
    if (searchQuery) {
      return {
        ...category,
        items: category.items.filter(item => 
          item.q.toLowerCase().includes(searchQuery.toLowerCase()) || 
          item.a.toLowerCase().includes(searchQuery.toLowerCase())
        )
      };
    }
    return category;
  }).filter(category => category.items.length > 0);

  const displayFaqs = searchQuery ? filteredFaqs : faqs.filter(c => c.category === activeCategory);

  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Frequently Asked Questions"
        description="Find answers to common questions about ordering, design, shipping, business partnerships, and returns."
        canonical="/faq"
      />
      <div className="bg-[#0f172a] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-6">
            Frequently Asked Questions
          </h1>
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40"
              placeholder="Search for your question..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {!searchQuery && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-10">
            {[
              { id: "Ordering & Payments", icon: ShoppingCart },
              { id: "Design & Customization", icon: Palette },
              { id: "Shipping & Delivery", icon: Truck },
              { id: "Business / API Partners", icon: Briefcase },
              { id: "Returns & Refunds", icon: RotateCcw }
            ].map((cat) => {
              const Icon = cat.icon;
              return (
                <button 
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`p-4 rounded-xl border text-center transition-all ${activeCategory === cat.id ? 'bg-primary/10 border-primary shadow-sm' : 'bg-card border-border hover:border-primary/40'}`}
                >
                  <Icon className={`w-5 h-5 mx-auto mb-2 ${activeCategory === cat.id ? 'text-primary' : 'text-muted-foreground'}`} />
                  <p className={`text-xs font-semibold ${activeCategory === cat.id ? 'text-primary' : 'text-foreground'}`}>{cat.id}</p>
                </button>
              );
            })}
          </div>
        )}

        <div className="mb-12 max-w-3xl mx-auto">
          {displayFaqs.length > 0 ? (
            displayFaqs.map((category, idx) => (
              <div key={idx} className="mb-8">
                {searchQuery && <h3 className="font-bold text-xl mb-4 text-primary">{category.category}</h3>}
                <Accordion type="single" collapsible className="w-full">
                  {category.items.map((item, i) => (
                    <AccordionItem key={i} value={`item-${idx}-${i}`}>
                      <AccordionTrigger className="text-left font-semibold text-lg">{item.q}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-base leading-relaxed">
                        {item.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))
          ) : (
            <div className="text-center py-10">
              <p className="text-muted-foreground text-lg">No questions found matching "{searchQuery}".</p>
            </div>
          )}
        </div>

        <div className="bg-amber-500/10 rounded-2xl border border-amber-500/20 p-8 text-center max-w-3xl mx-auto">
          <h3 className="font-bold text-xl text-foreground mb-2">
            Can't find what you're looking for?
          </h3>
          <p className="text-muted-foreground text-sm mb-4">
            Our support team is ready to help
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button className="gap-2">
              <Mail className="w-4 h-4" /> Email Us
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-white gap-2">
              <Mail className="w-4 h-4" /> Email Support
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;