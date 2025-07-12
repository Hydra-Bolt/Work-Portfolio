import React from 'react';
import Image from 'next/image';
import { Typography } from './ui/Typography';
import { Section } from './ui/Section';
import { PERSONAL_INFO } from '@/lib/constants';

const Description = () => {
    return (
        <Section className="flex flex-col items-center min-h-[80vh]">
            <div className="flex flex-col md:flex-row items-center mx-auto md:text-left max-w-screen-xl ml-auto mt-12">
                <div className="flex flex-col w-4/4 md:w-3/4 md:items-start">
                    <Typography variant="h1" className="mb-4">
                        About Me<span className="text-primary">.</span>
                    </Typography>
                    
                    <Typography variant="body" className="mt-4">
                        Hi, I&apos;m {PERSONAL_INFO.name}, a passionate and forward-thinking Software Engineer specializing in AI-driven solutions, intelligent automation tools, and scalable systems. I&apos;m currently pursuing a degree in Computer Information & Systems Engineering Networks at {PERSONAL_INFO.university} in {PERSONAL_INFO.location}, Pakistan.
                    </Typography>
                    
                    <Typography variant="body" className="mt-4">
                        With expertise in the MERN stack, Next.js, and advanced AI frameworks, I excel in designing SaaS applications, deploying generative AI solutions, and fine-tuning models for real-world applications. My work focuses on leveraging machine learning, natural language processing, and data-driven insights to deliver innovative, efficient, and impactful solutions tailored to meet diverse user needs.
                    </Typography>
                </div>
                
                <div className="md:mt-0 md:w-1/2 flex justify-center">
                    <Image
                        className="h-full max-w-xs md:max-w-sm"
                        src="/muneeb-green.png"
                        alt={PERSONAL_INFO.name}
                        width={300}
                        height={300}
                        priority
                    />
                </div>
            </div>
        </Section>
    );
};

export default Description;