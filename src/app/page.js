import Hero from "@/components/sections/Hero";
import { getHeroData } from "@/lib/hero/getHeroData";

export default async function Home() {
  const heroData = await getHeroData();

  return (
    <main>
      {/* Pass the data as a prop */}
      <Hero data={heroData} />
      {/* Other sections... */}
    </main>
  );
}
