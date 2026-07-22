import type { Metadata } from "next";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacta con ${personalInfo.name} para colaborar en tu próximo proyecto web.`,
  openGraph: {
    title: `Contacto | ${personalInfo.name}`,
    description: `Contacta con ${personalInfo.name} para colaborar en tu próximo proyecto web.`,
  },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-sm">
        <h1 className="mb-4 text-4xl font-bold text-gray-900">Contacto</h1>
        <p className="mb-8 text-lg text-gray-700">
          ¿Tienes un proyecto en mente o quieres colaborar? Escríbeme y conversemos.
        </p>

        <div className="flex flex-col gap-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="block rounded-lg border border-blue-200 bg-blue-50 p-5 transition hover:border-blue-500 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label={`Enviar un correo a ${personalInfo.email}`}
          >
            <p className="font-semibold text-gray-900">Correo electrónico</p>
            <p className="mt-1 break-all text-sm text-gray-600">
              {personalInfo.email}
            </p>
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg border border-gray-200 p-5 transition hover:border-gray-400 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label="Visitar perfil de GitHub"
          >
            <p className="font-semibold text-gray-900">GitHub</p>
            <p className="mt-1 text-sm text-gray-600">
              Revisa mi código y proyectos.
            </p>
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-lg border border-gray-200 p-5 transition hover:border-blue-500 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label="Visitar perfil de LinkedIn"
          >
            <p className="font-semibold text-gray-900">LinkedIn</p>
            <p className="mt-1 text-sm text-gray-600">
              Conectemos profesionalmente.
            </p>
          </a>
        </div>
      </section>
    </div>
  );
}
