import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { projects } from "@/lib/data";

type Props = {
  params: Promise<{ slug: string }>;
};

const legacySlugs: Record<string, string> = {
  "ecommerce-platform": "metro-lima-go",
  "task-manager": "smart-sales-analytics",
  "weather-dashboard": "divino-house",
};

export async function generateStaticParams() {
  return [
    ...projects.map((project) => ({ slug: project.slug })),
    ...Object.keys(legacySlugs).map((slug) => ({ slug })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const resolvedSlug = legacySlugs[slug] ?? slug;
  const project = projects.find((item) => item.slug === resolvedSlug);

  if (!project) {
    return {
      title: "Proyecto no encontrado",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      images: [project.image],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.image],
    },
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;

  if (legacySlugs[slug]) {
    redirect(`/projects/${legacySlugs[slug]}`);
  }

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link
        href="/projects"
        className="mb-6 inline-block text-blue-600 hover:underline"
      >
        &larr; Volver a Proyectos
      </Link>

      <article>
        <h1 className="mb-4 text-4xl font-bold text-gray-900">
          {project.title}
        </h1>

        <div className="relative mb-8 h-96 w-full overflow-hidden rounded-lg">
          <Image
            src={project.image}
            alt={project.imageAlt ?? project.title}
            fill
            className={project.imageAlt ? "object-contain" : "object-cover"}
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
          />
        </div>

        {project.collaborative && (
          <span className="mb-5 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
            Proyecto colaborativo
          </span>
        )}

        {project.projectLabel && (
          <span className="mb-5 inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800">
            {project.projectLabel}
          </span>
        )}

        <p className="mb-6 text-lg leading-relaxed text-gray-700">
          {project.detailDescription ?? project.description}
        </p>

        {project.objective && (
          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-bold text-gray-900">Objetivo</h2>
            <p className="leading-relaxed text-gray-700">{project.objective}</p>
          </section>
        )}

        {project.problemSolution && (
          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              Problema y solución
            </h2>
            <p className="leading-relaxed text-gray-700">
              {project.problemSolution}
            </p>
          </section>
        )}

        {project.architecture && (
          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              {project.architectureTitle ?? "Arquitectura y flujo de datos"}
            </h2>
            <p className="mb-4 leading-relaxed text-gray-700">
              {project.architecture.summary}
            </p>
            <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {project.architecture.steps.map((step, index) => (
                <li key={step} className="rounded-lg bg-white p-4 shadow-md">
                  <span className="mb-2 block text-sm font-bold text-blue-600">
                    Paso {index + 1}
                  </span>
                  <p className="text-gray-700">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {project.features && (
          <section className="mb-8">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">
              {project.featuresTitle ?? "Funcionalidades principales"}
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {project.features.map((feature) => (
                <div key={feature.title} className="rounded-lg bg-white p-4 shadow-md">
                  <h3 className="mb-1 font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-700">{feature.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.modules && (
          <section className="mb-8">
            <h2 className="mb-2 text-2xl font-bold text-gray-900">
              {project.featuresTitle ?? "Módulos del sistema"}
            </h2>
            <p className="mb-4 text-gray-700">
              Estos módulos forman parte de la arquitectura prevista; el panel
              administrativo es actualmente el componente más desarrollado.
            </p>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {project.modules.map((module) => (
                <section key={module.title} className="rounded-lg bg-white p-4 shadow-md">
                  <h3 className="mb-3 font-bold text-gray-900">{module.title}</h3>
                  <ul className="space-y-2 text-gray-700">
                    {module.items.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span aria-hidden="true" className="text-blue-600">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </section>
        )}

        {project.projectStatus && (
          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              Estado del proyecto
            </h2>
            {project.statusDescription && (
              <p className="mb-4 leading-relaxed text-gray-700">
                {project.statusDescription}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {project.projectStatus.map((status) => (
                <span key={status.label} className="rounded-lg bg-white px-3 py-2 text-sm text-gray-800 shadow-sm">
                  <strong>{status.label}:</strong> {status.value}
                </span>
              ))}
            </div>
          </section>
        )}

        {project.machineLearning && (
          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-bold text-gray-900">
              Machine Learning aplicado a ventas
            </h2>
            <p className="leading-relaxed text-gray-700">
              {project.machineLearning}
            </p>
          </section>
        )}

        {project.indicators && (
          <section className="mb-8">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">
              Indicadores comerciales
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.indicators.map((indicator) => (
                <span key={indicator} className="rounded-lg bg-white px-3 py-2 text-sm font-semibold text-gray-800 shadow-sm">
                  {indicator}
                </span>
              ))}
            </div>
          </section>
        )}

        {project.dataModel && (
          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-bold text-gray-900">Modelo de datos</h2>
            <p className="mb-4 leading-relaxed text-gray-700">{project.dataModel.description}</p>
            <div className="grid gap-4 md:grid-cols-2">
              {project.dataModel.groups.map((group) => (
                <div key={group.title} className="rounded-lg bg-white p-4 shadow-md">
                  <h3 className="mb-3 font-bold text-gray-900">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.tables.map((table) => (
                      <code key={table} className="max-w-full wrap-break-word rounded bg-gray-100 px-2 py-1 text-sm text-gray-700">
                        {table}
                      </code>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {project.participation && (
          <section className="mb-8">
            <h2 className="mb-3 text-2xl font-bold text-gray-900">Mi participación</h2>
            <p className="leading-relaxed text-gray-700">{project.participation}</p>
          </section>
        )}

        <div className="mb-6">
          <h2 className="mb-3 text-2xl font-bold text-gray-900">
            Tecnologías Utilizadas
          </h2>
          {project.technologyGroups ? (
            <div className="grid gap-4 md:grid-cols-2">
              {project.technologyGroups.map((group) => (
                <div key={group.title} className="rounded-lg bg-white p-4 shadow-md">
                  <h3 className="mb-3 font-bold text-gray-900">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.technologies.map((tech) => (
                      <span key={tech} className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-800">{tech}</span>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-4">
          {project.repositoryLinks?.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
              className="rounded-lg bg-gray-800 px-6 py-3 text-white transition hover:bg-gray-900"
            >
              {link.label}
            </a>
          ))}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
            >
              Ver Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-gray-800 px-6 py-3 text-white transition hover:bg-gray-900"
            >
              Ver Código
            </a>
          )}
        </div>
      </article>
    </div>
  );
}
