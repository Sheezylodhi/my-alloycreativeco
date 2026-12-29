import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AlloyUniverse from "@/components/AlloyUniverse";
import InsideAlloy from "@/components/InsideAlloy";
import AlloyApproach from "@/components/AlloyApproach";
import SelectedWork from "@/components/SelectedWork";

export default function Home() {
  return (
    <main className="min-h-screen w-full overflow-x-clip bg-[var(--theme-bg)]">
      <Navbar />
      <Hero />
       <AlloyUniverse />
       <InsideAlloy />
       <AlloyApproach />
       <SelectedWork />
    </main>
  );
}