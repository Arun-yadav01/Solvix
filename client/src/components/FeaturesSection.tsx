import { Card } from "@/components/ui/card";
import { Shield, Heart, Wrench, Award } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Shield,
      title: "100% Antimicrobial Protection",
      description: "All equipment features antimicrobial coating to maintain sterility and control infection in healthcare environments.",
    },
    {
      icon: Award,
      title: "Premium Quality Standards",
      description: "Rigid, corrosion-resistant designs built to withstand intensive use while maintaining peak performance.",
    },
    {
      icon: Wrench,
      title: "Easy Maintenance & Support",
      description: "User-friendly controls and accessible design ensure simple operation and maintenance for staff.",
    },
    {
      icon: Heart,
      title: "Patient-Centered Design",
      description: "Thoughtfully engineered for patient comfort, safety, and improved clinical outcomes.",
    },
  ];

  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" data-testid="text-features-title">
            Innovative Designs that Support Critical Care
          </h2>
          <p className="text-lg text-primary-foreground/90 max-w-3xl mx-auto">
            Our equipment is engineered with advanced features to ensure the highest standards of patient care and operational efficiency
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center" data-testid={`feature-${index}`}>
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-lg mb-4">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-primary-foreground/80 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
