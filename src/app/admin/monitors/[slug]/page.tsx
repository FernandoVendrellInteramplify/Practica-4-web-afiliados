import { notFound } from "next/navigation";
import type { Metadata } from "next";

import {
  getMonitorBySlug,
} from "@/lib/repositories/monitor.repository";

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const monitor = getMonitorBySlug(slug);

  if (!monitor) {
    return {};
  }

  return {
    title: `${monitor.name} | Review y precio`,
    description:
      `${monitor.name}. Análisis, características y precio actualizado.`,
  };
}

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function MonitorPage({
  params,
}: Props) {
  const { slug } = await params;

  const monitor = getMonitorBySlug(slug);

  if (!monitor) {
    notFound();
  }

  return (
    <main className="container mx-auto px-4 py-12">
      <article>
        <div className="mb-4">
          <span className="text-sm text-neutral-500">
            {monitor.brand_name}
          </span>
        </div>

        <h1 className="text-4xl font-bold mb-6">
          {monitor.name}
        </h1>

        <div className="grid gap-8 md:grid-cols-2">
          <section>
            <div className="space-y-2">
              <p>
                <strong>Panel:</strong>{" "}
                {monitor.panel}
              </p>

              <p>
                <strong>Tamaño:</strong>{" "}
                {monitor.size}"
              </p>

              <p>
                <strong>Resolución:</strong>{" "}
                {monitor.resolution}
              </p>

              <p>
                <strong>Frecuencia:</strong>{" "}
                {monitor.refresh_rate} Hz
              </p>

              <p>
                <strong>Respuesta:</strong>{" "}
                {monitor.response_time} ms
              </p>

              <p>
                <strong>Puntuación:</strong>{" "}
                ⭐ {monitor.score}
              </p>
            </div>
          </section>

          <section>
            <div className="border rounded-xl p-6">
              <p className="text-3xl font-bold mb-4">
                {monitor.price} €
              </p>

              {monitor.affiliate_url && (
                <a
                    href={monitor.affiliate_url}
                    target="_blank"
                    rel="nofollow sponsored noopener"
                    className="inline-block border rounded px-5 py-3"
                >
                    Ver precio en Amazon
                </a>
                )}
            </div>
          </section>
        </div>
      </article>
    </main>
  );
}