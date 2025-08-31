"use client";

import React from 'react';
import Link from 'next/link';
import { Section } from '@/components/ui/Section';
import { Typography } from '@/components/ui/Typography';
import { 
  Bot, 
  Building2, 
  Brain, 
  Eye, 
  Smartphone, 
  Heart, 
  Zap, 
  Trophy,
  LucideIcon
} from 'lucide-react';
import PROJECTS from '@/data/projects';

// Extract unique categories from projects and counts
const getUniqueCategories = () => {
  const categories = new Set<string>();
  PROJECTS.forEach(project => {
    project.categories.forEach(category => categories.add(category));
  });
  return Array.from(categories);
};

// Build a map of category -> project count
const getProjectsCountMap = () => {
  const map: Record<string, number> = {};
  PROJECTS.forEach(project => {
    project.categories.forEach(category => {
      map[category] = (map[category] || 0) + 1;
    });
  });
  return map;
};

const SPECIALTIES = getUniqueCategories();
const PROJECTS_COUNT = getProjectsCountMap();

// Map categories to icons and descriptions
const SPECIALTY_INFO: Record<string, { icon: LucideIcon; description: string }> = {
  "LLM & RAG Systems": {
    icon: Bot,
    description: "Advanced AI systems and knowledge bases"
  },
  "Enterprise Solutions": {
    icon: Building2,
    description: "Scalable business applications"
  },
  "AI & Machine Learning": {
    icon: Brain,
    description: "Intelligent algorithms and models"
  },
  "Computer Vision": {
    icon: Eye,
    description: "Image processing and visual AI"
  },
  "Web & Mobile Development": {
    icon: Smartphone,
    description: "Full-stack applications"
  },
  "Healthcare & Medical": {
    icon: Heart,
    description: "Medical technology solutions"
  },
  "IoT & Embedded": {
    icon: Zap,
    description: "Connected devices and hardware"
  },
  "Award Winners": {
    icon: Trophy,
    description: "Recognized achievements"
  }
};

const Specialties: React.FC = () => {
  return (
    <Section spacing="md" className="bg-background">
      <div className="text-center mb-16">
        <Typography variant="h2" className="mb-4" gradient>
          My Specialties
        </Typography>
        <Typography variant="body" textColor="secondary" className="max-w-2xl mx-auto">
          Explore my expertise across different domains. Click on any specialty to see related projects.
        </Typography>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-10 max-w-7xl mx-auto justify-items-stretch">
        {SPECIALTIES.map((specialty) => {
          const info = SPECIALTY_INFO[specialty];
          const encodedCategory = encodeURIComponent(specialty);
          const IconComponent = info?.icon || Building2; // Fallback icon
          
          return (
            <Link
              key={specialty}
              href={`/projects?category=${encodedCategory}`}
              className="group transition-transform duration-300 hover:scale-105"
            >
              <div className="relative bg-card hover:bg-card/80 border border-border rounded-xl p-6 h-44 md:h-52 lg:h-56 w-full flex flex-col items-center justify-center text-center transition-all duration-300 hover:shadow-lg hover:border-primary/50">
                {/* icon + optional count badge */}
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                    {PROJECTS_COUNT[specialty] || 0} projects
                  </span>
                </div>

                <div className="mb-3 group-hover:scale-110 transition-transform duration-300 text-primary">
                  <IconComponent size={34} className="mx-auto" />
                </div>

                <Typography variant="h6" className="mb-2 font-semibold group-hover:text-primary transition-colors duration-300">
                  {specialty}
                </Typography>

                <Typography variant="small" textColor="secondary" className="text-center leading-tight">
                  {info?.description || "Professional expertise"}
                </Typography>

              </div>
            </Link>
          );
        })}
      </div>
    </Section>
  );
};

export default Specialties;
