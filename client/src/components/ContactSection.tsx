import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone } from "lucide-react";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you soon.",
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-contact-title">
            Contact Us
          </h2>
          <p className="text-lg text-primary-foreground/90" data-testid="text-contact-subtitle">
            We'd love to partner with you in delivering trusted healthcare solutions.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto space-y-6 mb-8">
          <div>
            <Label htmlFor="name" className="text-primary-foreground mb-2 block">
              Your Name
            </Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="bg-white text-foreground"
              data-testid="input-name"
            />
          </div>

          <div>
            <Label htmlFor="email" className="text-primary-foreground mb-2 block">
              Your Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="john@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
              className="bg-white text-foreground"
              data-testid="input-email"
            />
          </div>

          <div>
            <Label htmlFor="message" className="text-primary-foreground mb-2 block">
              Your Message
            </Label>
            <Textarea
              id="message"
              placeholder="Tell us how we can help you..."
              rows={4}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              required
              className="bg-white text-foreground resize-none"
              data-testid="input-message"
            />
          </div>

          <Button
            type="submit"
            size="lg"
            className="w-full bg-white text-primary hover:bg-white/90 font-semibold"
            data-testid="button-submit"
          >
            Send Message
          </Button>
        </form>

        <div className="text-center space-y-2">
          <div className="flex items-center justify-center gap-2 text-primary-foreground/90">
            <Mail className="w-5 h-5" />
            <a href="mailto:info@solvixhealthcare.com" className="hover:underline" data-testid="link-email">
              info@solvixhealthcare.com
            </a>
          </div>
          <div className="flex items-center justify-center gap-2 text-primary-foreground/90">
            <Phone className="w-5 h-5" />
            <a href="tel:+919876543210" className="hover:underline" data-testid="link-phone">
              +91 98765 43210
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
