import type { Metadata } from "next";
import Link from "next/link";

import {
  ArrowRight,
  Award,
  CheckCircle2,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Star,
  Target,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Sobre nosotros | Los Mejores Monitores",
  description:
    "Conoce el equipo detrás de Los Mejores Monitores. Descubre cómo analizamos monitores gaming, OLED, IPS, 4K y ultrawide y cómo elaboramos nuestras comparativas y recomendaciones.",
  keywords: [
    "sobre nosotros",
    "reviews monitores",
    "comparativas monitores",
    "monitores gaming",
    "monitor OLED",
    "monitor IPS",
    "mejores monitores",
    "análisis de monitores",
  ],
  alternates: {
    canonical: "/sobre-nosotros",
  },
};

export default function AboutPage() {
  return (
    <main className="bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-sky-600 to-cyan-500" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.18),transparent_35%)]" />

        <div className="animate-fade-up relative mx-auto flex max-w-7xl flex-col items-center px-6 py-28 text-center text-white">
          <span className="rounded-full bg-white/15 px-5 py-2 text-sm font-semibold backdrop-blur">
            Reviews • Comparativas • Recomendaciones
          </span>

          <h1 className="mt-8 max-w-4xl text-5xl font-black leading-tight md:text-7xl">
            Ayudamos a encontrar el monitor perfecto.
          </h1>

          <p className="mt-8 max-w-3xl text-lg leading-8 text-slate-100">
            Analizamos monitores gaming, OLED, IPS, ultrawide y
            profesionales para que puedas comprar con confianza,
            comparando especificaciones, precios y la experiencia
            real de uso.
          </p>

          <Link
            href="/monitores"
            className="mt-12 flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-slate-900 transition hover:scale-105"
          >
            Ver todos los monitores
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* QUIÉNES SOMOS */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-4xl font-black text-slate-900">
            ¿Quiénes somos?
          </h2>

          <p className="mt-8 text-lg leading-9 text-slate-600">
            Los Mejores Monitores nace con una idea sencilla:
            facilitar la compra del monitor ideal.
          </p>

          <p className="mt-6 text-lg leading-9 text-slate-600">
            Internet está lleno de especificaciones técnicas y
            opiniones contradictorias. Nuestro objetivo es reunir
            toda esa información en análisis claros, comparativas
            útiles y recomendaciones honestas para cualquier tipo
            de usuario.
          </p>
        </div>
      </section>

      {/* TARJETAS */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-8 lg:grid-cols-3">
          <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <Target className="mb-6 h-12 w-12 text-indigo-600" />

            <h3 className="text-2xl font-bold text-slate-900">
              Nuestra misión
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              Queremos que cualquier persona pueda encontrar el
              monitor perfecto sin perder horas comparando
              especificaciones o leyendo cientos de opiniones.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <ShieldCheck className="mb-6 h-12 w-12 text-emerald-600" />

            <h3 className="text-2xl font-bold text-slate-900">
              Independencia
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              Nuestras recomendaciones se basan en datos,
              especificaciones técnicas y la experiencia de miles
              de usuarios, nunca únicamente en la comisión de un
              producto.
            </p>
          </article>

          <article className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl">
            <Star className="mb-6 h-12 w-12 text-amber-500" />

            <h3 className="text-2xl font-bold text-slate-900">
              Calidad
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              Seleccionamos modelos con una excelente relación
              calidad-precio y los actualizamos continuamente para
              mantener la información al día.
            </p>
          </article>
        </div>
      </section>

      {/* VALORES */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-black">
              Nuestros valores
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Estos principios guían todas nuestras reviews y
              comparativas.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-2">
            <div className="flex gap-5 rounded-2xl border border-slate-700 bg-slate-800/40 p-7">
              <HeartHandshake className="mt-1 h-8 w-8 shrink-0 text-indigo-400" />

              <div>
                <h3 className="text-xl font-bold">
                  Honestidad
                </h3>

                <p className="mt-3 leading-8 text-slate-300">
                  Recomendamos únicamente productos que creemos
                  que merecen la pena.
                </p>
              </div>
            </div>

            <div className="flex gap-5 rounded-2xl border border-slate-700 bg-slate-800/40 p-7">
              <Eye className="mt-1 h-8 w-8 shrink-0 text-indigo-400" />

              <div>
                <h3 className="text-xl font-bold">
                  Transparencia
                </h3>

                <p className="mt-3 leading-8 text-slate-300">
                  Indicamos claramente cuándo utilizamos enlaces
                  de afiliado.
                </p>
              </div>
            </div>

            <div className="flex gap-5 rounded-2xl border border-slate-700 bg-slate-800/40 p-7">
              <Award className="mt-1 h-8 w-8 shrink-0 text-indigo-400" />

              <div>
                <h3 className="text-xl font-bold">
                  Especialización
                </h3>

                <p className="mt-3 leading-8 text-slate-300">
                  Nos centramos exclusivamente en monitores para
                  ofrecer información mucho más detallada.
                </p>
              </div>
            </div>

            <div className="flex gap-5 rounded-2xl border border-slate-700 bg-slate-800/40 p-7">
              <CheckCircle2 className="mt-1 h-8 w-8 shrink-0 text-indigo-400" />

              <div>
                <h3 className="text-xl font-bold">
                  Actualización constante
                </h3>

                <p className="mt-3 leading-8 text-slate-300">
                  Revisamos periódicamente precios,
                  especificaciones y nuevos lanzamientos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AFILIADOS */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <div className="rounded-3xl border border-indigo-200 bg-gradient-to-r from-indigo-50 to-sky-50 p-10">
          <h2 className="text-3xl font-black text-slate-900">
            ¿Cómo se financia esta web?
          </h2>

          <p className="mt-6 leading-8 text-slate-700">
            Algunos enlaces presentes en nuestra web son enlaces
            de afiliado. Si realizas una compra a través de ellos,
            podemos recibir una pequeña comisión sin ningún coste
            adicional para ti.
          </p>

          <p className="mt-6 leading-8 text-slate-700">
            Esto nos permite mantener el proyecto, seguir
            publicando análisis y mantener la información
            actualizada sin que ello influya en nuestras
            recomendaciones.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 pb-24 ">
      <h2 className="text-3xl font-black text-slate-900">
        Preguntas frecuentes
      </h2>

      <div className="mt-10 space-y-8">
        <div>
          <h3 className="text-xl font-bold">
            ¿Probáis todos los monitores?
          </h3>

          <p className="mt-3 leading-8 text-slate-700">
            Combinamos especificaciones oficiales, análisis especializados,
            experiencia de usuarios y comparativas para elaborar nuestras
            recomendaciones de forma objetiva.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold">
            ¿Actualizáis las comparativas?
          </h3>

          <p className="mt-3 leading-8 text-slate-700">
            Sí. Revisamos periódicamente precios, disponibilidad y nuevos modelos
            para mantener nuestras recomendaciones actualizadas.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-bold">
            ¿Cómo elegís los mejores monitores?
          </h3>

          <p className="mt-3 leading-8 text-slate-700">
            Valoramos calidad del panel, resolución, frecuencia de actualización,
            tiempo de respuesta, ergonomía, conectividad y relación
            calidad-precio.
          </p>
        </div>
      </div>
    </section>
    </main>
  );
}