import { Search, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const Designs = () => {
  const createSvgLayer = (text: string) => `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect x="50" y="120" width="300" height="160" rx="20" fill="none" stroke="%23F97316" stroke-width="8"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="40" font-weight="900" fill="%231B3FE4">${text}</text></svg>`;

  const designs = [
    { title: "Lagos Nights", category: "Afrobeats & Music", price: "₦1,800", img: "https://vibe.filesafe.space/1779608567073341451/assets/7d26c98f-00c5-47c9-aa4f-6cc05bf5138b.png", layer: createSvgLayer("LAGOS") },
    { title: "Naija Strong", category: "Funny & Pop Culture", price: "Free", img: "https://vibe.filesafe.space/1779608567073341451/assets/33c94c37-7ef8-483b-b112-20ca26fe6c12.png", layer: createSvgLayer("NAIJA") },
    { title: "CEO Mindset", category: "Business & Corporate", price: "₦2,400", img: "https://vibe.filesafe.space/1779608567073341451/assets/f4da6f08-46c5-4d18-827e-070bd765f393.png", layer: createSvgLayer("CEO") },
    { title: "Grace Over Grind", category: "Faith & Religion", price: "Free", img: "https://vibe.filesafe.space/1779608567073341451/assets/78df8939-6dae-4163-84d1-07f743115d34.png", layer: createSvgLayer("GRACE") },
    { title: "Afrobeats Vibes", category: "Afrobeats & Music", price: "₦1,200", img: "https://vibe.filesafe.space/1779608567073341451/assets/6b534045-e5ef-497d-985e-2d803b2e1f14.png", layer: createSvgLayer("VIBES") },
    { title: "African Roots", category: "African Art & Culture", price: "Free", img: "https://vibe.filesafe.space/1779608567073341451/assets/b3ee6588-73f7-4306-af6c-b1c34bd762f0.png", layer: createSvgLayer("ROOTS") },
    { title: "Birthday Bash", category: "Events & Celebrations", price: "₦960", img: "https://vibe.filesafe.space/1779608567073341451/assets/d717431e-74e6-4d63-a7b8-2fdb9dd916fe.png", layer: createSvgLayer("PARTY") },
    { title: "Fitness Motivation", category: "Sports & Fitness", price: "Free", img: "https://vibe.filesafe.space/1779608567073341451/assets/9409778b-4980-4da8-929d-eaf15a6a450d.png", layer: createSvgLayer("FIT") },
    { title: "Ankara Pattern", category: "African Art & Culture", price: "₦1,440", img: "https://vibe.filesafe.space/1779608567073341451/assets/20a26b7e-d516-4b69-a507-fc24c3bc6db7.png", layer: createSvgLayer("ANKARA") },
    { title: "Kids Adventure", category: "Kids & Family", price: "Free", img: "https://vibe.filesafe.space/1779608567073341451/assets/968dfac5-c280-417a-9e95-cf31fbd62cf4.png", layer: createSvgLayer("KIDS") },
    { title: "Tropical Vibes", category: "Nature & Outdoors", price: "₦1,080", img: "https://vibe.filesafe.space/1779608567073341451/assets/3210de09-f0b6-4212-bbfe-a556c1b43021.png", layer: createSvgLayer("TROPIC") },
    { title: "Team Spirit", category: "Sports & Fitness", price: "₦1,200", img: "https://vibe.filesafe.space/1779608567073341451/assets/a17fd996-0465-49a8-8186-e557406e25fd.png", layer: createSvgLayer("TEAM") }
  ];

  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Design Library"
        description="Browse hundreds of professionally designed templates. Pick a design, make it yours, print it."
        canonical="/designs"
      />
      <div className="bg-[#0f172a] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">Browse Our Design Library</h1>
          <p className="text-white/60 text-lg mb-8">Pick a design, make it yours, print it.</p>
          
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input className="pl-10 bg-background/10 border-background/20 text-background placeholder:text-background/40" placeholder="Search designs..." />
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-2 mb-6">
          <Button className="rounded-full px-4 py-2 text-sm">All</Button>
          <Button variant="secondary" className="rounded-full px-4 py-2 text-sm text-muted-foreground bg-muted hover:bg-muted/80">Free</Button>
          <Button variant="secondary" className="rounded-full px-4 py-2 text-sm text-muted-foreground bg-muted hover:bg-muted/80">Premium</Button>
          <Button variant="secondary" className="rounded-full px-4 py-2 text-sm text-muted-foreground bg-muted hover:bg-muted/80">Trending</Button>
          <Button variant="secondary" className="rounded-full px-4 py-2 text-sm text-muted-foreground bg-muted hover:bg-muted/80">New Arrivals</Button>
        </div>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {["Afrobeats & Music", "Business & Corporate", "Faith & Religion", "Sports & Fitness", "Events & Celebrations", "Funny & Pop Culture", "Abstract & Minimal", "African Art & Culture", "Kids & Family", "Nature & Outdoors"].map((cat) => (
            <button key={cat} className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all bg-card border border-border text-muted-foreground hover:border-accent/40">
              {cat}
            </button>
          ))}
        </div>

        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <Flame className="w-5 h-5 text-accent" />
            <h2 className="font-bold text-xl text-foreground">Trending This Week</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-4">
            {designs.slice(0, 4).map((design, idx) => (
              <div key={idx} className="min-w-[220px] bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-40 relative overflow-hidden">
                  <img src={design.img} alt={design.title} className="w-full h-full object-cover" />
                  <div className="inline-flex items-center rounded-md border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow hover:bg-primary/80 absolute top-2 right-2 bg-accent text-accent-foreground text-[10px]">
                    <Flame className="w-3 h-3 mr-0.5" /> Trending
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-bold text-sm text-foreground">{design.title}</h3>
                  <p className="text-xs text-muted-foreground">{design.category}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className={`inline-flex items-center rounded-md border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow text-[10px] ${design.price === 'Free' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'bg-primary text-primary-foreground hover:bg-primary/80'}`}>
                      {design.price}
                    </div>
<Link to={`/product/1?readyMade=true&designTitle=${encodeURIComponent(design.title)}&designPrice=${encodeURIComponent(design.price)}&designImg=${encodeURIComponent(design.img)}`}>
                      <Button size="sm" className="h-7 text-xs px-3">Use</Button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {designs.map((design, idx) => (
            <div key={idx} className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-all group">
              <div className="aspect-square overflow-hidden">
                <img src={design.img} alt={design.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-4">
                <p className="text-[10px] text-muted-foreground">{design.category}</p>
                <h3 className="font-bold text-sm text-foreground mb-2">{design.title}</h3>
                <div className="flex items-center justify-between">
                  <div className={`inline-flex items-center rounded-md border px-2.5 py-0.5 font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent shadow text-[10px] ${design.price === 'Free' ? 'bg-secondary text-secondary-foreground hover:bg-secondary/80' : 'bg-primary text-primary-foreground hover:bg-primary/80'}`}>
                    {design.price}
                  </div>
<Link to={`/product/1?readyMade=true&designTitle=${encodeURIComponent(design.title)}&designPrice=${encodeURIComponent(design.price)}&designImg=${encodeURIComponent(design.img)}`}>
                    <Button size="sm" className="h-7 text-xs px-3 opacity-0 group-hover:opacity-100 transition-opacity">Use This Design</Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-[#0f172a] rounded-2xl p-8 md:p-12 text-center text-white">
          <h2 className="font-bold text-2xl md:text-3xl mb-4">Are You a Graphic Designer?</h2>
          <p className="text-white/70 max-w-xl mx-auto mb-8">
            Sell your designs on our platform and earn royalties every time someone uses your work.
          </p>
          <Button size="lg" className="font-semibold px-8 bg-[#f97316] hover:bg-[#ea580c] text-white">
            Submit Your Design
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Designs;