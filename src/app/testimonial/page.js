import React from "react";
import TestimonialSection from "@/components/testimonial/TestimonialSection";
import { getAllTestimonials } from "@/lib/testimonial/getAllTestimonials";
const page = async () => {
  const testimonials = await getAllTestimonials();
  return (
    <div>
      // Inside your Page component (Server Component) const testimonials =
      await getAllTestimonials(); // Your function in src/lib/testimonial/
      return (
      <main>
        <TestimonialSection testimonials={testimonials.allTestimonial.nodes} />
      </main>
      );
    </div>
  );
};

export default page;
