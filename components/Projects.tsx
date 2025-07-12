import PROJECTS from "@/data/projects";
import React from "react";
import ProjectCard from "./ui/ProjectItem";
import { Typography } from "./ui/Typography";
import { Section } from "./ui/Section";

const Projects = () => {
    return (
        <Section spacing="md">
            <Typography variant="h2" className="mb-10">
                My Projects
            </Typography>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {PROJECTS.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </Section>
    );
};

export default Projects;