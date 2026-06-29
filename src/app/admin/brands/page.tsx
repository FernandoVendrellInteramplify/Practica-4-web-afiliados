import {
  createBrand,
  deleteBrand,
} from "@/actions/brand.actions";

import {
  getAllBrands,
} from "@/lib/repositories/brand.repository";

export default function BrandsPage() {
  const brands = getAllBrands();

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-6 text-3xl font-bold text-slate-900">
        Marcas
      </h1>

      {/* CREATE */}
      <form
        action={createBrand}
        className="mb-10 flex gap-3"
      >
        <input
          name="name"
          placeholder="LG"
          required
          className="flex-1 rounded-xl border border-slate-300 p-3"
        />

        <input
          name="slug"
          placeholder="lg"
          required
          className="flex-1 rounded-xl border border-slate-300 p-3"
        />

        <button
          type="submit"
          className="rounded-xl bg-indigo-600 px-5 font-semibold text-white hover:bg-indigo-700"
        >
          Crear
        </button>
      </form>

      {/* LIST */}
      <div className="space-y-3">
        {brands.map((brand) => (
          <div
            key={brand.id}
            className="flex items-center justify-between rounded-2xl border bg-white p-4 shadow-sm"
          >
            <div>
              <p className="font-semibold text-slate-900">
                {brand.name}
              </p>

              <p className="text-sm text-slate-500">
                {brand.slug}
              </p>
            </div>

            <form action={deleteBrand}>
              <input
                type="hidden"
                name="id"
                value={brand.id}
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
    </main>
  );
}