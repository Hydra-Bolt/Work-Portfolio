import React from "react";
import PROJECTS from "../data/projects";
import WorkItem from "./ui/WorkItem";

const Works = () => {
  return (
    <div className="mt-20">
      <div className="text-5xl">My Works</div>

      <div className="flex flex-col items-center md:items-start mt-10">
        {PROJECTS.map((work) => (
          <WorkItem
            key={work.title}
            title={work.title}
            description={work.description}
            image={work.image}
            project_link={work.project_link}
          />
        ))}
      </div>
    </div>
  );
};

export default Works;
