import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getMonitorBySlug } from "@/lib/repositories/monitor.repository";
import { getReviewsByMonitor } from "@/lib/repositories/monitor.repository";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const monitor = getMonitorBySlug(slug);

  if (!monitor) {
    return {};
  }

  return {
    title: `${monitor.name} | Los Mejores Monitores`,
    description:
      monitor.description ??
      `Análisis del monitor ${monitor.name}.`,
  };
}

export default async function MonitorPage({
  params,
}: Props) {
  const { slug } = await params;

  const monitor = getMonitorBySlug(slug);

  if (!monitor) {
    notFound();
  }

  const reviews = getReviewsByMonitor(monitor.id);

  return (
    <main className="mx-auto max-w-7xl px-6 py-14">
      <article>
        {/* HERO */}
        <div className="grid gap-12 lg:grid-cols-[1fr_480px]">
          {/* Imagen */}
          <div className="animate-fade-left rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="flex aspect-[16/11] items-center justify-center rounded-2xl bg-slate-50 p-6">
              <img
                src={
                  monitor.image ??
                  "https://picsum.photos/900/600"
                }
                alt={monitor.name}
                className="max-h-full max-w-full object-contain"
              />
            </div>
          </div>

          {/* Información */}
          <div>
            <span className="animate-fade-right rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
              {monitor.brand_name}
            </span>

            <h1 className="animate-fade-right mt-5 text-5xl font-black text-slate-900">
              {monitor.name}
            </h1>

            <div className="animate-fade-right mt-4 inline-flex rounded-full bg-amber-100 px-4 py-2 font-bold text-amber-700">
              ⭐ {monitor.score.toFixed(1)} / 10
            </div>

            {/* Specs */}
            <div className="animate-fade-right delay-200 mt-8 grid grid-cols-2 gap-4">
              <Spec
                title="Panel"
                value={monitor.panel}
              />

              <Spec
                title="Tamaño"
                value={`${monitor.size}"`}
              />

              <Spec
                title="Resolución"
                value={monitor.resolution}
              />

              <Spec
                title="Frecuencia"
                value={`${monitor.refresh_rate} Hz`}
              />

              <Spec
                title="Respuesta"
                value={`${monitor.response_time} ms`}
              />

              <Spec
                title="Precio"
                value={`${monitor.price} €`}
              />
            </div>

            {/* Caja compra */}
            <div className="animate-fade-right delay-400 mt-8 rounded-3xl border border-indigo-200 bg-indigo-50 p-8">
              <p className="text-sm text-slate-600">
                Precio aproximado
              </p>

              <p className="mt-2 text-5xl font-black text-slate-900">
                {monitor.price?.toFixed(2)} €
              </p>

              {monitor.affiliate_url && (
                <a
                  href={monitor.affiliate_url}
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  className="mt-6 inline-flex w-full justify-center rounded-xl bg-indigo-600 px-8 py-4 text-lg font-bold text-white transition hover:bg-indigo-700"
                >
                  Ver oferta en Amazon
                </a>
              )}
            </div>
          </div>
        </div>

        {/* DESCRIPCIÓN */}
        <section className="mt-20">
          <h2 className="mb-6 text-3xl font-black text-slate-900">
            Descripcion General
          </h2>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <p className="leading-8 whitespace-pre-line text-slate-700">
              {monitor.description}
            </p>
          </div>
        </section>

        {/* REVIEWS */}
        <section className="mt-20">
          <h2 className="mb-8 text-3xl font-black text-slate-900">
            Opiniones y análisis
          </h2>

          <div className="space-y-8">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
              >
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl bg-green-50 p-6">
                    <h3 className="mb-3 text-lg font-bold text-green-700">
                      ✅ Lo mejor
                    </h3>

                    <p className="leading-7 text-slate-700">
                      {review.pros}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-red-50 p-6">
                    <h3 className="mb-3 text-lg font-bold text-red-700">
                      ❌ Lo peor
                    </h3>

                    <p className="leading-7 text-slate-700">
                      {review.cons}
                    </p>
                  </div>
                </div>

                <div className="mt-8 border-t border-slate-200 pt-8">
                  <p className="leading-8 whitespace-pre-line text-slate-700">
                    {review.content}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      </article>
    </main>
  );
}

function Spec({
  title,
  value,
}: {
  title: string;
  value: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-slate-100 p-5">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        {title}
      </p>

      <p className="mt-2 text-lg font-bold text-slate-900">
        {value ?? "-"}
      </p>
    </div>
  );
}