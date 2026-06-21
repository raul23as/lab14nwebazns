import type { Metadata } from "next";
import { personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contacto",
  description: `Contacta con ${personalInfo.name} para colaborar en tu proximo proyecto web.`,
  openGraph: {
    title: `Contacto | ${personalInfo.name}`,
    description: `Contacta con ${personalInfo.name} para colaborar en tu proximo proyecto web.`,
  },
};

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="mx-auto max-w-2xl rounded-lg bg-white p-8 shadow-sm">
        <h1 className="mb-4 text-4xl font-bold text-gray-900">Contacto</h1>
        <p className="mb-8 text-lg text-gray-700">
          Tienes un proyecto en mente o quieres colaborar? Escribeme y conversemos.
        </p>

        <div className="space-y-4">
          <a
            href={`mailto:${personalInfo.email}`}
            className="block rounded-lg bg-blue-600 px-6 py-3 text-center font-medium text-white transition hover:bg-blue-700"
          >
            Enviar un correo
          </a>
          <p className="text-center text-sm text-gray-600">{personalInfo.email}</p>
        </div>

        <div className="my-8 border-t border-gray-200" />

        <div>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            Tambien puedes encontrarme en
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 p-5 transition hover:border-gray-400 hover:shadow-sm"
              aria-label="Visitar perfil de GitHub"
            >
              <p className="font-semibold text-gray-900">GitHub</p>
              <p className="mt-1 text-sm text-gray-600">
                Revisa mi codigo y proyectos.
              </p>
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-gray-200 p-5 transition hover:border-blue-500 hover:shadow-sm"
              aria-label="Visitar perfil de LinkedIn"
            >
              <p className="font-semibold text-gray-900">LinkedIn</p>
              <p className="mt-1 text-sm text-gray-600">
                Conectemos profesionalmente.
              </p>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
