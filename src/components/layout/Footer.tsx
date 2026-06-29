import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-6 py-14">

        {/* INFO PRINCIPAL */}
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          
          {/* Marca */}
          <div className="max-w-md">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 font-bold text-white">
                M
              </div>

              <h2 className="font-bold text-white">
                Los Mejores Monitores
              </h2>
            </div>
          </div>

          {/* Información legal */}
          <div className="flex gap-3 text-sm">

            <Link href="/contacto" className="hover:text-white">
              Contacto
            </Link>

            <Link href="/politica-privacidad" className="hover:text-white">
              Política de privacidad
            </Link>

            <Link href="/aviso-legal" className="hover:text-white">
              Aviso legal
            </Link>
          </div>
        </div>

        {/* DIVISOR */}
        <div className="my-10 h-px bg-slate-800" />

        {/* FOOTER BOTTOM */}
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 md:flex-row">
          
          <p>
            © {new Date().getFullYear()} Los Mejores Monitores. Todos los derechos reservados.
          </p>

          <p className="max-w-xl text-center md:text-right">
            Algunos enlaces son de afiliado. Si compras a través de ellos,
            podemos recibir una comisión sin coste adicional para ti.
          </p>
        </div>
      </div>
    </footer>
  );
}