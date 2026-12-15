import "./TestimonialsDashboard.css";
import type { Testimonial, TestimonialsProps } from '../../types/testimonial';

const testimonials: Testimonial[] = [
  {
    quote:
      "Nucleus lets our team spin up a working environment in seconds — no installs, no container drift.",
    name: "Priya Nair",
    role: "Staff Engineer at Northwind Labs",
  },
  {
    quote:
      "We ship prototypes to clients straight from the browser. It has cut our feedback loop in half.",
    name: "Marcus Chen",
    role: "Founder of Loopframe",
  },
  {
    quote:
      "The live preview and console output feel like a local dev server, but it runs on a tab.",
    name: "Sofia Alvarez",
    role: "Frontend Architect at Vela",
  },
  {
    quote:
      "Teaching with Nucleus is a joy — students share editable links instead of wrestling with tooling.",
    name: "Daniel Okafor",
    role: "CS Lecturer, University of Lagos",
  },
  {
    quote:
      "Real-time collaboration on code without asking anyone to install anything. That's the whole pitch.",
    name: "Hannah Schmidt",
    role: "Engineering Manager at Brightloop",
  },
  {
    quote:
      "I moved my entire interview workflow to Nucleus. Candidates love the zero-setup part.",
    name: "Liam O'Connor",
    role: "Tech Lead at Kestrel",
  },
];

export function Testimonials2({ items = testimonials }: TestimonialsProps) {
  const doubled = [...items, ...items];

  return (
    <section className="testimonials">
      <div className="testimonials-track">
        {doubled.map((testimonial, index) => (
          <article
            className="testimonial-card"
            key={`${testimonial.name}-${index}`}
          >
            <p className="testimonial-quote">{testimonial.quote}</p>

            <div className="testimonial-author">
              <div>
                <div className="testimonial-name">{testimonial.name}</div>
                <div className="testimonial-role">{testimonial.role}</div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}