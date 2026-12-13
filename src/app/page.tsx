import { Categories } from "@/components/home/categories";
import { Cta } from "@/components/home/cta";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { LocalPies } from "@/components/home/local-pies";
import { MenuPreview } from "@/components/home/menu-preview";
import { Reveal } from "@/components/home/reveal";
import { Steps } from "@/components/home/steps";

export default function Home() {
  return (
    <main>
      <Hero />
      <Reveal>
        <Features />
      </Reveal>
      <Reveal>
        <MenuPreview />
      </Reveal>
      <Reveal>
        <Categories />
      </Reveal>
      <Reveal>
        <LocalPies />
      </Reveal>
      <Reveal>
        <Steps />
      </Reveal>
      <Reveal>
        <Cta />
      </Reveal>
    </main>
  );
}
