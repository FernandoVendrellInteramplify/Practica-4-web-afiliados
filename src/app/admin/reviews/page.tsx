import Link from "next/link";
import MonitorSelector from "@/components/admin/MonitorSelector";

import {
  getAllMonitors,getReviewsByMonitorId,
} from "@/lib/repositories/monitor.repository";

import {
  createReview,
  deleteReview,
} from "@/actions/review.actions";

type Props = {
  searchParams: Promise<{
    monitor?: string;
  }>;
};

export default async function AdminReviewsPage({
  searchParams,
}: Props) {
  const { monitor } = await searchParams;

  const monitors = getAllMonitors();

  const selectedMonitorId = Number(
    monitor ?? monitors[0]?.id ?? 0
  );

  const reviews =
    selectedMonitorId > 0
      ? getReviewsByMonitorId(selectedMonitorId)
      : [];

  return (
    <main className="mx-auto max-w-6xl p-8">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">
            Gestión de Reviews
          </h1>

          <p className="mt-2 text-slate-600">
            Crea y elimina reviews de los monitores.
          </p>
        </div>

        <Link
          href="/admin"
          className="rounded-xl border px-5 py-3 hover:bg-slate-100"
        >
          Volver
        </Link>
      </div>

      {/* Selector */}
      <div className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-xl font-semibold">
          Seleccionar monitor
        </h2>

        <MonitorSelector
        monitors={monitors}
        selected={selectedMonitorId}
        />
      </div>

      {selectedMonitorId > 0 && (
        <>
          {/* Crear */}
          <section className="mb-10 rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold">
              Nueva review
            </h2>

            <form
              action={createReview}
              className="space-y-5"
            >
              <input
                type="hidden"
                name="monitor_id"
                value={selectedMonitorId}
              />

              <div>
                <label className="mb-2 block font-medium">
                  Pros
                </label>

                <textarea
                  name="pros"
                  rows={3}
                  className="w-full rounded-xl border border-slate-300 p-3"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Contras
                </label>

                <textarea
                  name="cons"
                  rows={3}
                  className="w-full rounded-xl border border-slate-300 p-3"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Contenido
                </label>

                <textarea
                  required
                  name="content"
                  rows={10}
                  className="w-full rounded-xl border border-slate-300 p-3"
                />
              </div>

              <button
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
              >
                Crear review
              </button>
            </form>
          </section>

          {/* Lista */}
          <section className="rounded-2xl border bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-2xl font-bold">
              Reviews existentes
            </h2>

            {reviews.length === 0 ? (
              <p className="text-slate-500">
                Este monitor todavía no tiene reviews.
              </p>
            ) : (
              <div className="space-y-6">
                {reviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-xl border border-slate-200 p-6"
                  >
                    <div className="grid gap-6 lg:grid-cols-[1fr_auto]">
                      <div className="space-y-5">
                        <div>
                          <h3 className="mb-2 font-bold text-green-700">
                            Pros
                          </h3>

                          <p className="whitespace-pre-wrap text-slate-700">
                            {review.pros}
                          </p>
                        </div>

                        <div>
                          <h3 className="mb-2 font-bold text-red-700">
                            Contras
                          </h3>

                          <p className="whitespace-pre-wrap text-slate-700">
                            {review.cons}
                          </p>
                        </div>

                        <div>
                          <h3 className="mb-2 font-bold">
                            Contenido
                          </h3>

                          <p className="whitespace-pre-wrap leading-7 text-slate-700">
                            {review.content}
                          </p>
                        </div>

                        <p className="text-sm text-slate-500">
                          {review.created_at}
                        </p>
                      </div>

                      <form action={deleteReview}>
                        <input
                          type="hidden"
                          name="id"
                          value={review.id}
                        />

                        <input
                          type="hidden"
                          name="monitor_id"
                          value={selectedMonitorId}
                        />

                        <button
                          className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700"
                        >
                          Eliminar
                        </button>
                      </form>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </>
      )}
    </main>
  );
}