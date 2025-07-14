import Image from "next/image";
import { Typography } from "./Typography";
import { cn } from "@/lib/utils";

interface WorkItemProps {
  title: string;
  description: string;
  image: string;
  project_link: string;
  reversed?: boolean;
}

const WorkItem: React.FC<WorkItemProps> = ({
  title,
  description,
  image,
  project_link,
  reversed = false,
}) => (
  <div className={cn(
    "flex flex-col items-center p-5 rounded-xl w-full",
    reversed ? "md:flex-row-reverse" : "md:flex-row"
  )}>
    <div className="relative md:w-1/2">
      <Image
        className="rounded-xl h-64 w-full object-cover"
        src={image}
        alt={title}
        width={1280}
        height={720}
        sizes="(max-width: 768px) 100vw, 640px"
      />
    </div>
    
    <div className={cn(
      "flex flex-col mt-5 md:mt-0 md:w-10/12",
      reversed ? "md:pr-16" : "md:pl-16"
    )}>
      <Typography variant="h2" className="mb-4">
        {title}
        <span className="text-primary">.</span>
      </Typography>
      
      <Typography variant="body" color="secondary" className="mb-6">
        {description}
      </Typography>
      
      <a
        className="text-primary hover:underline transition-all duration-300 ease-in underline-offset-8 hover:underline-offset-1 font-medium"
        href={project_link}
        target="_blank"
        rel="noopener noreferrer"
      >
        See Project →
      </a>
    </div>
  </div>
);

export default WorkItem;
