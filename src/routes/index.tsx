import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { MenuSection } from "@/components/site/Menu";
import { Space } from "@/components/site/Space";
import { FindUs } from "@/components/site/FindUs";
import { Footer } from "@/components/site/Footer";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "333 HOUSE — Coffee" },
      {
        name: "description",
        content:
          "333 HOUSE (TRIPLETHREE.HOUSE) — an alternative monochrome cafe in Sidoarjo. Coffee, tea, snacks and a quiet space. Open everyday 07:00–23:00.",
      },
      { property: "og:title", content: "333 HOUSE — Coffee" },
      {
        property: "og:description",
        content:
          "Brutalist monochrome cafe in Sidoarjo. Coffee, tea, snacks and a chill space. Open everyday 07:00–23:00.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "333 HOUSE — Coffee, Tea, Space & Chill" },
      {
        name: "twitter:description",
        content: "Brutalist monochrome cafe in Sidoarjo. Open everyday 07:00–23:00.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <MenuSection />
      <Space />
      <FindUs />
      <Footer />
    </main>
  );
}
