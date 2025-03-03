import React from "react";

type TestimonialProps = {
    review: string;
    name: string;
    designation: string;
}

const TestimonialCard = ({ review, name, designation }: TestimonialProps) => {
    return (
        <div className="bg-white-600 p-6 rounded-lg relative border border-gray-400 shadow-2xl min-w-30 min-h-40">
            <svg
            className="absolute top-4 right-4 w-8 h-8 text-white-600"
            fill="currentColor"
            viewBox="0 0 24 24"
            >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-white-600 mt-9 mb-6">&quot;{review}&quot;</p>
            <div className="flex items-center">
            <div className="text-gray-600">
                <p className="font-semibold">{name}</p>
                <p className="text-sm text-gray-600">{designation}</p>
            </div>
            </div>
        </div>
    );
};

export default TestimonialCard;