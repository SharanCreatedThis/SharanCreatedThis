import { pageMetadata } from "@/lib/metadata";
import { BrandMark } from "@/components/BrandMark";
import {
  Label,
  Reveal,
  Journey,
  Numbers,
  ContactCTA,
} from "@/components/hub/Experience";
export const metadata = pageMetadata("about");
export default function About() {
  return (
    <>
      <section className="page-intro section about-intro">
        <div>
          <Label>THE PERSON BEHIND THE PIXELS</Label>
          <h1>
            I’m Sharan.
            <br />I make tools
            <br />
            <span className="red">and films.</span>
          </h1>
          <p>
            Creative Technologist &amp; AI Creator.
            <br />Based in India and planning a move to Dubai.
          </p>
        </div>
        <figure className="about-portrait">
          <div className="about-portrait-image">
            <img
              src="/portfolio/sharan-about.webp"
              alt="Portrait of Sharan, filmmaker and creative technologist"
              width={1400}
              height={2102}
            />
          </div>
          <figcaption>
            <span>
              Sharan<span className="portrait-role">Creator &amp; builder</span>
            </span>
            <span className="portrait-signature" aria-hidden="true">
              <BrandMark />
            </span>
          </figcaption>
        </figure>
      </section>
      <section className="section about-story">
        <Label>01 / WHO I AM</Label>
        <Reveal>
          <h2>
            I make films.
            <br />I also build <span className="red">AI tools.</span>
          </h2>
          <p>
            In Chennai, I filmed artists at Cholamandal Artists’ Village for Stone Portraits.
            In the edit, their voices set the pace. I bring that ear for timing to software,
            right down to the swing of a charm in Hangly.
          </p>
        </Reveal>
      </section>
      <section className="section about-story">
        <Label>02 / WHY I CREATE</Label>
        <Reveal>
          <h2>
            Some stories need a camera.
            <br />
            <span className="muted">Others need code.</span>
          </h2>
          <p>
            One of my AI experiments is Vision, a Mac project adapted from Glance.
            I wanted to see how a face scan could feel natural while the recognition
            runs on the device. The interface shows when the camera is looking for a face.
          </p>
        </Reveal>
      </section>
      <Journey />
      <Numbers />
      <section className="section philosophy">
        <Label>04 / CREATIVE PHILOSOPHY</Label>
        {[
          "Start with curiosity.",
          "Make it feel human.",
          "Care about the details.",
          "Keep becoming.",
        ].map((s, i) => (
          <Reveal key={s}>
            <span>0{i + 1}</span>
            <h2>{s}</h2>
            <span className="red">+</span>
          </Reveal>
        ))}
      </section>
      <section className="section about-story">
        <Label>05 / WHAT COMES NEXT</Label>
        <Reveal>
          <h2>
            An entire creative universe.
            <br />
            <span className="muted">One idea at a time.</span>
          </h2>
          <p>
            More stories. More experiments. More software. Hangly and Vision are
            part of a growing practice that moves freely between creating and
            building.
          </p>
        </Reveal>
      </section>
      <ContactCTA />
    </>
  );
}
