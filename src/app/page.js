import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[var(--theme-bg)]">
      <Navbar />
      <Hero />
    </main>
  );
}