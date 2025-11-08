import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Healthcare_equipment_room_scene_77659681.png";

export default function HeroSection() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/85 to-primary/70" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <div className="inline-block px-4 py-2 bg-accent/20 backdrop-blur-sm rounded-full mb-6">
          <p className="text-white font-semibold text-sm sm:text-base" data-testid="text-hero-badge">
            India's Leading Medical Equipment Provider
          </p>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
          Built to Solve, Committed to Care
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/95 mb-8 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          Empowering healthcare through trust, quality, and compassion. Manufacturing & supplying hospital equipment for nearly 20 years.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            size="lg"
            onClick={scrollToContact}
            className="bg-white text-primary hover:bg-white/90 text-base sm:text-lg px-8 py-6 font-semibold shadow-lg"
            data-testid="button-hero-cta"
          >
            Get a Quote Today
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => {
              const element = document.getElementById("products");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="bg-transparent border-2 border-white text-white hover:bg-white/10 backdrop-blur-sm text-base sm:text-lg px-8 py-6 font-semibold"
            data-testid="button-hero-products"
          >
            View Products
          </Button>
        </div>
      </div>
    </section>
  );
}
