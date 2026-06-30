import Link from "next/link";

import type { MonitorWithBrand } from "@/types/database";

type HeroProps = {
  featuredMonitor: MonitorWithBrand;
};

export default function Hero({
  featuredMonitor,
}: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-900">
      {/* Luces de fondo */}
      <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-cyan-400/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center">
        {/* Texto */}
        <div>
          <span className="animate-fade-left inline-flex rounded-full bg-indigo-500/20 px-4 py-2 text-sm font-semibold text-indigo-200">
            🏆 Los mejores monitores de 2026
          </span>

          <h1 className="animate-fade-left mt-6 text-5xl font-black leading-tight text-white lg:text-7xl">
            Encuentra el monitor perfecto para jugar o trabajar.
          </h1>

          <p className="animate-fade-left delay-200 mt-6 max-w-xl text-lg leading-8 text-slate-300">
            Reviews profesionales, comparativas reales y las mejores
            ofertas en monitores Gaming, OLED, 4K y Ultrawide.
          </p>

          <div className="animate-fade-left delay-400 mt-10 flex flex-wrap gap-4">
            <Link
              href={`/monitores/${featuredMonitor.slug}`}
              className="rounded-xl bg-indigo-600 px-8 py-4 font-semibold text-white transition hover:bg-indigo-700"
            >
              Ver monitor recomendado
            </Link>

            <a
              href="#destacados"
              className="rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Explorar catálogo
            </a>
          </div>
          <section className="animate-fade-left delay-400 mt-14 max-w-2xl text-slate-300 leading-8">
          <p>
          En Los Mejores Monitores analizamos cientos de modelos para ayudarte
          a elegir el monitor perfecto según tu presupuesto y necesidades.
          Comparamos monitores gaming, profesionales, OLED, IPS, 4K y ultrawide
          utilizando criterios objetivos.
          </p>
          </section>

          <div className="animate-fade-left delay-500 mt-12 flex gap-8">
            <div>
              <p className="text-4xl font-bold text-white">200+</p>
              <p className="text-slate-400">
                Reviews
              </p>
            </div>

            <div>
              <p className="text-4xl font-bold text-white">9.8</p>
              <p className="text-slate-400">
                Valoración media
              </p>
            </div>
          </div>
        </div>

        {/* Tarjeta destacada */}
        <div className="relative animate-fade-right">
          <div className="rounded-3xl  border border-white/10 bg-white/10 p-8 backdrop-blur-lg">
           <div className="aspect-[16/10] w-full rounded-2xl bg-white p-6 flex items-center justify-center overflow-hidden shadow-sm">
            <img
                src={
                featuredMonitor.image ?? "https://picsum.photos/900/700"
                }
                alt={`${featuredMonitor.name} - Review y análisis`}
                className="max-h-full max-w-full object-contain transition duration-700 hover:scale-105"
            />
            </div>

            <div className="mt-8">
              <span className="rounded-full bg-indigo-500 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                <Link
                  href={`/monitores?brand=${featuredMonitor.brand_name.toLowerCase()}&panel=&size=&refresh_rate=&sort=score`}
                >
                  {featuredMonitor.brand_name}
                </Link>
              </span>

              <h2 className="mt-4 text-3xl font-bold text-white">
                {featuredMonitor.name}
              </h2>

              <div className="mt-6 flex flex-wrap gap-2">
                <Link
                  href={`/monitores?brand=&panel=${
                    featuredMonitor.panel
                  }&size=&refresh_rate=&sort=score`}
                  className="rounded-lg bg-white/10 px-3 py-2 text-white transition hover:bg-white/20"
                >
                  {featuredMonitor.panel}
                </Link>

                <Link
                  href={`/monitores?brand=&panel=&size=&refresh_rate=${featuredMonitor.refresh_rate}&sort=score`}
                  className="rounded-lg bg-white/10 px-3 py-2 text-white transition hover:bg-white/20"
                >
                  {featuredMonitor.refresh_rate} Hz
                </Link>

                <span className="rounded-lg bg-white/10 px-3 py-2 text-white">
                  {featuredMonitor.resolution}
                </span>
              </div>

              <div className="mt-8 flex items-center justify-between">
                <div>
                  <p className="text-slate-300">
                    Desde
                  </p>

                  <p className="text-4xl font-black text-white">
                    {featuredMonitor.price} €
                  </p>
                </div>

                <div className="rounded-full bg-amber-400 px-5 py-3 text-xl font-bold text-slate-900">
                  ⭐ {featuredMonitor.score}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}