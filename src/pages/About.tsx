import { Heart, Globe, RefreshCw, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";

const About = () => {
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="About Us"
        description="We started AfrPrint because we believed Africa deserved world-class print-on-demand infrastructure — not overpriced international services with unreliable delivery. So we built one ourselves."
        canonical="/about"
      />
      <div className="bg-[#0f172a] py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-4xl md:text-6xl text-white mb-6">
            Built in Nigeria. <span className="text-primary">Built for Africa.</span>
          </h1>
          <p className="text-white/70 text-lg max-w-2xl mx-auto leading-relaxed">
            We started AfrPrint because we believed Africa deserved world-class print-on-demand infrastructure — not overpriced international services with unreliable delivery. So we built one ourselves.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 py-20">
          <div className="bg-card rounded-2xl border border-border p-8">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Our Mission
            </p>
            <h3 className="font-bold text-xl text-foreground mb-4">
              Make custom printing accessible, affordable, and reliable for every creator and business in Africa.
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We exist to remove every barrier between an idea and a printed product. No minimum orders, no design skills needed, no unreliable delivery.
            </p>
          </div>
          <div className="bg-card rounded-2xl border border-border p-8">
            <p className="text-amber-500 font-semibold text-sm uppercase tracking-widest mb-3">
              Our Vision
            </p>
            <h3 className="font-bold text-xl text-foreground mb-4">
              Become Africa's print infrastructure layer — the engine behind every custom product sold on the continent.
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              We envision a future where any business in Africa can offer custom printed products through our API, without owning a single printer.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          <div className="bg-primary/5 rounded-xl p-6 text-center">
            <div className="font-extrabold text-3xl text-foreground">10,000+</div>
            <p className="text-muted-foreground text-sm mt-1">Products Printed</p>
          </div>
          <div className="bg-primary/5 rounded-xl p-6 text-center">
            <div className="font-extrabold text-3xl text-foreground">5,000+</div>
            <p className="text-muted-foreground text-sm mt-1">Satisfied Customers</p>
          </div>
          <div className="bg-primary/5 rounded-xl p-6 text-center">
            <div className="font-extrabold text-3xl text-foreground">20+</div>
            <p className="text-muted-foreground text-sm mt-1">African Countries</p>
          </div>
          <div className="bg-primary/5 rounded-xl p-6 text-center">
            <div className="font-extrabold text-3xl text-foreground">3+</div>
            <p className="text-muted-foreground text-sm mt-1">Years of Experience</p>
          </div>
        </div>

        <div className="mb-20">
          <div className="text-center mb-12">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">
              Our Values
            </p>
            <h2 className="font-bold text-3xl text-foreground">
              What Drives Everything We Do
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            <div className="bg-card rounded-xl border border-border p-6 flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">
                  Quality Without Compromise
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Every product is inspected before dispatch. We reprint at no cost if it doesn't meet our standard.
                </p>
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Globe className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">Africa First</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Built in Nigeria, for Africa. We prioritize local production, local partners, and local solutions.
                </p>
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <RefreshCw className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">
                  Reliable Every Time
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Consistent quality, consistent delivery times, consistent communication. You can count on us.
                </p>
              </div>
            </div>
            <div className="bg-card rounded-xl border border-border p-6 flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-foreground mb-1">
                  Customer Obsession
                </h4>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Everything we build starts with one question: does this make things better for our customers?
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center pb-20">
          <h3 className="font-bold text-2xl text-foreground mb-6">
            Join thousands of creators and businesses across Africa.
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            <Link to="/design-studio">
              <Button className="px-8 font-semibold">Start Designing</Button>
            </Link>
            <Link to="/business">
              <Button variant="outline" className="px-8 font-semibold">
                Partner With Us
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
