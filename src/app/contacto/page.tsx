import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  Clock3,
  Send,
  MessageSquare,
  HelpCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Ponte en contacto con Los Mejores Monitores.",
};

export default function ContactPage() {
  return (
    <main className="bg-slate-50">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-sky-600 to-cyan-500" />

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.18),transparent_35%)]" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 text-center text-white">
          <span className="rounded-full bg-white/15 px-5 py-2 text-sm font-semibold backdrop-blur">
            Estamos aquí para ayudarte
          </span>

          <h1 className="mt-8 text-5xl font-black md:text-7xl">
            Contacto
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-100">
            ¿Tienes alguna duda, sugerencia o quieres colaborar con
            nosotros? Estaremos encantados de escucharte.
          </p>
        </div>
      </section>

      {/* CONTACTO */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[420px_1fr]">
          {/* INFORMACIÓN */}
          <div className="space-y-6">
            <div className="rounded-3xl bg-white p-8 shadow-sm border border-slate-200">
              <h2 className="text-2xl font-black text-slate-900">
                Información de contacto
              </h2>

              <div className="mt-8 space-y-7">
                <div className="flex gap-4">
                  <Mail className="h-7 w-7 text-indigo-600 shrink-0" />

                  <div>
                    <p className="font-semibold">
                      Correo electrónico
                    </p>

                    <p className="text-slate-600">
                      contacto@losmejoresmonitores.es
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="h-7 w-7 text-indigo-600 shrink-0" />

                  <div>
                    <p className="font-semibold">
                      Teléfono
                    </p>

                    <p className="text-slate-600">
                      +34 912 345 678
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <MapPin className="h-7 w-7 text-indigo-600 shrink-0" />

                  <div>
                    <p className="font-semibold">
                      Dirección
                    </p>

                    <p className="text-slate-600">
                      Calle Tecnología 42
                      <br />
                      28001 Madrid
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Clock3 className="h-7 w-7 text-indigo-600 shrink-0" />

                  <div>
                    <p className="font-semibold">
                      Horario
                    </p>

                    <p className="text-slate-600">
                      Lunes a Viernes
                      <br />
                      09:00 - 18:00
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-gradient-to-br from-indigo-600 to-sky-600 p-8 text-white">
              <MessageSquare className="mb-5 h-10 w-10" />

              <h3 className="text-2xl font-bold">
                Respondemos rápido
              </h3>

              <p className="mt-4 leading-8 text-indigo-100">
                Intentamos responder todos los correos en menos de
                24 horas laborables.
              </p>
            </div>
          </div>

          {/* FORMULARIO */}
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-3xl font-black text-slate-900">
              Envíanos un mensaje
            </h2>

            <p className="mt-3 text-slate-600">
              Completa el formulario y nos pondremos en contacto
              contigo lo antes posible.
            </p>

            <form className="mt-10 space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div>
                  <label className="mb-2 block font-medium">
                    Nombre
                  </label>

                  <input
                    type="text"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-600"
                    placeholder="Tu nombre"
                  />
                </div>

                <div>
                  <label className="mb-2 block font-medium">
                    Email
                  </label>

                  <input
                    type="email"
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-600"
                    placeholder="correo@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Asunto
                </label>

                <input
                  type="text"
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-600"
                  placeholder="¿Sobre qué quieres hablar?"
                />
              </div>

              <div>
                <label className="mb-2 block font-medium">
                  Mensaje
                </label>

                <textarea
                  rows={7}
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-indigo-600"
                  placeholder="Escribe aquí tu mensaje..."
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-3 rounded-xl bg-indigo-600 px-8 py-4 font-semibold text-white transition hover:bg-indigo-700"
              >
                <Send size={18} />
                Enviar mensaje
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-slate-900 py-24 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <HelpCircle className="mx-auto h-14 w-14 text-indigo-400" />

            <h2 className="mt-6 text-4xl font-black">
              Preguntas frecuentes
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-700 bg-slate-800/40 p-7">
              <h3 className="text-xl font-bold">
                ¿Aceptáis colaboraciones?
              </h3>

              <p className="mt-4 leading-8 text-slate-300">
                Sí. Puedes escribirnos para propuestas de
                colaboración relacionadas con tecnología y
                monitores.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-800/40 p-7">
              <h3 className="text-xl font-bold">
                ¿Probáis todos los productos?
              </h3>

              <p className="mt-4 leading-8 text-slate-300">
                Siempre que es posible analizamos información
                propia y de usuarios para ofrecer una valoración
                objetiva.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-700 bg-slate-800/40 p-7">
              <h3 className="text-xl font-bold">
                ¿Cómo funciona la afiliación?
              </h3>

              <p className="mt-4 leading-8 text-slate-300">
                Algunos enlaces generan una pequeña comisión sin
                coste adicional para el comprador.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}