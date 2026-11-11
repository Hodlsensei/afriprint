import { useState } from "react";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SEOHead } from "@/components/SEOHead";

const Bundles = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Bundles");
  
  const [customItems, setCustomItems] = useState([
    { name: 'T-Shirts', price: 4500, quantity: 0 },
    { name: 'Mugs', price: 3000, quantity: 0 },
    { name: 'Phone Cases', price: 4000, quantity: 0 },
    { name: 'Tote Bags', price: 3500, quantity: 0 },
  ]);

  const updateCustomItem = (index: number, delta: number) => {
    const newItems = [...customItems];
    newItems[index].quantity = Math.max(0, newItems[index].quantity + delta);
    setCustomItems(newItems);
  };

  const customTotal = customItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const discountRate = customTotal > 50000 ? 0.2 : customTotal > 20000 ? 0.1 : 0;
  const finalCustomTotal = customTotal * (1 - discountRate);

  const categories = [
    "All Bundles", "Occasions", "Starter Kits", "Business Branding", 
    "Event Packs", "Corporate Gifts"
  ];

  const bundles = [
    {
      id: 1,
      icon: "💍",
      title: "Wedding Souvenir Package",
      desc: "Make your wedding day unforgettable with matching branded souvenirs for all your guests",
      items: [
        "50 Custom T-Shirts (bride & groom design)",
        "50 Custom Branded Caps",
        "50 Branded Tote Bags",
        "Personalised Thank-You Note Cards for each guest"
      ],
      delivery: "7–10 days",
      originalPrice: "₦420,000",
      price: "₦335,000",
      note: "Includes a printed personalised message from the couple to every guest",
      savings: "₦85,000"
    },
    {
      id: 2,
      icon: "🎂",
      title: "Birthday Package",
      desc: "Turn your birthday into a brand — matching outfits and gifts for your squad",
      items: [
        "20 Custom T-Shirts (birthday theme)",
        "20 Branded Caps",
        "20 Printed Gift Bags",
        "Personalised 'Thank You for Celebrating with Me' note cards"
      ],
      delivery: "5–7 days",
      originalPrice: "₦185,000",
      price: "₦148,000",
      note: "Each guest gets a personalised printed card from the celebrant",
      savings: "₦37,000"
    },
    {
      id: 3,
      icon: "❤️",
      title: "Anniversary Package",
      desc: "Celebrate your love story with personalised keepsakes for you and your guests",
      items: [
        "2 Custom Couple T-Shirts",
        "10 Guest Souvenirs (Mugs)",
        "Framed Anniversary Canvas Print",
        "Personalised 'Thank You for Sharing Our Journey' note cards"
      ],
      delivery: "5–7 days",
      originalPrice: "₦95,000",
      price: "₦76,000",
      note: "Includes premium printed notes signed with your names and anniversary year",
      savings: "₦19,000"
    },
    {
      id: 4,
      icon: "🎓",
      title: "Graduation Celebration Pack",
      desc: "Celebrate your achievement in style with your family and friends",
      items: [
        "10 Custom Graduation T-Shirts",
        "10 Branded Caps",
        "10 Branded Tote Bags",
        "Personalised 'Congratulations' message cards"
      ],
      delivery: "5–7 days",
      originalPrice: "₦120,000",
      price: "₦96,000",
      note: "Personalised notes can include the graduate's name, school, and graduation year",
      savings: "₦24,000"
    },
    {
      id: 5,
      icon: "🏠",
      title: "Housewarming Bundle",
      desc: "Welcome guests into your new home with thoughtful branded gifts",
      items: [
        "Custom 'Home Sweet Home' Canvas Print",
        "5 Branded Mugs",
        "5 Custom Pillow Cases",
        "Personalised welcome note cards for guests"
      ],
      delivery: "5–7 days",
      originalPrice: "₦78,000",
      price: "₦62,000",
      note: "Includes printed cards with your family name and move-in year",
      savings: "₦16,000"
    },
    {
      id: 6,
      icon: "🚀",
      title: "Brand Starter Kit",
      desc: "Perfect for new brands making a bold first impression",
      items: [
        "5 Custom T-Shirts",
        "3 Branded Mugs",
        "1 Custom Tote Bag"
      ],
      delivery: "5–7 days",
      originalPrice: "₦50,400",
      price: "₦39,000",
      savings: "₦11,400"
    },
    {
      id: 7,
      icon: "🎉",
      title: "Event Pack",
      desc: "Ideal for concerts, sports events & corporate outings",
      items: [
        "20 Custom T-Shirts",
        "20 Custom Branded Caps"
      ],
      delivery: "7–10 days",
      originalPrice: "₦144,000",
      price: "₦114,000",
      savings: "₦30,000"
    },
    {
      id: 8,
      icon: "💼",
      title: "Corporate Gift Set",
      desc: "Impress clients and reward your team in style",
      items: [
        "10 Branded Mugs",
        "10 Custom Notebooks",
        "10 Branded Pens"
      ],
      delivery: "5–7 days",
      originalPrice: "₦90,000",
      price: "₦69,600",
      savings: "₦20,400"
    },
    {
      id: 9,
      icon: "👔",
      title: "Business Branding Pack",
      desc: "Complete branding solution for small businesses",
      items: [
        "10 Polo Shirts",
        "5 Branded Mugs",
        "100 Business Cards"
      ],
      delivery: "7–10 days",
      originalPrice: "₦115,000",
      price: "₦93,000",
      savings: "₦22,000"
    },
    {
      id: 10,
      icon: "🎁",
      title: "Holiday Gift Bundle",
      desc: "The perfect gift for your team or loved ones",
      items: [
        "5 Custom Hoodies",
        "5 Branded Mugs",
        "5 Custom Phone Cases"
      ],
      delivery: "5–7 days",
      originalPrice: "₦132,000",
      price: "₦106,000",
      savings: "₦26,000"
    },
    {
      id: 11,
      icon: "🏃",
      title: "Fitness Merch Pack",
      desc: "Perfect for gyms, fitness events, and sports teams",
      items: [
        "10 Gym T-Shirts",
        "10 Water Bottles",
        "10 Tote Bags"
      ],
      delivery: "7–10 days",
      originalPrice: "₦102,000",
      price: "₦82,000",
      savings: "₦20,000"
    }
  ];

  const filteredBundles = selectedCategory === "All Bundles" 
    ? bundles 
    : bundles.filter(b => b.title.includes(selectedCategory.split(' ')[0]) || b.desc.includes(selectedCategory.split(' ')[0]));

  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Print Bundles"
        description="Mix and match products, customize everything, and save up to 30%. Save big with our print bundles."
        canonical="/bundles"
      />
      <div className="bg-[#0f172a] py-16 md:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">
            Save Big With Our Print Bundles
          </h1>
          <p className="text-white/60 text-lg">
            Mix and match products, customize everything, and save up to 30%.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category, index) => (
            <button 
              key={index} 
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {filteredBundles.map((bundle) => (
            <div key={bundle.id} className="bg-card rounded-xl border border-border p-6 hover:shadow-xl hover:border-primary/20 transition-all flex flex-col">
              <div className="text-4xl mb-3">{bundle.icon}</div>
              <h3 className="font-bold text-xl text-foreground mb-1">{bundle.title}</h3>
              <p className="text-muted-foreground text-xs mb-4">{bundle.desc}</p>
              
              <ul className="space-y-2 mb-6 flex-1">
                {bundle.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0"></span>
                    {item}
                  </li>
                ))}
              </ul>
              
              <div className="mb-2 text-xs text-muted-foreground">Est. delivery: {bundle.delivery}</div>
              <div className="mb-4">
                <span className="text-muted-foreground line-through text-sm mr-2">{bundle.originalPrice}</span>
                <span className="font-bold text-2xl text-foreground">{bundle.price}</span>
              </div>
              
              {bundle.note && (
                <div className="mb-3 bg-primary/5 border border-primary/20 rounded-lg p-3">
                  <p className="text-xs text-primary">✉️ <strong>Note included:</strong> {bundle.note}</p>
                </div>
              )}
              
              <div className="inline-flex items-center rounded-md px-2.5 py-0.5 shadow w-fit mb-4 bg-accent/10 text-accent font-semibold text-xs">
                Save {bundle.savings}
              </div>
              
              <Button className="w-full font-semibold gap-2">
                <ShoppingCart className="w-4 h-4" /> Customize & Order
              </Button>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto bg-card rounded-2xl border border-border p-8 mb-16 text-center">
          <h2 className="font-bold text-2xl text-foreground mb-2">Build Your Own Custom Bundle</h2>
          <p className="text-muted-foreground text-sm mb-8">Select products and quantities. The more you add, the more you save.</p>
          
          <div className="space-y-4 max-w-md mx-auto mb-8">
            {customItems.map((item, i) => (
              <div key={i} className="flex items-center justify-between bg-muted/50 p-3 rounded-xl border border-border">
                <div className="text-left">
                  <span className="font-medium text-sm block">{item.name}</span>
                  <span className="text-xs text-muted-foreground">₦{item.price.toLocaleString()} ea</span>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => updateCustomItem(i, -1)} className="w-8 h-8 rounded-md bg-background border border-border flex items-center justify-center hover:bg-muted">-</button>
                  <span className="w-4 text-center text-sm font-semibold">{item.quantity}</span>
                  <button onClick={() => updateCustomItem(i, 1)} className="w-8 h-8 rounded-md bg-background border border-border flex items-center justify-center hover:bg-muted">+</button>
                </div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-between max-w-md mx-auto">
            <div className="text-left">
              <p className="text-xs text-muted-foreground">Estimated Total {discountRate > 0 && <span className="text-emerald-500 font-medium">({discountRate * 100}% off)</span>}</p>
              <div className="flex items-center gap-2">
                {discountRate > 0 && <span className="text-sm text-muted-foreground line-through">₦{customTotal.toLocaleString()}</span>}
                <p className="font-bold text-2xl text-foreground">₦{finalCustomTotal.toLocaleString()}</p>
              </div>
            </div>
            <Button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold" disabled={customTotal === 0}>
              Add Bundle to Cart
            </Button>
          </div>
        </div>

        <div className="max-w-3xl mx-auto mb-12">
          <h2 className="font-bold text-2xl text-foreground mb-6 text-center">Bundle FAQ</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                Can I customize each item individually?
              </AccordionTrigger>
              <AccordionContent className="px-6 text-muted-foreground">
                Yes, you can apply different designs to different items within the bundle, or use the same design across all items.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                What is the minimum order for bundles?
              </AccordionTrigger>
              <AccordionContent className="px-6 text-muted-foreground">
                Each bundle has its own fixed quantities as listed. For custom bundles, you need a minimum of 5 total items to qualify for bundle pricing.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                Can I mix colors and sizes within a bundle?
              </AccordionTrigger>
              <AccordionContent className="px-6 text-muted-foreground">
                Absolutely! You can specify the exact breakdown of sizes and colors during the customization step before adding to cart.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                How long does bundle delivery take?
              </AccordionTrigger>
              <AccordionContent className="px-6 text-muted-foreground">
                Bundle delivery times vary from 5-10 days depending on the size of the order and your location. Express options are available at checkout.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-5">
              <AccordionTrigger className="px-6 font-semibold text-sm hover:no-underline">
                Can I get custom pricing for large corporate orders?
              </AccordionTrigger>
              <AccordionContent className="px-6 text-muted-foreground">
                Yes! For orders over 100 items, please contact our sales team for special wholesale pricing.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default Bundles;
