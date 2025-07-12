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
    <div className="mt-20 mb-20">
      <div className="text-3xl md:text-5xl mb-10 md:mb-16 text-center font-bold text-foreground">
        Hear From My Satisfied Clients
      </div>
      <Carousel 
        plugins={[
          Autoplay({
            delay: 4000,
          }),
        ]}
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2 md:-ml-4">
        {TESTIMONIALS.map((testimonial, index) => (
            <CarouselItem key={index} className="pl-2 md:pl-4 basis-full sm:basis-1/2 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <div className="p-1 h-full">
                <TestimonialCard
                  review={testimonial.review}
                  name={testimonial.name}
                  designation={testimonial.designation}
                />
              </div>
            </CarouselItem>
        ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default Testimonials;

