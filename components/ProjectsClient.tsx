"use client";

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Section } from '@/components/ui/Section';
import { Typography } from '@/components/ui/Typography';
import PROJECTS from '@/data/projects';

// Get unique categories
const getUniqueCategories = () => {
  const categories = new Set<string>();
  PROJECTS.forEach(project => {
    project.categories.forEach(category => categories.add(category));
  });
  return Array.from(categories).sort();
};

const ProjectsClient: React.FC = () => {
  const searchParams = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filteredProjects, setFilteredProjects] = useState(PROJECTS);
  
  const categories = ['all', ...getUniqueCategories()];

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setSelectedCategory(categoryParam);
    }
  }, [searchParams]);

  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredProjects(PROJECTS);
    } else {
      setFilteredProjects(
        PROJECTS.filter(project => 
          project.categories.includes(selectedCategory)
        )
      );
    }
  }, [selectedCategory]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    // Update URL without page reload
    const url = new URL(window.location.href);
    if (category === 'all') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', category);
    }
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <div>
      <div className="p-5 md:pl-20 md:pr-20">
        <Header />
        
        <Section spacing="md">
          <div className="text-center mb-12">
            <Typography variant="h2" className="mb-4" gradient>
              My Projects
            </Typography>
            <Typography variant="body" textColor="secondary" className="max-w-2xl mx-auto mb-8">
              Explore my portfolio of innovative solutions across various domains
            </Typography>
          </div>

          {/* Category Filter */}
          <div className="mb-12">
            <Typography variant="h5" className="mb-6 text-center">
              Filter by Category
            </Typography>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 rounded-full border transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground border-primary'
                      : 'bg-card hover:bg-card/80 border-border hover:border-primary/50'
                  }`}
                >
                  <Typography variant="small" className={selectedCategory === category ? 'text-primary-foreground' : ''}>
                    {category === 'all' ? 'All Projects' : category}
                  </Typography>
                </button>
              ))}
            </div>
          </div>

          {/* Projects List */}
          <div className="space-y-8">
            <div className="text-center">
              <Typography variant="h6" textColor="secondary">
                Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? 's' : ''}
                {selectedCategory !== 'all' && ` in "${selectedCategory}"`}
              </Typography>
            </div>
            
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-primary/50"
              >
                <div className="flex flex-col lg:flex-row gap-6 lg:items-center">
                  {/* Project Image */}
                  <div className="lg:w-1/3">
                    <img
                      src={project.image}
                      alt={project.name}
                      className="w-full h-48 lg:h-48 object-cover rounded-lg aspect-square"
                    />
                  </div>
                  
                  {/* Project Details */}
                  <div className="lg:w-2/3">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      <div className="flex-1">
                        <Typography variant="h5" className="mb-2 hover:text-primary transition-colors">
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {project.name}
                          </a>
                        </Typography>
                        
                        <Typography variant="body" textColor="secondary" className="mb-4 leading-relaxed">
                          {project.description}
                        </Typography>
                        
                        {/* Categories */}
                        <div className="flex flex-wrap gap-2">
                          {project.categories.map((category) => (
                            <span
                              key={category}
                              className="px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/20"
                            >
                              <Typography variant="small">
                                {category}
                              </Typography>
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      {/* Project Link */}
                      <div className="lg:ml-4">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-300"
                        >
                          <Typography variant="small" className="text-primary-foreground">
                            View Project
                          </Typography>
                          <svg
                            className="ml-2 w-4 h-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <Typography variant="h5" textColor="secondary">
                No projects found in this category
              </Typography>
            </div>
          )}
        </Section>
      </div>
      <Footer />
    </div>
  );
};

export default ProjectsClient;
