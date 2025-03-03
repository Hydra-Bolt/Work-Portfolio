'use client';

import React from "react";
import TestimonialCard from "@/components/ui/TestimonialItem";
import TESTIMONIALS from "@/data/testimonials";
import Autoplay from "embla-carousel-autoplay"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

const Testimonials = () => {
  return (
    <div className="mt-20">
      <div className="text-5xl mb-10 text-center">Hear From My Satisfied Clients</div>
      <Carousel plugins={[
        Autoplay({
          delay: 2000,
        }),
      ]}>
        <CarouselContent>
        {TESTIMONIALS.map((testimonial, index) => (
            <CarouselItem key={index} className="basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
            <TestimonialCard
            key={index}
            review={testimonial.review}
            name={testimonial.name}
            designation={testimonial.designation}
            /></CarouselItem>
        ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default Testimonials;

