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
            <Image 
                src={project.image} 
                alt={project.name} 
                className="mb-2" 
                width={350} 
                height={275} 
                style={{ objectFit: 'cover' }} 
            />
            <span className="text-sm text-gray-500">{categories}</span>
            <h2 className="text-2xl mb-2">
                {project.name}
            </h2>
            <p>{project.description}</p>
        </div>
    );
};

export default ProjectCard;