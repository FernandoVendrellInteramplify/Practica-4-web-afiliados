import type { Metadata } from "next";
import Link from "next/link";

import { getAllReviews } from "@/lib/repositories/monitor.repository";

export const metadata: Metadata = {
  title: "Reviews",
  description:
    "Todas nuestras reviews de monitores ordenadas por fecha.",
};

export default function ReviewsPage() {
  const reviews = getAllReviews();

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <header className="mb-12">
        <h1 className="animate-fade-left text-5xl font-black text-slate-900">
          Últimas reviews
        </h1>

        <p className="animate-fade-left delay-200 mt-4 text-lg text-slate-600">
          Descubre nuestros análisis más recientes.
        </p>
      </header>

      <div className="space-y-8">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="animate-fade-left delay-400 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="grid md:grid-cols-[320px_1fr]">
              {/* Imagen */}
              <div className="flex items-center justify-center bg-slate-50 p-6">
                <img
                  src={
                    review.monitor_image ??
                    "https://picsum.photos/600/400"
                  }
                  alt={review.monitor_name}
                  className="max-h-64 object-contain"
                />
              </div>

              {/* Contenido */}
              <div className="flex flex-col p-8">
                <span className="text-sm font-semibold uppercase tracking-wide text-indigo-600">
                  {review.brand_name}
                </span>

                <h2 className="mt-2 text-3xl font-bold">
                  {review.monitor_name}
                </h2>

                <p className="mt-6 leading-8 text-slate-700">
                  {review.content}
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl bg-green-50 p-5">
                    <h3 className="mb-3 font-bold text-green-700">
                      ✅ Pros
                    </h3>

                    <p className="text-slate-700">
                      {review.pros}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-red-50 p-5">
                    <h3 className="mb-3 font-bold text-red-700">
                      ❌ Contras
                    </h3>

                    <p className="text-slate-700">
                      {review.cons}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  <Link
                    href={`/monitores/${review.monitor_slug}`}
                    className="inline-flex rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
                  >
                    Ver análisis completo
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}