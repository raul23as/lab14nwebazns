import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const cardTechnologies = project.cardTechnologies ?? project.technologies.slice(0, 3);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-48 overflow-hidden">
        {/* Imágenes con lazy loading */}
        <Image
          src={project.image}
          alt={project.imageAlt ?? project.title}
          fill
          loading="lazy"
          className={`${project.imageAlt ? 'object-contain' : 'object-cover'} group-hover:scale-105 transition-transform duration-300`}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        {project.cardBadges && (
          <div className="mb-3 flex flex-wrap gap-2">
            {project.cardBadges.map((badge) => (
              <span key={badge} className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-800">
                {badge}
              </span>
            ))}
          </div>
        )}
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-600 mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {cardTechnologies.map((tech) => (
            <span
              key={tech}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            >
              {tech}
            </span>
          ))}
          {!project.cardTechnologies && project.technologies.length > 3 && (
            <span className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
