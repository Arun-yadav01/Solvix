import { Card } from "@/components/ui/card";
import { Quote } from "lucide-react";

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "When my mother came home after surgery, Solvix was a lifesaver. They installed everything, trained us, and made the rental process stress-free.",
      author: "Anita K.",
      role: "Caregiver",
    },
    {
      quote: "Solvix's wheelchair changed my life—it's light, durable, and gives me independence. They truly care about quality.",
      author: "Rajesh M.",
      role: "Wheelchair User",
    },
    {
      quote: "Their supply partnership saved us time, money, and effort. No more stockouts, only reliable service.",
      author: "Dr. Priya Varma",
      role: "Clinic Director",
    },
    {
      quote: "Their maintenance and post-sale support are top-notch. Zero downtime, maximum reliability.",
      author: "Dr. Rohan Iyer",
      role: "Physiotherapy Head",
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center text-primary mb-12" data-testid="text-testimonials-title">
          What Our Clients Say
        </h2>

        <div className="grid sm:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 sm:p-8 hover-elevate" data-testid={`card-testimonial-${index}`}>
              <Quote className="w-10 h-10 text-accent/30 mb-4" />
              <p className="text-base italic text-foreground leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-primary" data-testid={`text-testimonial-author-${index}`}>
                  — {testimonial.author}
                </p>
                <p className="text-sm text-muted-foreground" data-testid={`text-testimonial-role-${index}`}>
                  {testimonial.role}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
