import Link from "next/link";
import {
  Monitor,
  Tags,
  Star,
  Users,
  LogOut,
} from "lucide-react";

import { logout } from "@/actions/auth.actions";
import { getCurrentUser } from "@/actions/auth.actions";

export default async function AdminPage() {
  const user = await getCurrentUser();

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-black">
            Panel de Administración
          </h1>

          <p className="mt-2 text-slate-600">
            Bienvenido {user?.name}
          </p>
        </div>

        <form action={logout}>
          <button
            className="flex items-center gap-2 rounded-xl border border-slate-300 px-5 py-3 transition hover:bg-slate-100"
          >
            <LogOut size={18} />
            Cerrar sesión
          </button>
        </form>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <Link
          href="/admin/brands"
          className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
        >
          <Tags
            size={40}
            className="mb-4 text-indigo-600"
          />

          <h2 className="text-2xl font-bold">
            Marcas
          </h2>

          <p className="mt-2 text-slate-600">
            Crear y editar marcas.
          </p>
        </Link>

        <Link
          href="/admin/monitors"
          className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
        >
          <Monitor
            size={40}
            className="mb-4 text-indigo-600"
          />

          <h2 className="text-2xl font-bold">
            Monitores
          </h2>

          <p className="mt-2 text-slate-600">
            Gestionar el catálogo.
          </p>
        </Link>

        <Link
          href="/admin/reviews"
          className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
        >
          <Star
            size={40}
            className="mb-4 text-indigo-600"
          />

          <h2 className="text-2xl font-bold">
            Reviews
          </h2>

          <p className="mt-2 text-slate-600">
            Crear y editar reviews.
          </p>
        </Link>

        {user?.role === "admin" && (
          <Link
            href="/admin/users"
            className="rounded-3xl border bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <Users
              size={40}
              className="mb-4 text-indigo-600"
            />

            <h2 className="text-2xl font-bold">
              Usuarios
            </h2>

            <p className="mt-2 text-slate-600">
              Administrar usuarios y permisos.
            </p>
          </Link>
        )}
      </div>
    </main>
  );
}