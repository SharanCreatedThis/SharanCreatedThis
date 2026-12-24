import { pageMetadata } from "@/lib/metadata";
import { BrandMark } from "@/components/BrandMark";
import {
  Hero,
  Worlds,
  Numbers,
  Journey,
  Work,
  ProductShowcase,
  ContactCTA,
} from "@/components/hub/Experience";

export const metadata = pageMetadata("home");
export default function Home() {
  return (
    <div className="home-editorial">
      <link rel="preload" as="image" href="/portfolio/sharan-white-suit.webp" fetchPriority="high" />
      <Hero />
      <section className="home-introduction" aria-label="Creative philosophy">
        <span className="home-intro-mark" aria-hidden="true">
          <BrandMark />
        </span>
        <p>
          Creative Technologist.
          <br />
          <span>AI Creator.</span>
        </p>
        <div>
          I build AI tools and make films.
          <br />From Stone Portraits to Hangly and Vision.
        </div>
      </section>
      <Worlds />
      <Numbers />
      <Journey />
      <Work />
      <ProductShowcase />
      <ContactCTA />
    </div>
  );
}
