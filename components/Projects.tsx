"use client";

import PROJECTS from "@/data/projects";
import React, { useState, useMemo, useRef, useEffect } from "react";
import ProjectCard from "./ui/ProjectItem";
import { Typography } from "./ui/Typography";
import { Section } from "./ui/Section";
import { Card } from "./ui/Card";

const Projects = () => {
    const [selectedCategory, setSelectedCategory] = useState<string>("All");
    const [showFeatured, setShowFeatured] = useState<boolean>(true);
    const [isVisible, setIsVisible] = useState<boolean>(false);
    const sectionRef = useRef<HTMLDivElement>(null);

    // Intersection observer for animation triggers
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.1 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    // Get all unique categories
    const categories = useMemo(() => {
        const allCategories = PROJECTS.flatMap(project => project.categories);
        const uniqueCategories = Array.from(new Set(allCategories));
        return ["All", ...uniqueCategories.sort()];
    }, []);

    // Featured projects (award winners, most impactful, or recent)
    const featuredProjectIds = useMemo(() => [3, 1, 4, 5, 14], []);  // Brain wheelchair (award), Funnel2Tunnel, Swedish Voice, Review Bot, Vehicle ReID

    // Filter projects based on selected category and featured flag
    const filteredProjects = useMemo(() => {
        let filtered = PROJECTS;
        
        if (selectedCategory !== "All") {
            filtered = filtered.filter(project => 
                project.categories.includes(selectedCategory)
            );
        }
        
        if (showFeatured) {
            filtered = filtered.filter(project => 
                featuredProjectIds.includes(project.id)
            );
        }
        
        return filtered;
    }, [selectedCategory, showFeatured, featuredProjectIds]);

    const projectStats = {
        total: PROJECTS.length,
        aiProjects: PROJECTS.filter(p => p.categories.some(cat => 
            ["AI & Machine Learning", "LLM & RAG Systems", "Computer Vision"].includes(cat)
        )).length,
        awardWinning: PROJECTS.filter(p => p.categories.includes("Award Winners")).length
    };

    return (
        <Section spacing="md" id="projects" className="relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000 pointer-events-none" />
            
            <div 
                ref={sectionRef}
                className={`max-w-7xl mx-auto relative z-10 transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
                }`}
            >
                {/* Header Section */}
                <div className="text-center mb-20">
                    <div className="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full mb-6">
                        <svg className="w-5 h-5 text-primary mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 8.172V5L8 4z" />
                        </svg>
                        <Typography variant="small" color="accent" className="font-semibold">
                            Portfolio Showcase
                        </Typography>
                    </div>
                    
                    <Typography variant="h2" className="mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
                        Featured Projects & Innovations
                    </Typography>
                    
                    <Typography variant="body" color="secondary" className="max-w-4xl mx-auto mb-12 leading-relaxed">
                        Exploring the intersection of AI, software development, and innovative solutions. 
                        From award-winning brain-controlled wheelchairs to enterprise AI systems that 
                        <span className="text-primary font-semibold"> reduce costs by 50% and improve accuracy by 70%</span>.
                    </Typography>
                    
                    {/* Enhanced Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto mb-16">
                        <Card variant="elevated" hover="glow" className="p-8 text-center bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                                </svg>
                            </div>
                            <Typography variant="h3" className="text-primary mb-2 text-4xl font-bold">
                                {projectStats.total}+
                            </Typography>
                            <Typography variant="body" color="secondary" className="font-medium">
                                Total Projects
                            </Typography>
                        </Card>
                        
                        <Card variant="elevated" hover="glow" className="p-8 text-center bg-gradient-to-br from-accent/5 to-accent/10 border-accent/20">
                            <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                            </div>
                            <Typography variant="h3" className="text-accent mb-2 text-4xl font-bold">
                                {projectStats.aiProjects}
                            </Typography>
                            <Typography variant="body" color="secondary" className="font-medium">
                                AI & ML Projects
                            </Typography>
                        </Card>
                        
                        <Card variant="elevated" hover="glow" className="p-8 text-center bg-gradient-to-br from-yellow-500/5 to-yellow-600/10 border-yellow-500/20">
                            <div className="w-16 h-16 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-yellow-600" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                                </svg>
                            </div>
                            <Typography variant="h3" className="text-yellow-600 mb-2 text-4xl font-bold">
                                {projectStats.awardWinning}
                            </Typography>
                            <Typography variant="body" color="secondary" className="font-medium">
                                Award Winner
                            </Typography>
                        </Card>
                    </div>
                </div>

                {/* Filter Controls */}
                <div className="mb-12">
                    <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                        {/* Featured Toggle */}
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={() => setShowFeatured(!showFeatured)}
                                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                                    showFeatured 
                                        ? 'bg-primary text-primary-foreground shadow-lg' 
                                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                }`}
                            >
                                {showFeatured ? '⭐ Featured Projects' : 'Show All Projects'}
                            </button>
                            
                            <Typography variant="small" color="secondary">
                                {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
                            </Typography>
                        </div>

                        {/* Category Filter */}
                        <div className="flex flex-wrap gap-2 justify-center">
                            {categories.map((category) => (
                                <button
                                    key={category}
                                    onClick={() => setSelectedCategory(category)}
                                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                                        selectedCategory === category
                                            ? 'bg-primary text-primary-foreground shadow-md'
                                            : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
                                    }`}
                                >
                                    {category}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <div 
                            key={project.id}
                            className={`transform transition-all duration-500 ${
                                isVisible 
                                    ? 'opacity-100 translate-y-0' 
                                    : 'opacity-0 translate-y-8'
                            } hover:scale-[1.02]`}
                            style={{ 
                                transitionDelay: isVisible ? `${index * 100}ms` : '0ms' 
                            }}
                        >
                            <ProjectCard 
                                project={project} 
                                isFeatured={featuredProjectIds.includes(project.id)}
                            />
                        </div>
                    ))}
                </div>

                {/* Empty State */}
                {filteredProjects.length === 0 && (
                    <div className="text-center py-16">
                        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted/30 flex items-center justify-center">
                            <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                            </svg>
                        </div>
                        <Typography variant="h5" className="mb-2">
                            No projects found
                        </Typography>
                        <Typography variant="body" color="secondary">
                            Try adjusting your filters to see more projects
                        </Typography>
                    </div>
                )}

                {/* Call to Action */}
                <div className="text-center mt-16">
                    <Card variant="elevated" className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
                        <Typography variant="h4" className="mb-4">
                            Interested in Collaboration?
                        </Typography>
                        <Typography variant="body" color="secondary" className="mb-6 max-w-2xl mx-auto">                        I&apos;m always excited to work on innovative AI projects and cutting-edge solutions. 
                        Let&apos;s build something amazing together.
                        </Typography>
                        <a 
                            href="#contact"
                            className="inline-flex items-center px-8 py-4 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors duration-300 shadow-lg hover:shadow-xl"
                        >
                            Get In Touch
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </a>
                    </Card>
                </div>
            </div>
        </Section>
    );
};

export default Projects;