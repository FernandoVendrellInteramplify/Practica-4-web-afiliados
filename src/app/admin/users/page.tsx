import { redirect } from "next/navigation";
import { getCurrentUser } from "@/actions/auth.actions";

import {
  createUser,
  deleteUser,
} from "@/actions/user.actions";

import {
  getAllUsers,
} from "@/lib/repositories/user.repository";

export default async function UsersPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  if (user.role !== "admin") {
    redirect("/admin");
  }
  const users = getAllUsers();

  return (
    <main className="mx-auto max-w-6xl p-6">
      <div className="mb-10">
        <h1 className="text-3xl font-bold">
          Gestión de usuarios
        </h1>

        <p className="mt-2 text-slate-600">
          Solo los administradores pueden acceder a esta página.
        </p>
      </div>

      <div className="grid gap-10 lg:grid-cols-[380px_1fr]">
        {/* Crear usuario */}
        <section className="rounded-2xl border bg-white p-6 shadow-sm">
          <h2 className="mb-6 text-xl font-bold">
            Nuevo usuario
          </h2>

          <form
            action={createUser}
            className="space-y-4"
          >
            <input
              name="name"
              required
              placeholder="Nombre"
              className="w-full rounded-xl border p-3"
            />

            <input
              name="email"
              type="email"
              required
              placeholder="correo@email.com"
              className="w-full rounded-xl border p-3"
            />

            <input
              name="password"
              type="password"
              required
              placeholder="Contraseña"
              className="w-full rounded-xl border p-3"
            />

            <select
              name="role"
              defaultValue="editor"
              className="w-full rounded-xl border p-3"
            >
              <option value="editor">
                Editor
              </option>

              <option value="admin">
                Administrador
              </option>
            </select>

            <button
              type="submit"
              className="w-full rounded-xl bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              Crear usuario
            </button>
          </form>
        </section>

        {/* Lista */}
        <section>
          <h2 className="mb-6 text-xl font-bold">
            Usuarios
          </h2>

          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="flex items-center justify-between rounded-2xl border bg-white p-5 shadow-sm"
              >
                <div>
                  <p className="font-semibold">
                    {user.name}
                  </p>

                  <p className="text-sm text-slate-500">
                    {user.email}
                  </p>

                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                      user.role === "admin"
                        ? "bg-red-100 text-red-700"
                        : "bg-blue-100 text-blue-700"
                    }`}
                  >
                    {user.role}
                  </span>
                </div>

                <form action={deleteUser}>
                  <input
                    type="hidden"
                    name="id"
                    value={user.id}
                  />

                  <button
                    type="submit"
                    className="rounded-lg bg-red-600 px-4 py-2 text-white transition hover:bg-red-700"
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