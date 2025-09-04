'use client';

import React from "react";
import { Typography } from "./ui/Typography";
import { Section } from "./ui/Section";
import WORK_EXPERIENCE from "@/data/experience";
import { Calendar, MapPin, TrendingUp, Code } from "lucide-react";

const WorkExperience = () => {
  return (
    <Section id="experience" spacing="md" padding="sm">
      <div className="text-center mb-16">
        <Typography variant="h2" className="mb-4" gradient>
          Professional Experience
        </Typography>
        <Typography variant="body" textColor="secondary" className="max-w-2xl mx-auto">
          My journey in AI engineering and software development, working with cutting-edge technologies 
          to solve complex problems and deliver innovative solutions.
        </Typography>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/60 to-primary/20"></div>

        <div className="space-y-12">
          {WORK_EXPERIENCE.map((experience, index) => (
            <div key={experience.id} className={`relative flex items-center ${
              index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
            } flex-col md:space-x-8`}>
              
              {/* Timeline dot */}
              <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg z-10">
                <div className="absolute inset-1 bg-primary rounded-full animate-pulse"></div>
              </div>

              {/* Content card */}
              <div className={`ml-12 md:ml-0 w-full md:w-5/12 ${
                index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
              }`}>
                <div className="bg-card border border-border rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-primary/50 group">
                  
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                    <div className="mb-2 sm:mb-0">
                      <Typography variant="h5" className="font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                        {experience.position}
                      </Typography>
                      <Typography variant="h6" className="text-primary font-semibold">
                        {experience.company}
                      </Typography>
                    </div>
                    
                    <div className="flex flex-col sm:items-end text-sm text-muted-foreground">
                      <div className="flex items-center mb-1">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{experience.duration}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span>{experience.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <ul className="space-y-2">
                      {experience.description.map((item, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                          <Typography variant="small" textColor="secondary" className="leading-relaxed">
                            {item}
                          </Typography>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Achievements */}
                  {experience.achievements && experience.achievements.length > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center mb-2">
                        <TrendingUp className="w-4 h-4 mr-2 text-primary" />
                        <Typography variant="small" className="font-semibold text-primary">
                          Key Achievements
                        </Typography>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {experience.achievements.map((achievement, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-primary/10 text-primary rounded-md text-xs font-medium border border-primary/20"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Technologies */}
                  {experience.technologies && experience.technologies.length > 0 && (
                    <div>
                      <div className="flex items-center mb-2">
                        <Code className="w-4 h-4 mr-2 text-muted-foreground" />
                        <Typography variant="small" className="font-semibold text-muted-foreground">
                          Technologies Used
                        </Typography>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {experience.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-muted/50 text-muted-foreground rounded-md text-xs border border-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Empty space for the other side on desktop */}
              <div className="hidden md:block w-5/12"></div>
            </div>
          ))}
        </div>

        {/* Timeline end */}
        <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 bottom-0 w-4 h-4 bg-primary/20 rounded-full"></div>
      </div>
    </Section>
  );
};

export default WorkExperience;
