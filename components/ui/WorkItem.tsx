import Image from "next/image";

interface WorkItemProps {
  title: string;
  description: string;
  image: string;
  project_link: string;
}

const WorkItem: React.FC<WorkItemProps> = ({
  title,
  description,
  image,
  project_link,
}) => (
  <div className="flex flex-col md:flex-row items-center p-5 rounded-xl md:ml-20 md:mr-20">
    <Image
      className="rounded-xl h-64 w-full md:w-96 object-cover"
      src={image}
      alt={title}
      width={1280}
      height={720}
    />
    <div className="flex flex-col pl-0 md:pl-20 mt-5 md:mt-0">
      <div className="text-3xl md:text-5xl">
        {title}
        <span className="text-[#ECE03A]">.</span>{" "}
      </div>
      <p className="text-xl md:text-2xl mt-2">{description}</p>
      <a
        className="mt-5 text-[#ECE03A] hover:underline transition-all duration-300 ease-in underline-offset-8 hover:underline-offset-1"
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
