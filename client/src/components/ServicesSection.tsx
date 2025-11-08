import { Card } from "@/components/ui/card";
import { Activity, Package, Wrench, Heart } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      icon: Activity,
      title: "Essential Medical Equipment (Sale & Rental)",
      sections: [
        {
          subtitle: "Mobility & Patient Safety",
          description: "Beds, Support Surfaces, and Mobility Aids with flexible rental options.",
        },
        {
          subtitle: "Respiratory & Monitoring",
          description: "Oxygen Concentrators, CPAP/BiPAP Machines, Monitors, and more—available for sale or monthly rental.",
        },
      ],
    },
    {
      icon: Package,
      title: "Strategic Supply & Consumables",
      description: "High-volume essentials including PPE kits, gloves, disinfectants, wound care, and more—keeping hospitals stocked and compliant.",
    },
    {
      icon: Wrench,
      title: "Value-Added Services",
      list: [
        "Flexible Rental Options",
        "White-Glove Delivery & Setup",
        "Preventative Maintenance & Emergency Repair",
        "Wholesale & Bulk Supply",
        "Inventory Management Partnerships",
      ],
    },
    {
      icon: Heart,
      title: "Our Commitment",
      description: "We understand that trust in healthcare is everything. Choosing Solvix means choosing a company that truly cares about the outcome — your success, your patients, and your peace of mind.",
    },
  ];

  return (
    <section id="services" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12" data-testid="text-services-title">
          Our Services & Solutions
        </h2>

        <div className="grid sm:grid-cols-2 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card key={index} className="p-6 sm:p-8 hover-elevate" data-testid={`card-service-${index}`}>
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-semibold text-primary flex-1">
                    {service.title}
                  </h3>
                </div>

                {service.sections && (
                  <div className="space-y-4">
                    {service.sections.map((section, sIndex) => (
                      <div key={sIndex}>
                        <p className="font-semibold text-foreground mb-1">{section.subtitle}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{section.description}</p>
                      </div>
                    ))}
                  </div>
                )}

                {service.description && (
                  <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                )}

                {service.list && (
                  <ul className="space-y-2">
                    {service.list.map((item, lIndex) => (
                      <li key={lIndex} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-accent mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
