import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Palette, Printer, Truck, Upload, LayoutTemplate, Box, FileText, MonitorPlay, Code2, Phone, Mail, Zap, Globe2, Sparkles, ShieldCheck, MapPin, Star, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEOHead } from "@/components/SEOHead";

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const heroImages = [
    "https://vibe.filesafe.space/1779608567073341451/assets/68aeae0c-fc0a-462a-ab5c-bcc35ba30488.png",
    "https://vibe.filesafe.space/1779608567073341451/assets/33a426ea-a038-4553-a3b6-01d6ce3081db.png",
    "https://vibe.filesafe.space/1779608567073341451/assets/0dfa86a6-9f23-4ae4-9f10-af08cf781d7b.png",
    "https://vibe.filesafe.space/1779608567073341451/assets/d71afc95-3a31-4a4f-9e8e-b726c2492bdd.png"
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <SEOHead 
        title="Custom Print-on-Demand in Nigeria & Africa"
        description="Nigeria's #1 print-on-demand platform. Upload your design, we print & deliver across Africa. Custom shirts, mugs, phone cases & more. No minimum order."
        canonical="/"
      />
      {/* Hero Section */}
      <section className="bg-[#0f172a] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-[300px] sm:h-[400px] lg:h-[480px] order-2 lg:order-1 flex flex-col items-center justify-center">
              {heroImages.map((img, idx) => (
                <img 
                  key={idx}
                  src={img} 
                  alt="Custom printed product" 
                  className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-1000 ${currentSlide === idx ? 'opacity-100' : 'opacity-0'}`}
                />
              ))}
              <div className="absolute bottom-4 flex gap-2">
                {heroImages.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2 h-2 rounded-full transition-all ${currentSlide === idx ? 'bg-primary w-6' : 'bg-white/30'}`}
                  />
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h1 className="font-extrabold text-4xl sm:text-5xl lg:text-6xl text-white leading-tight">
                Print Anything. <span className="text-primary">Deliver Everywhere</span> in Africa.
              </h1>
              <p className="mt-6 text-white/70 text-lg leading-relaxed max-w-lg">
                Custom print on demand for creators, businesses, and brands across Nigeria and Africa. Upload your design, pick your product, and we handle everything printing, packaging, and delivery straight to your door.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/design-studio">
                  <Button size="lg" className="font-semibold px-7">
                    🎨 Start Designing Free
                  </Button>
                </Link>
                <Link to="/business">
                  <Button size="lg" variant="outline" className="bg-transparent border-2 border-white/30 text-white hover:bg-white hover:text-black font-semibold px-7">
                    🔗 Integrate Your Store
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                  <span>No minimum order</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                  <span>Delivered across Africa</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/60">
                  <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0" />
                  <span>Quality guaranteed on every print</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* How It Works */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">How It Works</p>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900">As Easy as 1, 2, 3</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Palette className="w-9 h-9 text-primary" />
              </div>
              <div className="text-4xl font-extrabold text-primary/20 mb-2">01</div>
              <h3 className="font-bold text-xl text-slate-900 mb-3">Choose & Design</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto">
                Pick from 100+ products. Upload your own design or choose from our ready made library. Customize everything placement, size, colors, text.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Printer className="w-9 h-9 text-primary" />
              </div>
              <div className="text-4xl font-extrabold text-primary/20 mb-2">02</div>
              <h3 className="font-bold text-xl text-slate-900 mb-3">We Print It</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto">
                Once your order is placed, our team prints your product using professional-grade equipment right here in Nigeria. Every order goes through quality inspection before it leaves our facility.
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <Truck className="w-9 h-9 text-primary" />
              </div>
              <div className="text-4xl font-extrabold text-primary/20 mb-2">03</div>
              <h3 className="font-bold text-xl text-slate-900 mb-3">Delivered to You</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs mx-auto">
                We package your order and ship it to your doorstep anywhere in Nigeria or across Africa. Track your order every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Print */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">What We Print</p>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-4">Over 100 Products. Endless Possibilities.</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">From everyday wearables to corporate merchandise if you can design it, we can print it.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {[
              { title: "Apparel", desc: "T-shirts, hoodies, polo shirts, caps & more", icon: "👕", img: "https://vibe.filesafe.space/1779608567073341451/assets/33a426ea-a038-4553-a3b6-01d6ce3081db.png" },
              { title: "Drinkware", desc: "Mugs, water bottles, tumblers & flasks", icon: "☕", img: "https://vibe.filesafe.space/1779608567073341451/assets/762f561b-b88c-4860-bd36-e0c2588907c0.png" },
              { title: "Phone Cases", desc: "All major iPhone and Android brands supported", icon: "📱", img: "https://vibe.filesafe.space/1779608567073341451/assets/68aeae0c-fc0a-462a-ab5c-bcc35ba30488.png" },
              { title: "Wall Art & Canvas", desc: "Posters, framed prints, canvas wraps", icon: "🖼️", img: "https://vibe.filesafe.space/1779608567073341451/assets/d71afc95-3a31-4a4f-9e8e-b726c2492bdd.png" },
              { title: "Bags & Accessories", desc: "Tote bags, backpacks, lanyards & keychains", icon: "🎒", img: "https://vibe.filesafe.space/1779608567073341451/assets/0dfa86a6-9f23-4ae4-9f10-af08cf781d7b.png" },
              { title: "Stationery", desc: "Branded notebooks, pens, folders, planners", icon: "📋", img: "https://vibe.filesafe.space/1779608567073341451/assets/3f128248-5d6d-4c07-aefa-45d34b4bb434.png" },
              { title: "Promotional Items", desc: "Branded giveaways for events and businesses", icon: "🎁", img: "https://vibe.filesafe.space/1779608567073341451/assets/85605be3-133b-44c4-9c75-7920b93e1396.png" },
              { title: "Custom Packaging", desc: "Boxes, stickers, tissue paper, wrapping", icon: "🏷️", img: "https://vibe.filesafe.space/1779608567073341451/assets/35f62dac-6c8b-4df5-b60e-755b2e9ffd77.png" }
            ].map((product, i) => (
              <Link key={i} to="/products" className="group block relative h-48 sm:h-56 rounded-xl overflow-hidden bg-slate-200">
                <img src={product.img} alt={product.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <div className="text-2xl mb-1">{product.icon}</div>
                  <h3 className="font-bold text-white text-sm sm:text-base">{product.title}</h3>
                  <p className="text-white/60 text-xs mt-0.5 hidden sm:block">{product.desc}</p>
                </div>
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <span className="bg-white text-slate-900 font-semibold text-xs px-4 py-2 rounded-lg">Browse →</span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/products">
              <Button variant="outline" className="font-semibold">Browse All Products →</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Our Work */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Work</p>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-4">African Prints. Brought to Life.</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto mb-8">Every product tells a story rooted in African art, culture, and creativity. Here's what we've printed for creators and businesses just like you.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {["All", "Apparel", "Drinkware", "Wall Art", "Bags", "Phone Cases", "Stationery"].map((filter, i) => (
                <Link key={i} to="/products" className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${i === 0 ? "bg-primary text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
                  {filter}
                </Link>
              ))}
            </div>
          </div>
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {[
              "https://vibe.filesafe.space/1779608567073341451/assets/31fddf19-8f0d-4c72-8777-b79e7ec3a87d.png",
              "https://vibe.filesafe.space/1779608567073341451/assets/762f561b-b88c-4860-bd36-e0c2588907c0.png",
              "https://vibe.filesafe.space/1779608567073341451/assets/68aeae0c-fc0a-462a-ab5c-bcc35ba30488.png",
              "https://vibe.filesafe.space/1779608567073341451/assets/d71afc95-3a31-4a4f-9e8e-b726c2492bdd.png",
              "https://vibe.filesafe.space/1779608567073341451/assets/0dfa86a6-9f23-4ae4-9f10-af08cf781d7b.png",
              "https://vibe.filesafe.space/1779608567073341451/assets/3f128248-5d6d-4c07-aefa-45d34b4bb434.png",
              "https://vibe.filesafe.space/1779608567073341451/assets/158ce720-5396-400f-94f2-a22ddb87a739.png",
              "https://vibe.filesafe.space/1779608567073341451/assets/885511da-5d52-40f6-a1ad-5223b31eb0d1.png",
              "https://vibe.filesafe.space/1779608567073341451/assets/6bdbdd01-69ac-448e-9ce5-5b947f03b891.png"
            ].map((img, i) => (
              <Link key={i} to="/products" className="break-inside-avoid block rounded-xl overflow-hidden bg-slate-100 group relative">
                <img src={img} alt="Portfolio item" className="w-full h-auto object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                  <span className="text-white font-semibold">Custom Print</span>
                  <span className="text-white/70 text-sm">View Details</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* Ready-Made Designs */}
      <section className="py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Design Library</p>
              <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900">Pick a Design. Make It Yours.</h2>
              <p className="text-slate-500 text-lg mt-4 max-w-2xl">Browse hundreds of professionally designed templates. Choose one, customize it with your name or brand, and it's ready to print.</p>
            </div>
            <Link to="/designs" className="shrink-0">
              <Button variant="outline" className="font-semibold">Browse All Designs →</Button>
            </Link>
          </div>
          
          <div className="flex flex-wrap gap-2 mb-8">
            <Link to="/designs" className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium cursor-pointer">Afrobeats</Link>
            <Link to="/designs" className="px-4 py-2 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-full text-sm font-medium cursor-pointer transition-colors">Business & Corporate</Link>
            <Link to="/designs" className="px-4 py-2 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-full text-sm font-medium cursor-pointer transition-colors">Faith & Religion</Link>
            <Link to="/designs" className="px-4 py-2 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-full text-sm font-medium cursor-pointer transition-colors">Sports</Link>
            <Link to="/designs" className="px-4 py-2 bg-slate-100 text-slate-600 hover:bg-slate-200 rounded-full text-sm font-medium cursor-pointer transition-colors">Funny & Pop Culture</Link>
          </div>

          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 gap-6 snap-x hide-scrollbar">
            {[
              { title: "Lagos Nights", cat: "Afrobeats", img: "https://vibe.filesafe.space/1779608567073341451/assets/7d26c98f-00c5-47c9-aa4f-6cc05bf5138b.png", trending: true, layer: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="50" y="120" width="300" height="160" rx="20" fill="none" stroke="%23F97316" stroke-width="8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="900" fill="%231B3FE4">LAGOS</text></svg>` },
              { title: "CEO Mindset", cat: "Business", img: "https://vibe.filesafe.space/1779608567073341451/assets/f4da6f08-46c5-4d18-827e-070bd765f393.png", trending: false, layer: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="50" y="120" width="300" height="160" rx="20" fill="none" stroke="%23F97316" stroke-width="8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="900" fill="%231B3FE4">CEO</text></svg>` },
              { title: "Grace Over Grind", cat: "Faith", img: "https://vibe.filesafe.space/1779608567073341451/assets/78df8939-6dae-4163-84d1-07f743115d34.png", trending: true, layer: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="50" y="120" width="300" height="160" rx="20" fill="none" stroke="%23F97316" stroke-width="8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="900" fill="%231B3FE4">GRACE</text></svg>` },
              { title: "Naija Boy", cat: "Pop Culture", img: "https://vibe.filesafe.space/1779608567073341451/assets/33c94c37-7ef8-483b-b112-20ca26fe6c12.png", trending: false, layer: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="50" y="120" width="300" height="160" rx="20" fill="none" stroke="%23F97316" stroke-width="8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="900" fill="%231B3FE4">NAIJA</text></svg>` },
              { title: "African Roots", cat: "Art", img: "https://vibe.filesafe.space/1779608567073341451/assets/b3ee6588-73f7-4306-af6c-b1c34bd762f0.png", trending: false, layer: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="50" y="120" width="300" height="160" rx="20" fill="none" stroke="%23F97316" stroke-width="8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="900" fill="%231B3FE4">ROOTS</text></svg>` }
            ].map((design, i) => (
              <div key={i} className="min-w-[280px] w-[280px] sm:min-w-[320px] sm:w-[320px] snap-start group cursor-pointer">
                <div className="relative rounded-2xl overflow-hidden bg-slate-100 aspect-square mb-4">
                  <img src={design.img} alt={design.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  {design.trending && (
                    <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      🔥 Trending
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
<Link to={`/product/1?readyMade=true&designTitle=${encodeURIComponent(design.title)}&designPrice=${encodeURIComponent(design.trending ? '₦2,400' : 'Free')}&designImg=${encodeURIComponent(design.layer)}`}>
                      <Button variant="secondary" className="bg-white text-slate-900 hover:bg-slate-100 font-semibold">
                        Use This Design
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900">{design.title}</h3>
                    <p className="text-slate-500 text-sm">{design.cat}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* The Design Studio */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">The Design Studio</p>
              <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-6">No Designer? No Problem.</h2>
              <p className="text-slate-500 text-lg mb-8 leading-relaxed">
                Our online design studio lets you create professional looking custom products in minutes no design experience needed. Upload your logo, add text, choose from thousands of graphics, and see your product come to life in real time before you place your order.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Upload className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-slate-700">Upload your own designs (PNG, JPG, PDF, SVG)</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <LayoutTemplate className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-slate-700">Drag, resize, rotate full creative control</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <MonitorPlay className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-slate-700">Live mockup preview see exactly what you'll receive</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                    <Box className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <span className="text-slate-700">Save your designs and reorder anytime</span>
                </li>
              </ul>
              <Link to="/design-studio">
                <Button size="lg" className="font-semibold">
                  🎨 Try the Design Studio — It's Free
                </Button>
              </Link>
            </div>
            <Link to="/design-studio" className="block relative bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-8 group hover:border-primary/50 transition-colors">
              <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span className="ml-2">Design Studio</span>
                </div>
              </div>
              <div className="aspect-[4/3] bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center text-center p-6">
                <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
                  <Upload className="w-6 h-6 text-primary" />
                </div>
                <p className="font-medium text-slate-700 mb-1">Drop your design here</p>
                <p className="text-xs text-slate-500">PNG, JPG, PDF, SVG</p>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-4">
                <div className="bg-slate-50 rounded-lg py-2 text-center text-xs font-medium text-slate-600 group-hover:bg-primary/10 transition-colors">Upload</div>
                <div className="bg-slate-50 rounded-lg py-2 text-center text-xs font-medium text-slate-600 group-hover:bg-primary/10 transition-colors">Text</div>
                <div className="bg-slate-50 rounded-lg py-2 text-center text-xs font-medium text-slate-600 group-hover:bg-primary/10 transition-colors">Library</div>
                <div className="bg-slate-50 rounded-lg py-2 text-center text-xs font-medium text-slate-600 group-hover:bg-primary/10 transition-colors">Shapes</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Got Your Own Fabric Pattern or Design? */}
      <section className="py-20 md:py-28 bg-[#0f172a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">YOUR DESIGN, YOUR WAY</p>
              <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl mb-6">Got Your Own Fabric Pattern or Design?</h2>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                Upload your own African fabric pattern, artwork, photograph, or brand logo and we'll print it on any product in our catalog. Your unique design stays yours, and we'll handle the rest.
              </p>
              <div className="flex flex-wrap gap-2 mb-8">
                <span className="px-3 py-1 bg-white/10 rounded text-xs font-medium text-white/80">.PNG</span>
                <span className="px-3 py-1 bg-white/10 rounded text-xs font-medium text-white/80">.JPG</span>
                <span className="px-3 py-1 bg-white/10 rounded text-xs font-medium text-white/80">.PDF</span>
                <span className="px-3 py-1 bg-white/10 rounded text-xs font-medium text-white/80">.SVG</span>
                <span className="px-3 py-1 bg-transparent rounded text-xs font-medium text-white/50">up to 50MB</span>
              </div>
              <div className="flex flex-wrap gap-4 text-sm text-white/60 mb-8">
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> T-Shirts</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> Hoodies</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> Mugs</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> Phone Cases</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> Canvas Prints</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> Tote Bags</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4 text-primary" /> Notebooks</span>
              </div>
              <Link to="/design-studio">
                <Button size="lg" className="font-semibold bg-primary text-primary-foreground hover:bg-primary/90">
                  Upload & Start Designing →
                </Button>
              </Link>
            </div>
            <Link to="/design-studio" className="block bg-[#1e293b] rounded-2xl p-8 border border-white/10 border-dashed flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[300px] hover:border-primary/50 transition-colors group">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <Upload className="w-6 h-6 text-white/50 group-hover:text-primary transition-colors" />
              </div>
              <h3 className="font-semibold text-lg mb-1">Drop your design here</h3>
              <p className="text-white/50 text-sm mb-6">or click to browse files</p>
              <div className="flex gap-2 mb-12">
                <span className="px-2 py-1 bg-white/5 rounded text-[10px] text-white/40">PNG</span>
                <span className="px-2 py-1 bg-white/5 rounded text-[10px] text-white/40">JPG</span>
                <span className="px-2 py-1 bg-white/5 rounded text-[10px] text-white/40">PDF</span>
                <span className="px-2 py-1 bg-white/5 rounded text-[10px] text-white/40">SVG</span>
              </div>
              
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/20 flex justify-between text-xs text-white/40 border-t border-white/5">
                <div className="text-center">
                  <p className="font-semibold text-white/60">Max Size</p>
                  <p>50MB</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold text-white/60">Best Quality</p>
                  <p>300 DPI+</p>
                </div>
                <div className="text-center">
                  <p className="font-semibold text-white/60">Transparent</p>
                  <p>PNG/SVG</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* For Businesses */}
      <section className="py-20 md:py-28 bg-[#0f172a] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <Link to="/api-docs" className="block bg-[#1e293b] rounded-2xl p-6 sm:p-8 border border-white/10 font-mono text-sm shadow-2xl relative overflow-hidden hover:border-primary/50 transition-colors group">
                <div className="absolute top-0 right-0 p-4 opacity-50 group-hover:opacity-100 transition-opacity">
                  <Code2 className="w-24 h-24 text-white/5" />
                </div>
                <div className="flex items-center gap-2 mb-4 text-white/40 text-xs">
                  <span className="text-emerald-400">POST</span>
                  <span>/v1/orders</span>
                </div>
                <pre className="text-white/80 overflow-x-auto">
{`{
  "product_id": "tshirt_001",
  "variant": {
    "color": "black",
    "size": "L"
  },
  "design_url": "https://...",
  "quantity": 50,
  "shipping": {
    "name": "Adaeze Okonkwo",
    "city": "Lagos",
    "country": "NG"
  }
}`}
                </pre>
                <div className="mt-4 pt-4 border-t border-white/10 text-emerald-400 text-xs">
                  200 OK Order created
                </div>
              </Link>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">For Businesses</p>
              <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-white mb-6">Power Your Online Store With African Print Infrastructure</h2>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                Running a clothing brand, merch store, or e-commerce business? Connect your website to our platform via API and offer custom print on demand products to your customers without ever touching a single product.
              </p>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">
                We handle all the printing, quality checking, packaging, and delivery. You focus on selling.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-white/80">Works with Shopify, WooCommerce, Wix & any custom website</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-white/80">White-label fulfillment your brand on every package</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-white/80">Real-time order tracking passed back to your store</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-white/80">Competitive wholesale pricing with volume discounts</span>
                </li>
              </ul>
              <div className="flex flex-wrap gap-4">
                <Link to="/api-docs">
                  <Button size="lg" className="font-semibold">
                    Get API Access
                  </Button>
                </Link>
                <Link to="/how-it-works">
                  <Button size="lg" variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white hover:text-black font-semibold">
                    See How It Works
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Advantage */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Advantage</p>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900">Built for Africa. Built for Scale.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Fast Production", desc: "Orders move from design file to printing to dispatch in as little as 24 hours. No delays, no excuses.", icon: <Zap className="w-5 h-5 text-primary" /> },
              { title: "Pan-African Delivery", desc: "We deliver to 20+ African countries with reliable courier partners and real-time tracking at every stage.", icon: <Globe2 className="w-5 h-5 text-primary" /> },
              { title: "Uncompromising Quality", desc: "Every product is inspected before dispatch. We reprint at no additional cost if quality falls short of our standard.", icon: <ShieldCheck className="w-5 h-5 text-primary" /> },
              { title: "Maximum Customization", desc: "Colors, text, placements, sizes — every detail is in your control through our professional design tool.", icon: <Sparkles className="w-5 h-5 text-primary" /> },
              { title: "Easy Integration", desc: "Plug our print engine into your existing website in hours, not weeks. Full API documentation and developer support included.", icon: <Code2 className="w-5 h-5 text-primary" /> },
              { title: "Dedicated Support", desc: "Real humans, real help. Reach us on email. Monday to Saturday.", icon: <Mail className="w-5 h-5 text-primary" /> }
            ].map((feature, i) => (
              <div key={i} className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-6">
                  {feature.icon}
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Save With Bundles */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Save With Bundles</p>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-6">More Products, Better Price.</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              Our bundles are perfect for brand launches, events, corporate gifts, and merchandise. Mix and match products, customize everything, and save up to 30%.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sm:p-8 relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="text-3xl mb-4">🚀</div>
              <h3 className="font-bold text-xl text-slate-900 mb-2">Brand Starter Kit</h3>
              <p className="text-slate-500 text-sm mb-6">Perfect for new brands making a bold first impression</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  5 Custom T-Shirts
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  3 Branded Mugs
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  1 Custom Tote Bag
                </li>
              </ul>
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-slate-400 line-through text-sm">₦50,400</span>
                  <span className="font-bold text-2xl text-slate-900">₦39,000</span>
                </div>
                <span className="text-xs font-semibold text-emerald-500 bg-emerald-50 px-2 py-1 rounded">Save ₦11,400</span>
              </div>
              <Link to="/bundles" className="block"><Button className="w-full font-semibold">Order This Bundle</Button></Link>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border-2 border-primary p-6 sm:p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-3 py-1 rounded-bl-lg">POPULAR</div>
              <div className="text-3xl mb-4">🎉</div>
              <h3 className="font-bold text-xl text-slate-900 mb-2">Event Pack</h3>
              <p className="text-slate-500 text-sm mb-6">Ideal for concerts, sports events & corporate outings</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  20 Custom T-Shirts
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  20 Custom Branded Caps
                </li>
              </ul>
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-slate-400 line-through text-sm">₦144,000</span>
                  <span className="font-bold text-2xl text-slate-900">₦114,000</span>
                </div>
                <span className="text-xs font-semibold text-emerald-500 bg-emerald-50 px-2 py-1 rounded">Save ₦30,000</span>
              </div>
              <Link to="/bundles" className="block"><Button className="w-full font-semibold">Order This Bundle</Button></Link>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 sm:p-8 relative overflow-hidden group hover:border-primary/50 transition-colors">
              <div className="text-3xl mb-4">💼</div>
              <h3 className="font-bold text-xl text-slate-900 mb-2">Corporate Gift Set</h3>
              <p className="text-slate-500 text-sm mb-6">Impress clients and reward your team in style</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  10 Branded Mugs
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  10 Custom Notebooks
                </li>
                <li className="flex items-center gap-2 text-sm text-slate-700">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  10 Branded Pens
                </li>
              </ul>
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-slate-400 line-through text-sm">₦90,000</span>
                  <span className="font-bold text-2xl text-slate-900">₦69,600</span>
                </div>
                <span className="text-xs font-semibold text-emerald-500 bg-emerald-50 px-2 py-1 rounded">Save ₦20,400</span>
              </div>
              <Link to="/bundles" className="block"><Button className="w-full font-semibold">Order This Bundle</Button></Link>
            </div>
          </div>
          <div className="mt-12 text-center">
            <Link to="/bundles">
              <Button variant="link" className="text-primary font-semibold">
                Build Your Own Custom Bundle →
              </Button>
            </Link>
          </div>
        </div>
      </section>


      {/* Testimonials */}
      <section className="py-20 md:py-28 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">What Our Customers Say</p>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-6">Trusted by Creators and Businesses Across Africa</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative group hover:shadow-md transition-all flex flex-col">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-8 italic flex-1">"I've tried three other print services in Lagos and nothing comes close. The quality of my branded shirts was incredible and they delivered faster than I expected. My clients were blown away."</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0">CA</div>
                <div>
                  <h4 className="font-bold text-slate-900">Chukwuemeka A.</h4>
                  <p className="text-xs text-slate-500">Brand Consultant — Lagos, Nigeria</p>
                </div>
              </div>
            </div>
            
            <div className="bg-primary rounded-2xl p-8 shadow-md border border-primary relative group hover:shadow-lg transition-all md:-translate-y-4 flex flex-col">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-white text-lg leading-relaxed mb-8 italic flex-1">"We integrated their API into our WooCommerce store in a single afternoon. Our customers now order custom merchandise directly from our site and everything is handled automatically. It's a game-changer for our business."</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-lg shrink-0">AO</div>
                <div>
                  <h4 className="font-bold text-white">Adaeze O.</h4>
                  <p className="text-xs text-white/70">CEO — StyleHub Nigeria</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative group hover:shadow-md transition-all flex flex-col">
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-slate-700 text-lg leading-relaxed mb-8 italic flex-1">"Ordered 50 custom t-shirts for our company retreat. Every single one was perfect. The design tool is easy to use and the bulk pricing saved us a significant amount. Will definitely be coming back."</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg shrink-0">FB</div>
                <div>
                  <h4 className="font-bold text-slate-900">Femi B.</h4>
                  <p className="text-xs text-slate-500">HR Manager — Abuja, Nigeria</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 md:py-28 bg-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 relative z-10">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Our Reach</p>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900 mb-6">Printing in Nigeria. Delivering Across Africa.</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">
              With our growing network of logistics partners, we currently deliver to over 20 African countries with more being added every quarter.
            </p>
          </div>
          
          <div className="flex justify-center mb-16 relative z-10">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full bg-slate-50 border-8 border-slate-100 flex items-center justify-center shadow-inner">
              <Globe2 className="w-24 h-24 text-primary/20" />
              <div className="absolute w-4 h-4 rounded-full bg-primary top-1/4 left-1/4 animate-pulse"></div>
              <div className="absolute w-3 h-3 rounded-full bg-amber-400 top-1/2 right-1/4 animate-pulse delay-75"></div>
              <div className="absolute w-3 h-3 rounded-full bg-emerald-400 bottom-1/4 left-1/3 animate-pulse delay-150"></div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 relative z-10">
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100">
              <div className="text-3xl mb-2">🇳🇬</div>
              <div className="font-bold text-3xl text-slate-900 mb-1">36</div>
              <div className="text-sm text-slate-500">Nigerian States</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100">
              <div className="text-3xl mb-2">🌍</div>
              <div className="font-bold text-3xl text-slate-900 mb-1">20+</div>
              <div className="text-sm text-slate-500">African Countries</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100">
              <div className="text-3xl mb-2">📦</div>
              <div className="font-bold text-3xl text-slate-900 mb-1">10,000+</div>
              <div className="text-sm text-slate-500">Orders Fulfilled</div>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-slate-100">
              <div className="text-3xl mb-2">⭐</div>
              <div className="font-bold text-3xl text-slate-900 mb-1">4.9/5</div>
              <div className="text-sm text-slate-500">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-20 md:py-28 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Resources & Insights</p>
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl text-slate-900">Learn, Grow, Print More.</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                img: "https://vibe.filesafe.space/1779608567073341451/assets/a9b351f8-34e1-4950-b77f-d91a54d5d2d6.png",
                tag: "Business Tips",
                title: "How to Start a Custom Merch Business in Nigeria With Zero Inventory",
                desc: "A step-by-step guide for entrepreneurs ready to build a product brand without the risk of holding stock.",
                readTime: "8 min read"
              },
              {
                img: "https://vibe.filesafe.space/1779608567073341451/assets/d3d201d2-bb18-4cc3-add2-0dfba22ac8dc.png",
                tag: "Product Guide",
                title: "10 Profitable Custom Products to Sell Online in Africa Right Now",
                desc: "From branded apparel to corporate gifts here are the products with the highest margins and demand.",
                readTime: "6 min read"
              },
              {
                img: "https://vibe.filesafe.space/1779608567073341451/assets/fb5665bb-ce4d-42a5-bf14-547c713ae56a.png",
                tag: "Tutorial",
                title: "How to Connect a Print-on-Demand API to Your WooCommerce Store",
                desc: "A plain-English technical guide for business owners ready to automate their merchandise fulfillment.",
                readTime: "10 min read"
              }
            ].map((post, i) => (
              <Link key={i} to="/BlogPost" className="group block bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img src={post.img} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-2 block">{post.tag}</span>
                  <h3 className="font-bold text-lg text-slate-900 mb-3 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                  <p className="text-slate-500 text-sm mb-6 line-clamp-3">{post.desc}</p>
                  <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
                    <span className="flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> {post.readTime}</span>
                    <span className="text-primary group-hover:underline">Read Article →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/blog">
              <Button variant="link" className="text-primary font-semibold">
                Visit Our Blog →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10 opacity-5 bg-repeat bg-center mix-blend-overlay"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-bold text-3xl sm:text-4xl lg:text-5xl mb-6">Your Brand Deserves to Be Seen. Let's Print It.</h2>
          <p className="text-primary-foreground/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Whether you're an individual creator, a growing business, or a platform looking for a print infrastructure partner we have everything you need to bring your vision to life.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <Link to="/design-studio">
              <Button size="lg" className="bg-white text-primary hover:bg-slate-100 font-semibold px-8">
                🎨 Start Designing Now
              </Button>
            </Link>
            <Link to="/contact">
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white/30 text-white hover:bg-white hover:text-primary font-semibold px-8">
                📞 Talk to Our Team
              </Button>
            </Link>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-primary-foreground/80 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>No minimum order</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Quality guaranteed on every print</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
