import { redirect } from "next/navigation";
import { cookies } from "next/headers";

import { login } from "@/actions/auth.actions";

export default async function LoginPage() {
  const cookieStore = await cookies();
  const session = cookieStore.get("session");

  if (session) {
    redirect("/admin");
  }

  async function loginAction(formData: FormData) {
    "use server";

    const email = formData.get("email");
    const password = formData.get("password");

    if (
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      throw new Error("Datos inválidos");
    }

    await login(email, password);

    redirect("/admin");
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-md rounded-lg border p-6 shadow-sm">
        <h1 className="text-2xl font-bold mb-6">
          Iniciar sesión
        </h1>

        <form action={loginAction} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium"
            >
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              required
              className="w-full rounded border px-3 py-2"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium"
            >
              Contraseña
            </label>

            <input
              id="password"
              name="password"
              type="password"
              required
              className="w-full rounded border px-3 py-2"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded px-4 py-2 font-medium border cursor-pointer"
          >
            Entrar
          </button>
        </form>
      </div>
    </main>
  );
}