import Image from 'next/image';

interface ProjectItem {
    id: number;
    name: string;
    description: string;
    image: string;
    categories: string[];
}

const ProjectCard = ({ project }: { project: ProjectItem }) => {
    const categories = project.categories.map(cat => cat.trim().toUpperCase()).join(' | ');
    return (
        <div className="p-5 border rounded shadow transition-transform duration-300 hover:scale-105">
            <div className="relative w-full h-64 mb-2">
                <Image 
                    src={project.image} 
                    alt={project.name} 
                    layout="fill"
                    objectFit="cover"
                    className="rounded"
                />
            </div>
            <span className="text-sm text-gray-500">{categories}</span>
            <h2 className="text-2xl mb-2">
                {project.name}
            </h2>
            <p>{project.description}</p>
        </div>
    );
};

export default ProjectCard;