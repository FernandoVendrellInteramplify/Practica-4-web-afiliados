"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { MonitorWithBrand } from "@/types/database";

type FeaturedCarouselProps = {
  monitors: MonitorWithBrand[];
};

export default function FeaturedCarousel({
  monitors,
}: FeaturedCarouselProps) {
  const containerRef = useRef<HTMLElement>(null);

  const [emblaRef, emblaApi] =
    useEmblaCarousel({
      loop: true,
      align: "start",
    });

  useEffect(() => {
    if (!emblaApi) return;

    let interval: NodeJS.Timeout;

    const startAutoplay = () => {
      clearInterval(interval);

      interval = setInterval(() => {
        emblaApi.scrollNext();
      }, 5000);
    };

    const stopAutoplay = () => {
      clearInterval(interval);
    };

    startAutoplay();

    emblaApi.on(
      "pointerDown",
      startAutoplay
    );

    emblaApi.on(
      "select",
      startAutoplay
    );

    const node = containerRef.current;

    node?.addEventListener(
      "mouseenter",
      stopAutoplay
    );

    node?.addEventListener(
      "mouseleave",
      startAutoplay
    );

    return () => {
      stopAutoplay();

      emblaApi.off(
        "pointerDown",
        startAutoplay
      );

      emblaApi.off(
        "select",
        startAutoplay
      );

      node?.removeEventListener(
        "mouseenter",
        stopAutoplay
      );

      node?.removeEventListener(
        "mouseleave",
        startAutoplay
      );
    };
  }, [emblaApi]);

  return (
    <section
      ref={containerRef}
      className="mx-auto max-w-7xl px-6 py-12"
    >
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-4xl font-bold text-slate-900">
            Monitores destacados
          </h2>

          <p className="mt-2 text-slate-600">
            Nuestra selección de los
            mejores monitores del
            momento.
          </p>
        </div>

        <div className="hidden gap-3 md:flex">
          <button
            onClick={() =>
              emblaApi?.scrollPrev()
            }
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-slate-100"
          >
            <ChevronLeft size={22} />
          </button>

          <button
            onClick={() =>
              emblaApi?.scrollNext()
            }
            className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-white shadow-sm transition hover:bg-slate-100"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </div>

      <div
        ref={emblaRef}
        className="overflow-hidden"
      >
        <div className="flex">
          {monitors.map((monitor) => (
            <div
              key={monitor.id}
              className="min-w-0 flex-[0_0_100%] px-3 md:flex-[0_0_50%] xl:flex-[0_0_33.333%]"
            >
              <article className="overflow-hidden rounded-3xl bg-white shadow-xl transition hover:-translate-y-1 hover:shadow-2xl">
                <Link
                  href={`/monitores/${monitor.slug}`}
                >
                  <div className="aspect-[16/10] flex items-center justify-center overflow-hidden bg-white p-5">
                    <img
                      src={
                        monitor.image ??
                        "https://picsum.photos/900/600"
                      }
                      alt={`${monitor.name} - Review y análisis`}
                      className="max-h-full max-w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </Link>

                <div className="p-6">
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">
                    <Link
                      href={`/monitores?brand=${monitor.brand_name.toLowerCase()}&panel=&size=&refresh_rate=&sort=score`}
                    >
                      {monitor.brand_name}
                    </Link>
                  </span>

                  <Link href={`/monitores/${monitor.slug}`}>
                    <h3 className="mt-4 line-clamp-2 text-2xl font-bold text-slate-900 transition hover:text-indigo-600">
                      {monitor.name}
                    </h3>
                  </Link>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <Link
                      href={`/monitores?brand=&panel=${monitor.panel?.toString()}&size=&refresh_rate=&sort=score`}
                      className="rounded-lg bg-slate-100 px-3 py-1 text-sm transition hover:bg-indigo-100 hover:text-indigo-700"
                    >
                      {monitor.panel}
                    </Link>

                    <Link
                      href={`/monitores?brand=&panel=&size=&refresh_rate=${monitor.refresh_rate}&sort=score`}
                      className="rounded-lg bg-slate-100 px-3 py-1 text-sm transition hover:bg-indigo-100 hover:text-indigo-700"
                    >
                      {monitor.refresh_rate} Hz
                    </Link>

                    <Link
                      href={`/monitores?brand=&panel=&size=${monitor.size}&refresh_rate=&sort=score`}
                      className="rounded-lg bg-slate-100 px-3 py-1 text-sm transition hover:bg-indigo-100 hover:text-indigo-700"
                    >
                      {monitor.size}"
                    </Link>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">
                        Desde
                      </p>

                      <p className="text-3xl font-bold text-slate-900">
                        {monitor.price} €
                      </p>
                    </div>

                    <div className="rounded-full bg-amber-100 px-4 py-2 font-bold text-amber-700">
                      ⭐{" "}
                      {monitor.score.toFixed(
                        1
                      )}
                    </div>
                  </div>

                  <div className="mt-8 flex gap-3">
                    <Link
                      href={`/monitores/${monitor.slug}`}
                      className="flex-1 rounded-xl border border-slate-300 px-5 py-3 text-center font-semibold transition hover:bg-slate-100"
                    >
                      Review
                    </Link>

                    {monitor.affiliate_url && (
                      <a
                        href={
                          monitor.affiliate_url
                        }
                        target="_blank"
                        rel="nofollow sponsored noopener"
                        className="flex-1 rounded-xl bg-indigo-600 px-5 py-3 text-center font-semibold text-white transition hover:bg-indigo-700"
                      >
                        Comprar
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-4xl font-bold">
        ¿Cómo elegir el mejor monitor?
        </h2>
        <div className="mt-8 space-y-6 leading-8 text-slate-700">
        <p>
        Elegir un monitor depende del uso que vayas a darle...
        </p>
        <p>
        Los jugadores suelen buscar paneles IPS u OLED con 144 Hz o superiores...
        </p>
        <p>
        Si trabajas con fotografía o edición de vídeo...
        </p>
        </div>
      </section>
    </section>
  );
}