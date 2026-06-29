import { getAllBrands } from "@/lib/repositories/brand.repository";
import { getAllMonitors } from "@/lib/repositories/monitor.repository";

import {
  createMonitor,
  deleteMonitor,
} from "@/actions/monitor.actions";

export default function MonitorsPage() {
  const brands = getAllBrands();
  const monitors = getAllMonitors();

  return (
    <main className="mx-auto max-w-6xl p-6">
      {/* HEADER */}
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Gestión de Monitores
          </h1>

          <p className="mt-1 text-slate-600">
            Crea, edita y elimina productos del catálogo
          </p>
        </div>
      </div>

      {/* GRID */}
      <div className="grid gap-10 lg:grid-cols-[420px_1fr]">
        {/* FORM */}
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold">
            Nuevo monitor
          </h2>

          <form action={createMonitor} className="space-y-4">
            <select
              name="brand_id"
              required
              className="w-full rounded-xl border border-slate-300 p-3"
            >
              <option value="">Selecciona marca</option>

              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>

            <input
              name="name"
              placeholder="Nombre"
              required
              className="w-full rounded-xl border border-slate-300 p-3"
            />

            <input
              name="slug"
              placeholder="slug-ejemplo"
              required
              className="w-full rounded-xl border border-slate-300 p-3"
            />

            <textarea
              name="description"
              rows={5}
              placeholder="Descripción del monitor..."
              className="w-full rounded-xl border border-slate-300 p-3"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                name="panel"
                placeholder="IPS / OLED"
                className="rounded-xl border border-slate-300 p-3"
              />

              <input
                name="size"
                type="number"
                placeholder="27"
                className="rounded-xl border border-slate-300 p-3"
              />

              <input
                name="resolution"
                placeholder="2560x1440"
                className="rounded-xl border border-slate-300 p-3"
              />

              <input
                name="refresh_rate"
                type="number"
                placeholder="240 Hz"
                className="rounded-xl border border-slate-300 p-3"
              />

              <input
                name="response_time"
                type="number"
                step="0.1"
                placeholder="0.03 ms"
                className="rounded-xl border border-slate-300 p-3"
              />

              <input
                name="price"
                type="number"
                step="0.01"
                placeholder="899 €"
                className="rounded-xl border border-slate-300 p-3"
              />
            </div>

            <input
              name="affiliate_url"
              placeholder="URL Amazon"
              className="w-full rounded-xl border border-slate-300 p-3"
            />

            <input
              name="score"
              type="number"
              step="0.1"
              placeholder="9.5"
              className="w-full rounded-xl border border-slate-300 p-3"
            />

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Crear monitor
            </button>
          </form>
        </section>

        {/* LIST */}
        <section>
          <h2 className="mb-6 text-xl font-bold">
            Monitores existentes
          </h2>

          <div className="space-y-4">
            {monitors.map((monitor) => (
              <div
                key={monitor.id}
                className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    {monitor.name}
                  </p>

                  <p className="text-sm text-slate-500">
                    {monitor.price
                      ? `${monitor.price} €`
                      : "Sin precio"}
                  </p>
                </div>

                <form action={deleteMonitor}>
                  <input
                    type="hidden"
                    name="id"
                    value={monitor.id}
                  />

                  <button
                    className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                  >
                    Eliminar
                  </button>
                </form>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}