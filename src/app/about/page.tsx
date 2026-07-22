import { Metadata } from 'next';
import Image from 'next/image';
import { personalInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Sobre mí',
  description: `Conoce más sobre ${personalInfo.name}, ${personalInfo.title}`,
};

export default function AboutPage() {
  const skillCategories = [
    {
      title: 'Lenguajes de programación',
      skills: ['Python', 'Java', 'JavaScript', 'TypeScript'],
    },
    {
      title: 'Desarrollo web y backend',
      skills: [
        'Next.js',
        'React',
        'Node.js',
        'Express',
        'FastAPI',
        'Django',
        'Spring Boot',
        'APIs REST',
      ],
    },
    {
      title: 'Bases de datos',
      skills: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'Firebase / Firestore'],
    },
    {
      title: 'Datos y analítica',
      skills: [
        'Pandas',
        'NumPy',
        'Power BI',
        'Análisis y transformación de datos',
        'Fundamentos de procesos ETL',
        'Modelado de datos',
      ],
    },
    {
      title: 'Herramientas y nube',
      skills: ['Git y GitHub', 'Docker', 'Linux', 'AWS', 'Postman', 'Figma'],
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">Sobre mí</h1>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="relative w-full aspect-square rounded-lg overflow-hidden">
              <Image
                src={personalInfo.avatar}
                alt="Fotografía de Raúl Infante"
                fill
                className="object-cover"
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              ¡Hola! Soy {personalInfo.name}
            </h2>
            <div className="prose text-gray-700 space-y-4 leading-relaxed">
              <p>
                Actualmente curso el sexto ciclo de la carrera de Diseño y Desarrollo
                de Software en Tecsup. Me interesa desarrollar soluciones tecnológicas
                funcionales, eficientes y orientadas a resolver problemas reales
                mediante el desarrollo de aplicaciones web, sistemas backend y bases
                de datos.
              </p>
              <p>
                Durante mi formación he trabajado en proyectos académicos y personales
                utilizando tecnologías como Python, Java, JavaScript, Next.js, Node.js,
                Spring Boot, FastAPI y diferentes gestores de bases de datos. También
                tengo conocimientos en Git, GitHub, Docker y servicios básicos de AWS.
              </p>
              <p>
                Actualmente estoy orientando mi aprendizaje hacia la especialización
                en Análisis de Datos y Data Engineering. Estoy fortaleciendo mis
                conocimientos en SQL, Python, modelado de datos, procesos ETL,
                visualización de información y construcción de soluciones que permitan
                transformar datos en información útil para la toma de decisiones.
              </p>
            </div>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Habilidades Técnicas
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category) => (
              <article
                key={category.title}
                className="bg-white p-5 rounded-lg shadow-md hover:shadow-lg transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="max-w-full rounded-lg bg-gray-100 px-3 py-2 text-sm font-semibold text-gray-800 wrap-break-word"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
