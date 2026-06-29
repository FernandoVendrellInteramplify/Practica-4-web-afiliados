import type { Metadata } from "next";

import MonitorCard from "@/components/home/MonitorCard";
import { getMonitors, getAvailablePanels, getAvailableRefreshRates, getAvailableSizes } from "@/lib/repositories/monitor.repository";
import { getAllBrands } from "@/lib/repositories/brand.repository";

export const metadata: Metadata = {
  title: "Todos los monitores",
  description:
    "Encuentra los mejores monitores gaming, OLED, IPS y 4K.",
};

type Props = {
  searchParams: Promise<{
    brand?: string;
    panel?: string;
    size?: string;
    sort?: string;
    refresh_rate?:string
  }>;
};

export default async function MonitorsPage({
  searchParams,
}: Props) {
  const filters = await searchParams;

  const panels = getAvailablePanels();
  const sizes = getAvailableSizes();
  const refreshRates =getAvailableRefreshRates();

  const monitors = getMonitors(filters);

  const brands =  getAllBrands();

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <header className="mb-10">
        <h1 className="animate-fade-left text-5xl font-black text-slate-900">
          Todos los monitores
        </h1>

        <p className="animate-fade-left delay-200 mt-3 max-w-3xl text-lg text-slate-600">
          Encuentra el monitor perfecto filtrando por marca,
          tamaño, panel o frecuencia de actualización.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
        {/* Sidebar */}
        <aside className="animate-fade-left delay-200 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold">
            Filtros
          </h2>

          <form className="space-y-6">
            <div>
              <label className="mb-2 block font-medium">
                Marca
              </label>

            <select
            name="brand"
            defaultValue={filters.brand}
            className="w-full rounded-xl border border-slate-300 p-3"
            >
            <option value="">Todas las marcas</option>

            {brands.map((brand) => (
                <option key={brand.id} value={brand.slug}>
                {brand.name}
                </option>
            ))}
            </select> 
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Panel
              </label>

              <select
                name="panel"
                defaultValue={filters.panel}
                className="w-full rounded-xl border border-slate-300 p-3"
              >
                <option value="">
                Todos
                </option>

                {panels.map((panel) => (
                <option
                    key={panel}
                    value={panel}
                >
                    {panel}
                </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Tamaño
              </label>

              <select
                name="size"
                defaultValue={filters.size}
                className="w-full rounded-xl border border-slate-300 p-3"
              >
                <option value="">
                Todos
                </option>

                {sizes.map((size) => (
                <option
                    key={size}
                    value={size}
                >
                    {size}"
                </option>
                ))}
              </select>
            </div>

            <div>
            <label className="mb-2 block font-medium">
                Frecuencia
            </label>

            <select
                name="refresh_rate"
                defaultValue={filters.refresh_rate}
                className="w-full rounded-xl border border-slate-300 p-3"
            >
                <option value="">
                Todas
                </option>

                {refreshRates.map((hz) => (
                <option
                    key={hz}
                    value={hz}
                >
                    {hz} Hz
                </option>
                ))}
            </select>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Ordenar por
              </label>

              <select
                name="sort"
                defaultValue={filters.sort}
                className="w-full rounded-xl border border-slate-300 p-3"
              >
                <option value="score">
                  Mejor puntuación
                </option>

                <option value="price_asc">
                  Precio ↑
                </option>

                <option value="price_desc">
                  Precio ↓
                </option>
              </select>
            </div>

            <button
              className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Aplicar filtros
            </button>
          </form>
        </aside>

        {/* Resultados */}
        <section>
          <p className="mb-6 text-slate-600">
            {monitors.length} monitores encontrados
          </p>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {monitors.map((monitor) => (
              <MonitorCard
                key={monitor.id}
                monitor={monitor}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}