import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import icuBedImage from "@assets/generated_images/ICU_hospital_bed_product_1063d788.png";
import oxygenImage from "@assets/generated_images/Oxygen_concentrator_device_bd1e21cf.png";
import monitorImage from "@assets/generated_images/Patient_monitor_equipment_42a6328c.png";
import wheelchairImage from "@assets/generated_images/Medical_wheelchair_product_bb738762.png";

export default function ProductsSection() {
  const products = [
    {
      name: "fOWBeds",
      image: icuBedImage,
      description: "Manual & Electric ICU beds with antimicrobial coating and rigid design for critical care.",
    },
    {
      name: "Oxygen Concentrators",
      image: oxygenImage,
      description: "High-performance respiratory equipment for reliable oxygen therapy.",
    },
    {
      name: "Patient Monitors",
      image: monitorImage,
      description: "Advanced monitoring systems for vital signs tracking and patient safety.",
    },
    {
      name: "Mobility Aids",
      image: wheelchairImage,
      description: "Wheelchairs and mobility solutions designed for comfort and independence.",
    },
    {
      name: "Oxygen Concentrators",
      image: oxygenImage,
      description: "High-performance respiratory equipment for reliable oxygen therapy.",
    },
    {
      name: "Patient Monitors",
      image: monitorImage,
      description: "Advanced monitoring systems for vital signs tracking and patient safety.",
    },
    {
      name: "Mobility Aids",
      image: wheelchairImage,
      description: "Wheelchairs and mobility solutions designed for comfort and independence.",
    },
  ];

  const scrollToContact = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="products" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary mb-4" data-testid="text-products-title">
            Our Products
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our comprehensive range of medical equipment designed for excellence
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product, index) => (
            <Card key={index} className="overflow-hidden hover-elevate group" data-testid={`card-product-${index}`}>
              <div className="aspect-square bg-muted/30 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-3">{product.name}</h3>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{product.description}</p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={scrollToContact}
                  className="w-full"
                  data-testid={`button-quote-${index}`}
                >
                  Get Quote
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
