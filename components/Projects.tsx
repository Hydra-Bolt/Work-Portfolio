import PROJECTS from "@/data/projects";
import React from "react";
import ProjectCard from "./ui/ProjectItem";



const Projects = () => {

    return (
        <div className="mt-20">
            <div className="text-5xl mb-10">My Projects</div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mx-10">
                {PROJECTS.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                ))}
            </div>
        </div>
    );
};

export default Projects;