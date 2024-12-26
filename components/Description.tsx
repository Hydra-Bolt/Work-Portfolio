import React from 'react';
import Image from 'next/image';

const Description = () => {
    return (
        <div className="flex flex-col items-center min-h-[80vh]">
            <div className="flex flex-col md:flex-row items-center mx-auto md:text-left max-w-screen-xl ml-auto mt-12">
                <div className="flex flex-col w-4/4 md:w-3/4 md:items-start">
                    <div className="text-6xl">
                        About Me<span className="text-[#50C444]">.</span>
                    </div>
                    <div className="text-2xl mt-4">
                        Hi, I&apos;m Muneeb Ahmed, a passionate and forward-thinking Software Engineer specializing in AI-driven solutions, intelligent automation tools, and scalable systems. I&apos;m currently pursuing a degree in Computer Information & Systems Engineering Networks at NED University of Engineering and Technology in Karachi, Pakistan.
                    </div>
                    <div className="text-2xl mt-4">
                        With expertise in the MERN stack, Next.js, and advanced AI frameworks, I excel in designing SaaS applications, deploying generative AI solutions, and fine-tuning models for real-world applications. My work focuses on leveraging machine learning, natural language processing, and data-driven insights to deliver innovative, efficient, and impactful solutions tailored to meet diverse user needs.
                    </div>
                </div>
                <div className="md:mt-0 md:w-1/2 flex justify-center">
                    <Image
                        className="h-full max-w-xs md:max-w-sm"
                        src="/muneeb-green.png"
                        alt="Muneeb"
                        width={300}
                        height={300}
                    />
                </div>
            </div>
        </div>
    );
};

export default Description;