import { pageMetadata } from "@/lib/metadata";
import { Label, Work, ContactCTA } from "@/components/hub/Experience";
import { PortfolioJsonLd } from "@/components/JsonLd";
import { Prose, ProseLinks } from "@/components/hub/Prose";
import { profile, projects } from "@/data/portfolio";
import { ID, breadcrumb, serialise } from "@/lib/schema/entities";
import { HANGLY_STATS } from "@/lib/stats/hangly";
import { absoluteUrl } from "@/lib/seo";

export const metadata = pageMetadata("portfolio");

const URL_ = absoluteUrl("/portfolio");

/**
 * The page's own schema, alongside PortfolioJsonLd which describes each work.
 *
 * CollectionPage rather than WebPage, because that is what this is: a list of
 * creative works with a person at the centre of it. `mainEntity` points at the
 * person rather than the list, since the question an answer engine is trying
 * to settle here is who made these, not how many there are.
 */
const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${URL_}#page`,
      url: URL_,
      name: "Selected work by Sharan",
      description:
        "Short films, documentary, photography, creative direction, brand campaigns and desktop software by Sharan.",
      inLanguage: "en-IN",
      isPartOf: { "@id": ID.website },
      about: { "@id": ID.person },
      mainEntity: { "@id": ID.person },
      creator: { "@id": ID.person },
      publisher: { "@id": ID.organization },
      significantLink: [absoluteUrl("/products/hangly"), absoluteUrl("/products/vision")],
    },
    breadcrumb([{ name: "Home", path: "/" }, { name: "Portfolio", path: "/portfolio" }], URL_),
  ],
};

export default function Portfolio() {
  const published = projects.filter((p) => p.url);
  const unreleased = projects.filter((p) => !p.url);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialise(schema) }} />
      <PortfolioJsonLd
        works={projects.map((project) => ({
          ...project,
          // Empty strings are how unpublished work is recorded in the data;
          // the schema wants the field absent rather than blank.
          url: project.url || undefined,
          image: project.image || undefined,
        }))}
      />
      <div className="page-intro section">
        <Label>THE PORTFOLIO</Label>
        <h1>
          A point of view.
          <br />
          <span className="muted">In every frame.</span>
        </h1>
        <p>
          I shoot and edit films, build desktop apps and experiment with on-device AI.
          Start with Stone Portraits, Hangly and Vision.
        </p>
        <Work filterable />
      </div>

      <Prose id="the-practice" heading="Three places to start">
        <p>On a film, I listen for the right moment to cut. In Hangly, I watch how a charm
          settles after a nudge. In Vision, I’m interested in the moment a person knows
          the camera has recognised them.</p>
        <ProseLinks links={[
          { label: "Vision · On-device face recognition", href: "/products/vision/docs" },
          { label: "Hangly · Desktop app for macOS and Windows", href: "/products/hangly" },
          { label: "Stone Portraits · Shot and edited in Chennai", href: "https://www.linkedin.com/feed/update/urn:li:activity:7372579304813056000/" },
        ]} />
        <p>{published.length} of these {projects.length} projects have public links.
          The other {unreleased.length} are listed for context.</p>
      </Prose>

      <Prose id="film" heading="Film and videography">
        <p>
          <em>Lapse</em> is a Malayalam short film and the most complete piece of narrative work
          here. <em>Shaivi Chavann</em> is trailer work. <em>Stone Portraits</em> is documentary.
          <em> Three Heart School</em> is a CSR film, and <em>Design District</em> is creative
          direction for film.
        </p>
        <p>
          At StoneX Global, I took films from the first location visit to the final colour grade.
          For <em>Stone Portraits</em>, I directed across six cities. In Chennai, I shot and
          edited the film at Cholamandal Artists’ Village, pairing interviews with details
          of the artists’ work.
        </p>
      </Prose>

      <Prose id="photography" heading="Photography">
        <p>
          My photography work centres on portraits. I’ve put together a selection on Behance.
        </p>
        <ProseLinks
          links={[
            { label: "Photography portfolio on Behance", href: "https://www.behance.net/gallery/162912025/Photography-Portfolio" },
            { label: "Behance profile", href: profile.behance },
            { label: "Instagram", href: profile.instagram, note: "current work" },
          ]}
        />
      </Prose>

      <Prose id="creative-direction" heading="Creative direction and brand work">
        <p>
          I led production for <em>Mastery Season 2</em> across Delhi, Mumbai, Bengaluru
          and Ahmedabad. My editorial work includes a <em>Wallpaper*</em> collaboration.
          The Celebrating Mastery card above links to my film featuring Kathak performer Rashmi Uppal.
        </p>
      </Prose>

      <Prose id="product-development" heading="Product and app development">
        <p>
          I designed and built Hangly for macOS and Windows. It has reached {HANGLY_STATS.installCount} installs.
          The first design problem was getting the movement right. The next was making
          sure the charm could sit over a window without getting in the way of a click.
        </p>
        <p>
          <strong>Vision</strong> is my experiment with on-device face recognition for Mac,
          adapted from Glance. Apple Vision detects the face and a Core ML model produces
          a representation for local matching. The guide documents what works and which
          features are still experimental.
        </p>
        <ProseLinks
          links={[
            { label: "Hangly", href: "/products/hangly", note: "macOS and Windows, free" },
            { label: "Vision", href: "/products/vision", note: "macOS, on-device AI" },
            { label: "Both products", href: "/products" },
            { label: "Download", href: "/download" },
            { label: "Release history", href: "/changelog" },
            { label: "GitHub", href: "https://github.com/SharanCreatedThis", note: "public repositories" },
          ]}
        />
      </Prose>

      <Prose id="case-studies" heading="Behind the releases">
        <p>
          <strong>Choosing the right Windows build.</strong> A browser on a Windows ARM laptop
          can report x64. I use browser hints to suggest a download and keep both builds
          visible so people can pick the version that fits their machine.
        </p>
        <p>
          <strong>Keeping release notes in sync.</strong> The website builds its changelog
          from the update feeds. One release entry supplies both the app and its website.
        </p>
        <ProseLinks
          links={[
            { label: "The Windows download decision", href: "/download/windows" },
            { label: "The generated changelog", href: "/changelog" },
            { label: "Compare Hangly with other desktop apps", href: "/compare" },
          ]}
        />
      </Prose>

      <Prose id="work-together" heading="Working together">
        <p>
          If your team needs a creative technologist
          who can build AI tools and take a film from brief to final cut, I’d like to hear
          what you’re making.
        </p>
        <ProseLinks
          links={[
            { label: "Get in touch", href: "/contact" },
            { label: "The story so far", href: "/about" },
            { label: "LinkedIn", href: profile.linkedin },
          ]}
        />
      </Prose>

      <ContactCTA />
    </>
  );
}
