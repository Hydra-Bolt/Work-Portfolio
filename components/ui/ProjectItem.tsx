import Image from 'next/image';
import { Card } from './Card';
import { Typography } from './Typography';

interface ProjectItem {
    id: number;
    name: string;
    description: string;
    image: string;
    categories: string[];
    link?: string;
}

interface ProjectCardProps {
    project: ProjectItem;
}

/**
 * ProjectCard component displays individual project information
 * with consistent theming and responsive design
 */
const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
    const categories = project.categories
        .map(cat => cat.trim().toUpperCase())
        .join(' | ');

    const CardWrapper = ({ children }: { children: React.ReactNode }) => {
        if (project.link) {
            return (
                <a 
                    href={project.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block group"
                    aria-label={`View ${project.name} project`}
                >
                    {children}
                </a>
            );
        }
        return <>{children}</>;
    };

    return (
        <CardWrapper>
            <Card 
                variant="elevated" 
                hover="lift"
                className="border border-border shadow-lg hover:shadow-xl cursor-pointer group-hover:border-primary/50 transition-all duration-300"
            >
                <div className="relative w-full h-64 mb-4 overflow-hidden rounded-md">
                    <Image 
                        src={project.image} 
                        alt={project.name} 
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </div>
                
                <Typography variant="small" color="secondary" className="mb-2 font-medium">
                    {categories}
                </Typography>
                
                <Typography variant="h5" className="mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.name}
                </Typography>
                
                <Typography variant="caption" color="secondary" className="line-clamp-3">
                    {project.description}
                </Typography>
            </Card>
        </CardWrapper>
    );
};

export default ProjectCard;