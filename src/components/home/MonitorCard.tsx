import Link from "next/link";

import { MonitorWithBrand } from "@/types/database";

type MonitorCardProps = {
  monitor: MonitorWithBrand;
};

export default function MonitorCard({
  monitor,
}: MonitorCardProps) {
  return (
    <article className="animate-fade-up group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      
      {/* IMAGE */}
      <Link href={`/monitores/${monitor.slug}`}>
        <div className="aspect-[16/11] overflow-hidden bg-white p-4 flex items-center justify-center">
        <img
            src={monitor.image ?? "https://picsum.photos/900/600"}
            alt={monitor.name}
            className="max-h-full w-auto object-contain transition duration-500 group-hover:scale-105"
        />
        </div>
      </Link>

      {/* CONTENT */}
      <div className="space-y-4 p-4 sm:space-y-6 sm:p-6">
        
        {/* BADGES */}
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-indigo-100 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-indigo-700 sm:text-xs">
          <Link href={`/monitores?brand=${monitor.brand_name.toLowerCase()}&panel=&size=&refresh_rate=&sort=score`}>
            {monitor.brand_name}
          </Link>
        </span>

          <span className="rounded-full bg-amber-100 px-2 py-1 text-xs font-bold text-amber-700 sm:px-3 sm:text-sm">
            ⭐ {monitor.score.toFixed(1)}
          </span>
        </div>

        {/* TITLE */}
        <Link href={`/monitores/${monitor.slug}`}>
          <h3 className="line-clamp-2 text-lg font-bold leading-snug text-slate-900 transition group-hover:text-indigo-600 sm:text-xl lg:text-2xl">
            {monitor.name}
          </h3>
        </Link>

        {/* SPECS */}
        <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs sm:gap-4 sm:p-5 sm:text-sm">
          <div>
            <p className="text-slate-500">Panel</p>

            <Link
              href={`/monitores?brand=&panel=${monitor.panel}&size=&refresh_rate=&sort=score`}
              className="font-semibold text-slate-800 transition hover:text-indigo-600"
            >
              {monitor.panel ?? "-"}
            </Link>
          </div>

          <div>
            <p className="text-slate-500">Hz</p>

            <Link
              href={`/monitores?brand=&panel=&size=&refresh_rate=${monitor.refresh_rate}&sort=score`}
              className="font-semibold text-slate-800 transition hover:text-indigo-600"
            >
              {monitor.refresh_rate ?? "-"}
            </Link>
          </div>

          <div>
            <p className="text-slate-500">Resolución</p>

            <p className="font-semibold text-slate-800">
              {monitor.resolution ?? "-"}
            </p>
          </div>

          <div>
            <p className="text-slate-500">Tamaño</p>

            <Link
              href={`/monitores?brand=&panel=&size=${monitor.size}&refresh_rate=&sort=score`}
              className="font-semibold text-slate-800 transition hover:text-indigo-600"
            >
              {monitor.size ? `${monitor.size}"` : "-"}
            </Link>
          </div>
        </div>

        {/* PRICE + ACTIONS (CAMBIO IMPORTANTE) */}
        <div className="flex flex-col gap-3">
          
          {/* PRICE */}
          <div>
            <p className="text-xs text-slate-500 sm:text-sm">
              Desde
            </p>

            <p className="text-2xl font-black text-slate-900 sm:text-3xl lg:text-4xl">
              {monitor.price
                ? `${monitor.price.toFixed(2)} €`
                : "--"}
            </p>
          </div>

          {/* BUTTONS BELOW PRICE */}
          <div className="flex gap-3">
            <Link
              href={`/monitores/${monitor.slug}`}
              className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-center text-xs font-semibold text-slate-700 transition hover:bg-slate-100 sm:text-sm"
            >
              Review
            </Link>

            {monitor.affiliate_url && (
              <a
                href={monitor.affiliate_url}
                target="_blank"
                rel="nofollow sponsored noopener"
                className="flex-1 rounded-lg bg-indigo-600 px-3 py-2 text-center text-xs font-semibold text-white transition hover:bg-indigo-700 sm:text-sm"
              >
                Comprar
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}