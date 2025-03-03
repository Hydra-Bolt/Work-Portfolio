import React from "react";
import WorkItem from "./ui/WorkItem";
import WORKS from "../data/works";

const Works = () => {
  return (
    <div id="works" className="mt-20">
      <div  className="text-5xl">My Professional Works</div>

      <div className="flex flex-col items-center md:items-start mt-10">
        {WORKS.map((work) => (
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
