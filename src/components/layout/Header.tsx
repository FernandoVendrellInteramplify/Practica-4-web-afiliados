import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200/80 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-3"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl font-bold text-white shadow-lg">
            <img src="favicon.ico" alt="" />
          </div>

          <div>
            <p className="text-lg font-black tracking-tight">
              Los Mejores Monitores
            </p>

            <p className="-mt-1 text-xs text-neutral-500">
              Reviews y comparativas
            </p>
          </div>
        </Link>

        {/* Navegación */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="font-medium text-neutral-700 transition hover:text-indigo-600"
          >
            Inicio
          </Link>

          <Link
            href="/monitores"
            className="font-medium text-neutral-700 transition hover:text-indigo-600"
          >
            Monitores
          </Link>

          <Link
            href="/reviews"
            className="font-medium text-neutral-700 transition hover:text-indigo-600"
          >
            Reviews
          </Link>

          <Link
            href="/sobre-nosotros"
            className="font-medium text-neutral-700 transition hover:text-indigo-600"
          >
            Sobre nosotros
          </Link>
        </nav>
      </div>
    </header>
  );
}