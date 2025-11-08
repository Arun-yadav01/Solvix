import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";

export default function AboutSection() {
  const visionPoints = [
    {
      title: "Elevating Quality",
      description: "Ensuring every piece of equipment meets the highest standards of safety and reliability.",
    },
    {
      title: "Delivering Peace of Mind",
      description: "Offering quick, empathetic support so you spend more time caring, less time worrying.",
    },
    {
      title: "Promoting Accessibility",
      description: "Providing flexible manufacturing, wholesale, retail, and rental options.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12" data-testid="text-about-title">
          About Us
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-12 mb-12">
          <div>
            <p className="text-base sm:text-lg leading-relaxed text-foreground mb-6" data-testid="text-about-intro-1">
              Every member of the Solvix team has seen firsthand the stress, confusion, and anxiety that often comes with sourcing essential medical equipment—whether for a hospital, a clinic, or a loved one at home. 
              The complexity of finding the right tool, the worry about its quality, and the burden of high costs can overwhelm even the strongest spirit.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-foreground" data-testid="text-about-intro-2">
              We founded Solvix Healthcare to eliminate that struggle. We are not just a supplier; we are your partner in health. We exist to be the trusted, stabilizing force that allows hospitals to focus on medicine and families to focus on recovery.
            </p>
          </div>
          
          <Card className="p-8 bg-primary text-primary-foreground">
            <h3 className="text-2xl font-bold mb-4">Mission</h3>
            <p className="leading-relaxed">
              We are committed to manufacturing and supplying hospital furniture, medical operation tables, ICU beds, and healthcare equipment using advanced technology, innovative processes, and quality management systems.
            </p>
          </Card>
        </div>

        <div className="mb-8">
          <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-6 text-center" data-testid="text-vision-title">
            Our Vision: Redefining Care
          </h3>
          <p className="text-base sm:text-lg leading-relaxed text-foreground mb-8 text-center max-w-3xl mx-auto" data-testid="text-vision-description">
            Our vision is simple yet profound: to change and impact as many lives as possible. We measure our success not by sales but by the people we empower with ease, mobility, and independence.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visionPoints.map((point, index) => (
              <Card key={index} className="p-6 hover-elevate" data-testid={`card-vision-${index}`}>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-lg mb-2 text-foreground">{point.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{point.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
