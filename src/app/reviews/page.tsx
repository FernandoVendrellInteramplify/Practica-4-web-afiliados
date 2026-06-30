import type { Metadata } from "next";
import Link from "next/link";

import { getAllReviews } from "@/lib/repositories/monitor.repository";

export const metadata: Metadata = {
  title: "Últimas reviews de monitores | Los Mejores Monitores",
  description:
    "Consulta nuestras reviews más recientes de monitores Gaming, OLED, IPS, 4K y ultrawide. Análisis completos, ventajas, inconvenientes y comparativas para ayudarte a elegir el monitor perfecto.",
  keywords: [
    "reviews monitores",
    "análisis monitores",
    "mejores monitores",
    "monitor gaming",
    "monitor OLED",
    "monitor IPS",
    "comparativa monitores",
  ],
  alternates: {
    canonical: "/reviews",
  },
};

export default function ReviewsPage() {
  const reviews = getAllReviews();

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <header className="mb-16">
        <h1 className="animate-fade-left text-5xl font-black text-slate-900">
          Últimas reviews de monitores
        </h1>

        <p className="animate-fade-left delay-200 mt-6 max-w-3xl text-lg leading-8 text-slate-600">
          En esta página recopilamos nuestras reviews más recientes de
          monitores gaming, OLED, IPS, profesionales y de alta frecuencia de
          actualización. Analizamos cada modelo en profundidad para ayudarte a
          encontrar el monitor perfecto según tu presupuesto y necesidades.
        </p>
      </header>

      <div className="space-y-8">
        {reviews.map((review) => (
          <article
            key={review.id}
            className="animate-fade-left delay-300 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:shadow-lg"
          >
            <div className="grid md:grid-cols-[320px_1fr]">
              {/* Imagen */}
              <div className="flex items-center justify-center bg-slate-50 p-6">
                <img
                  src={
                    review.monitor_image ??
                    "https://picsum.photos/600/400"
                  }
                  alt={`Review del monitor ${review.monitor_name}`}
                  className="max-h-64 object-contain transition duration-300 hover:scale-105"
                />
              </div>

              {/* Contenido */}
              <div className="flex flex-col p-8">
                <Link
                  href={`/monitores?brand=${review.brand_name.toLowerCase()}&panel=&size=&refresh_rate=&sort=score`}
                  className="text-sm font-semibold uppercase tracking-wide text-indigo-600 hover:underline"
                >
                  {review.brand_name}
                </Link>

                <Link href={`/monitores/${review.monitor_slug}`}>
                  <h2 className="mt-2 text-3xl font-bold transition hover:text-indigo-600">
                    {review.monitor_name}
                  </h2>
                </Link>

                {review.created_at && (
                  <time
                    dateTime={review.created_at}
                    className="mt-2 text-sm text-slate-500"
                  >
                    Publicado el{" "}
                    {new Date(review.created_at).toLocaleDateString("es-ES")}
                  </time>
                )}

                <p className="mt-6 leading-8 text-slate-700">
                  {review.content}
                </p>

                <div className="mt-8 grid gap-6 md:grid-cols-2">
                  <div className="rounded-2xl bg-green-50 p-5">
                    <h3 className="mb-3 font-bold text-green-700">
                      ✅ Pros
                    </h3>

                    <p className="leading-7 text-slate-700">
                      {review.pros}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-red-50 p-5">
                    <h3 className="mb-3 font-bold text-red-700">
                      ❌ Contras
                    </h3>

                    <p className="leading-7 text-slate-700">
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

      <section className="mt-20 rounded-3xl bg-slate-50 p-10">
        <h2 className="text-3xl font-bold text-slate-900">
          ¿Cómo realizamos nuestras reviews?
        </h2>

        <p className="mt-6 leading-8 text-slate-700">
          Analizamos cada monitor teniendo en cuenta aspectos como la calidad
          del panel, fidelidad del color, frecuencia de actualización, tiempo
          de respuesta, resolución, conectividad, ergonomía y relación
          calidad-precio. Nuestro objetivo es ofrecer información clara y útil
          para que puedas elegir el monitor que mejor se adapta a tu forma de
          trabajar, jugar o disfrutar de contenido multimedia.
        </p>

        <p className="mt-4 leading-8 text-slate-700">
          Actualizamos nuestras reviews regularmente para incluir nuevos modelos
          del mercado y mantener nuestras recomendaciones al día, ayudándote a
          comparar las mejores opciones disponibles en cada categoría.
        </p>
      </section>
    </main>
  );
}