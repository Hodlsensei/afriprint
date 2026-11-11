import { Clock, ArrowRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { SEOHead } from "@/components/SEOHead";

const Blog = () => {
  const categories = [
    "All", "Business Tips", "Design Inspiration", "Printing Guides", 
    "Case Studies", "Tutorials"
  ];

  const posts = [
    {
      id: 1,
      title: "How to Start a Custom Merch Business in Nigeria With Zero Inventory",
      category: "Business Tips",
      desc: "A step-by-step guide for entrepreneurs ready to build a product brand without the risk of holding stock.",
      date: "May 15, 2025",
      readTime: "8 min",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/2cdd6271-19c0-48ba-ad21-143e37c1c46a.jpg",
      featured: true
    },
    {
      id: 2,
      title: "10 Profitable Custom Products to Sell Online in Africa Right Now",
      category: "Business Tips",
      desc: "From branded apparel to corporate gifts — here are the products with the highest margins and demand.",
      date: "May 10, 2025",
      readTime: "6 min",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/4a61dbf3-9008-4892-8ecc-4b3acf757a1c.jpg"
    },
    {
      id: 3,
      title: "How to Connect a Print-on-Demand API to Your WooCommerce Store",
      category: "Tutorials",
      desc: "A plain-English technical guide for business owners ready to automate their merchandise fulfillment.",
      date: "May 5, 2025",
      readTime: "10 min",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/fed8eb13-3c6c-4e43-97a8-c415aac69b47.jpg"
    },
    {
      id: 4,
      title: "The Ultimate Guide to T-Shirt Design for African Markets",
      category: "Design Inspiration",
      desc: "What sells, what doesn't, and how to create designs that resonate with Nigerian and African audiences.",
      date: "Apr 28, 2025",
      readTime: "7 min",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/3f55f555-a1dc-4423-b177-fcf8518c4de5.jpg"
    },
    {
      id: 5,
      title: "DTG vs Screen Printing: Which Is Right for Your Order?",
      category: "Printing Guides",
      desc: "Understanding the differences between printing methods helps you make the best choice for quality and budget.",
      date: "Apr 20, 2025",
      readTime: "5 min",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/c9ddf3e6-b6f5-48b3-89bc-c83281910d57.jpg"
    },
    {
      id: 6,
      title: "How StyleHub Nigeria Grew to 500 Orders/Month Using Our API",
      category: "Case Studies",
      desc: "A case study on how one e-commerce brand automated their entire merch fulfillment and scaled rapidly.",
      date: "Apr 15, 2025",
      readTime: "9 min",
      image: "https://vibe.filesafe.space/1779608567073341451/assets/c9ddf3e6-b6f5-48b3-89bc-c83281910d57.jpg"
    }
  ];

  const featuredPost = posts.find(p => p.featured);
  const regularPosts = posts.filter(p => !p.featured);

  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Blog & Resources"
        description="Learn, grow, and print more. Explore business tips, design inspiration, printing guides, and case studies for African creators."
        canonical="/blog"
      />
      <div className="bg-[#0f172a] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">
            Blog & Resources
          </h1>
          <p className="text-white/60 text-lg">Learn, grow, and print more</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {featuredPost && (
          <Link to="/BlogPost" className="block bg-card rounded-2xl border border-border overflow-hidden mb-10 hover:shadow-lg transition-shadow group">
            <div className="grid md:grid-cols-2">
              <div className="h-64 md:h-auto overflow-hidden">
                <img 
                  src={featuredPost.image} 
                  alt={featuredPost.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6 md:p-8 flex flex-col justify-center">
                <div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold bg-secondary text-secondary-foreground w-fit mb-3 text-xs">
                  {featuredPost.category}
                </div>
                <h2 className="font-bold text-2xl text-foreground mb-3 group-hover:text-primary transition-colors">
                  {featuredPost.title}
                </h2>
                <p className="text-muted-foreground text-sm mb-4">
                  {featuredPost.desc}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <span>Oluwaseun A.</span>
                  <span>{featuredPost.date}</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {featuredPost.readTime}
                  </span>
                </div>
                <span className="mt-4 text-primary text-sm font-semibold flex items-center gap-1">
                  Read Article <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        )}

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2 flex-1">
            {categories.map((category, index) => (
              <button 
                key={index} 
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  index === 0 
                    ? "bg-primary text-primary-foreground" 
                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input className="pl-9 w-full sm:w-56" placeholder="Search articles..." />
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link key={post.id} to="/BlogPost" className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow group block">
              <div className="h-44 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-5">
                <div className="inline-flex items-center rounded-md px-2.5 py-0.5 font-semibold bg-secondary text-secondary-foreground mb-2 text-[10px]">
                  {post.category}
                </div>
                <h3 className="font-bold text-base text-foreground mb-2 group-hover:text-primary transition-colors line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                  {post.desc}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readTime}
                    </span>
                  </div>
                  <span className="text-primary text-xs font-semibold flex items-center gap-1">
                    Read <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
