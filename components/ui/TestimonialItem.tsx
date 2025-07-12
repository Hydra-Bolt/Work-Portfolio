import React from "react";
import { Card } from "./Card";
import { Typography } from "./Typography";

type TestimonialProps = {
    review: string;
    name: string;
    designation: string;
}

/**
 * TestimonialCard component displays client testimonials
 * with consistent theming and professional styling
 */
const TestimonialCard = ({ review, name, designation }: TestimonialProps) => {
    return (
        <Card 
            variant="elevated" 
            className="relative h-full min-h-[280px] bg-card border border-border shadow-lg hover:shadow-xl transition-all duration-300 p-6"
        >
            {/* Quote Icon */}
            <svg
                className="absolute top-4 right-4 w-8 h-8 text-primary opacity-60"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
            >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            
            {/* Review Text */}
            <div className="flex flex-col h-full">
                <Typography variant="caption" className="mt-8 mb-6 italic text-foreground leading-relaxed flex-grow">
                    &quot;{review}&quot;
                </Typography>
                
                {/* Client Information */}
                <div className="mt-auto pt-4 border-t border-border/20">
                    <Typography variant="small" className="font-semibold text-primary mb-3 block">
                        {name}
                    </Typography>
                    <Typography variant="small" color="secondary" className="text-muted-foreground block">
                        {designation}
                    </Typography>
                </div>
            </div>
        </Card>
    );
};

export default TestimonialCard;