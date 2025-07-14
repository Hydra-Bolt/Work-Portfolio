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
    isFeatured?: boolean;
}

/**
 * ProjectCard component displays individual project information
 * with consistent theming and responsive design
 */
const ProjectCard: React.FC<ProjectCardProps> = ({ project, isFeatured = false }) => {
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
        return <div className="group">{children}</div>;
    };

    return (
        <CardWrapper>
            <Card 
                variant="elevated" 
                hover="lift"
                className={`relative border shadow-lg hover:shadow-xl cursor-pointer group-hover:border-primary/50 transition-all duration-300 overflow-hidden ${
                    isFeatured 
                        ? 'border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10' 
                        : 'border-border'
                }`}
            >
                {/* Featured Badge */}
                {isFeatured && (
                    <div className="absolute top-4 right-4 z-10">
                        <div className="bg-primary text-primary-foreground px-3 py-1 rounded-full text-xs font-bold flex items-center space-x-1 shadow-lg">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                            <span>Featured</span>
                        </div>
                    </div>
                )}

                <div className="relative w-full h-64 mb-4 overflow-hidden rounded-md bg-gradient-to-br from-muted/30 to-muted/10">
                    <Image 
                        src={project.image} 
                        alt={project.name} 
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Overlay for better interaction feedback */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-multiply" />
                </div>
                
                <div className="relative p-1">
                    <div className="flex items-center justify-between mb-2">
                        <Typography variant="small" color="secondary" className="font-medium uppercase tracking-wide">
                            {categories}
                        </Typography>
                        {project.link && (
                            <svg className="w-4 h-4 text-primary opacity-60 group-hover:opacity-100 transition-opacity duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                        )}
                    </div>
                    
                    <Typography variant="h5" className="mb-3 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                        {project.name}
                    </Typography>
                    
                    <Typography variant="caption" color="secondary" className="line-clamp-3 mb-4 leading-relaxed">
                        {project.description}
                    </Typography>

                    {/* Project Link Indicator */}
                    {project.link && (
                        <div className="flex items-center justify-between">
                            <div className="flex items-center text-primary text-sm font-medium group-hover:text-primary/80 transition-colors duration-300">
                                <span>View Project</span>
                                <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </div>
                            
                            {/* Subtle category count indicator */}
                            <div className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">
                                {project.categories.length} tag{project.categories.length !== 1 ? 's' : ''}
                            </div>
                        </div>
                    )}
                </div>
            </Card>
        </CardWrapper>
    );
};

export default ProjectCard;