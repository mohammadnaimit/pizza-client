import { Categories } from "@/components/home/categories";
import { Cta } from "@/components/home/cta";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { LocalPies } from "@/components/home/local-pies";
import { MenuPreview } from "@/components/home/menu-preview";
import { Steps } from "@/components/home/steps";

export default function Home() {
  return (
    <main>
      <Hero/>
      <Features />
      <MenuPreview />
      <Categories />
      <LocalPies/>
      <Steps/>
      <Cta/>
    </main>
  );
}
