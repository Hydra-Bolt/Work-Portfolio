import React from "react";
import WorkItem from "./ui/WorkItem";
import WORKS from "../data/works";
import { Typography } from "./ui/Typography";
import { Section } from "./ui/Section";

const Works = () => {
  return (
    <Section id="works" spacing="md" padding="sm">
      <Typography variant="h2" className="mb-10">
        My Professional Works
      </Typography>

      <div className="flex flex-col space-y-16 w-full max-w-7xl mx-auto">
        {WORKS.map((work, index) => (
          <WorkItem
            key={work.title}
            title={work.title}
            description={work.description}
            image={work.image}
            project_link={work.project_link}
            reversed={index % 2 !== 0}
          />
        ))}
      </div>
    </Section>
  );
};

export default Works;
