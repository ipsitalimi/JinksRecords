import { createFileRoute, Outlet } from "@tanstack/react-router";
import { BagProvider } from "@/lib/bag";
import Nav from "@/components/site/Nav";
import Footer from "@/components/site/Footer";
import VinylLoader from "@/components/site/VinylLoader";

export const Route = createFileRoute("/_site")({
  component: SiteLayout,
});

function SiteLayout() {
  return (
    <BagProvider>
      <VinylLoader />
      <div className="flex min-h-screen flex-col">
        <Nav />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <div className="pointer-events-none fixed inset-0 z-[95] grain-overlay" aria-hidden />
    </BagProvider>
  );
}