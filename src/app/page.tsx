import Hero from "@/components/home/Hero";
import FeaturedCarousel from "@/components/home/FeaturedCarousel";
import { getFeaturedMonitors } from "@/lib/repositories/monitor.repository";

export default function HomePage() {
  const monitors = getFeaturedMonitors();

  return (
    <>
      <Hero featuredMonitor={monitors[0]} />

      <div id="destacados">
        <FeaturedCarousel monitors={monitors} />
      </div>
    </>
  );
}