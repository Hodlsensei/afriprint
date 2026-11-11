import { MessageCircle, Mail, Phone, ChevronDown, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const trackingPayload = {
      type: "external_form_submission",
      timestamp: Date.now(),
      formId: "Contact Form",
      formData: {
        first_name: formData.name.split(" ")[0] || "",
        last_name: formData.name.split(" ").slice(1).join(" ") || "",
        email: formData.email,
        "contact.subject": formData.subject,
        "contact.contact_message": formData.message,
      },
      formLabels: {
        first_name: "First Name",
        last_name: "Last Name",
        email: "Email Address",
        "contact.subject": "Subject",
        "contact.contact_message": "Message",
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

    setFormData({ name: "", email: "", subject: "", message: "" });
    alert("Message sent successfully!");
  };
  return (
    <div className="bg-background min-h-screen">
      <SEOHead 
        title="Contact Us"
        description="We're here to help. Reach out through email."
        canonical="/contact"
      />
      <div className="bg-[#0f172a] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-extrabold text-3xl md:text-5xl text-white mb-4">
            Contact Us
          </h1>
          <p className="text-white/60 text-lg">
            We're here to help. Reach out through any channel.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-4 mb-12 max-w-2xl mx-auto">
          <div className="bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
            <div className="w-12 h-12 mx-auto rounded-xl bg-primary flex items-center justify-center mb-4">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-bold text-foreground">Email</h3>
            <p className="text-primary font-semibold text-sm mt-1">
              afrprint@gmail.com
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              For detailed inquiries
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-6 text-center hover:shadow-lg transition-shadow cursor-pointer">
            <div className="w-12 h-12 mx-auto rounded-xl bg-primary/20 flex items-center justify-center mb-4">
              <MessageCircle className="w-6 h-6 text-primary" />
            </div>
            <h3 className="font-bold text-foreground">Support</h3>
            <p className="text-primary font-semibold text-sm mt-1">
              afrprint@gmail.com
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Fastest response
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_340px] gap-8">
          <div className="bg-card rounded-2xl border border-border p-6 md:p-8">
            <h2 className="font-bold text-xl text-foreground mb-6">
              Send Us a Message
            </h2>
            <form className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <Input placeholder="Full Name" />
                <Input type="email" placeholder="Email Address" />
              </div>
              <button
                type="button"
                className="flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>Subject</span>
                <ChevronDown className="h-4 w-4 opacity-50" />
              </button>
              <Textarea
                placeholder="Your message..."
                rows={5}
                className="min-h-[60px]"
              />
              <Button className="w-full font-semibold">Send Message</Button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="w-4 h-4 text-primary" />
                <h3 className="font-bold text-sm text-foreground">
                  Support Hours
                </h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Mon–Fri: 8:00 AM – 6:00 PM WAT
              </p>
              <p className="text-sm text-muted-foreground">
                Saturday: 9:00 AM – 2:00 PM WAT
              </p>
              <p className="text-xs text-muted-foreground/60 mt-2">
                We typically respond within 2 hours during business hours.
              </p>
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="font-bold text-sm text-foreground mb-3">
                Looking for quick answers?
              </h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/faq" className="text-sm text-primary hover:underline">
                    What are the minimum order quantities?
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-sm text-primary hover:underline">
                    How long does delivery take within Lagos?
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-sm text-primary hover:underline">
                    What design file formats do you accept?
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-sm text-primary hover:underline">
                    How can I track my order?
                  </Link>
                </li>
                <li>
                  <Link to="/faq" className="text-sm text-primary hover:underline">
                    Do you offer refunds for quality issues?
                  </Link>
                </li>
              </ul>
            </div>

            <div className="bg-card rounded-xl border border-border p-6">
              <h3 className="font-bold text-sm text-foreground mb-3">
                Follow Us
              </h3>
              <div className="flex gap-2">
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
                  IG
                </div>
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
                  X
                </div>
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
                  FB
                </div>
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
                  LI
                </div>
                <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground hover:bg-primary hover:text-primary-foreground cursor-pointer transition-colors">
                  TT
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
