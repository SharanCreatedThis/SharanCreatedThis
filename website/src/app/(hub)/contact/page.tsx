import { pageMetadata } from "@/lib/metadata";
import { ArrowUpRight } from "lucide-react";
import { Label } from "@/components/hub/Experience";
import { Prose, ProseFaq, ProseLinks } from "@/components/hub/Prose";
import { profile } from "@/data/portfolio";
import { ID, breadcrumb, faqNode, serialise } from "@/lib/schema/entities";
import { absoluteUrl } from "@/lib/seo";
import { HANGLY_COPY } from "@/lib/stats/hangly";
import { RELEASE } from "@/data/stats.generated";

export const metadata = pageMetadata("contact");

const URL_ = absoluteUrl("/contact");

const FAQS = [
  {
    q: "What kind of work does Sharan take on?",
    a: "AI tools and experiments, video production, photography and desktop apps. Sharan is open to Creative Technologist roles in Dubai.",
  },
  {
    q: "What should I include when reporting a Hangly bug?",
    a: "Your macOS or Windows version, which build you installed, and what you expected to happen. If it involves a charm, name the charm. Screenshots help more than descriptions for anything visual. Pricing and platform questions are answered on the Hangly FAQ.",
  },
  {
    q: "Is Vision free?",
    a: "Yes. Vision is a free Mac app requiring macOS 15 or newer. All face recognition happens on your own machine and nothing is uploaded.",
  },
  {
    q: "How quickly do you reply?",
    a: "Email is the reliable route and is read daily. Instagram and LinkedIn messages are seen less often. For a bug report in Hangly or Vision, email gets it to the person who can actually fix it.",
  },
  {
    q: "Where are you based?",
    a: "India, working with people anywhere. Remote collaboration is normal for the software work and common for the creative work.",
  },
  {
    q: "Can I report a bug or request a feature?",
    a: "Please do. Email is the best route for both. Bug reports are more useful with your macOS or Windows version and, where the charm or the camera is involved, a description of what you expected to happen.",
  },
  {
    q: "Do you take on collaborations rather than commissions?",
    a: "Yes. Some of the work listed on the portfolio came from a conversation rather than a brief. If you have an idea that needs a second set of hands rather than a supplier, that is worth an email.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${URL_}#page`,
      url: URL_,
      name: "Contact Sharan",
      description:
        "Get in touch about a film, a photography shoot, a product build, or a bug in Hangly or Vision.",
      inLanguage: "en-IN",
      isPartOf: { "@id": ID.website },
      about: { "@id": ID.person },
      mainEntity: { "@id": ID.person },
      significantLink: [absoluteUrl("/products/hangly"), absoluteUrl("/products/vision"), absoluteUrl("/portfolio")],
    },
    breadcrumb([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }], URL_),
    faqNode(FAQS, URL_),
  ],
};

export default function Contact() {
  const links = [
    { label: "Email", href: profile.email ? `mailto:${profile.email}` : "" },
    { label: "Instagram", href: profile.instagram },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Behance", href: profile.behance },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialise(schema) }} />
      <section className="page-intro section contact-page">
        <Label>GOOD THINGS START WITH A CONVERSATION</Label>
        <h1>
          Let’s build
          <br />
          something worth
          <br />
          <span className="red">remembering.</span>
        </h1>
        <div className="contact-layout">
          <div>
            <p>
              I’m planning to move to Dubai and looking for Creative Technologist roles
              in AI, film and product design.
            </p>
            <p>Tell me about the team and what you’re building.</p>
            <a className="button button-red" href={`mailto:${profile.email}`}>
              Start a conversation <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="contact-links">
            {links.map((l, i) =>
              l.href ? (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.label === "Email" ? undefined : "_blank"}
                  rel="noreferrer"
                >
                  <span>0{i + 1}</span>
                  <h2>{l.label}</h2>
                  <ArrowUpRight />
                </a>
              ) : (
                <div key={l.label} className="pending-contact">
                  <span>0{i + 1}</span>
                  <h2>{l.label}</h2>
                  <small>Coming soon</small>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <Prose id="about-sharan" heading="About Sharan">
        <p>
          I’m Sharan, a creative technologist and AI creator based in India. I’ve produced documentary
          and brand films across 20+ states. I also built Hangly for macOS and Windows and
          developed Vision, a Mac face recognition project based on Glance.
        </p>
      </Prose>

      <Prose id="what-i-build" heading="What I build">
        <p>
          For a role, please include the location, the brief and the first project you would need me to take on.
        </p>
        <p>
          <strong>Film and photography.</strong> Short films including <em>Lapse</em>, a Malayalam
          short, and trailer work. Documentary. Photography, with a selected portfolio published
          on Behance. Creative direction and brand campaign work, editorial series, and CSR films.
          The categories are listed on the portfolio with the published work linked where it
          exists – some of it is unreleased and is named without a link rather than hidden.
        </p>
        <p>
          <strong>Desktop software.</strong> Native Mac and Windows applications, designed and
          built end to end: the idea, the interface, the code, the artwork, the site and the
          release pipeline. I manage Hangly updates through Sparkle on macOS and Velopack on Windows.
        </p>
      </Prose>

      <Prose id="what-is-hangly" heading="What Hangly is">
        <p>
          Hangly hangs a decorative charm from the top of your screen on a cord, where it sways
          with real pendulum physics. It is click-through everywhere but the charm itself, and it
          never takes keyboard focus – which means it is safe during a meeting, a demo or a screen
          share, unlike a desktop pet that roams.
        </p>
        <p>
          It ships {HANGLY_COPY.exactWithCategories}, takes any image of your own as a
          charm, offers several cord styles and adjustable sizing, and supports multiple charms
          and multi-monitor placement. It is free on macOS 14 or newer and Windows 10 or newer,
          including a native Windows ARM64 build – which almost nothing else in its category
          offers. Both builds are at {RELEASE.macOS.version} and are released together; the Windows build is not
          code-signed yet.
        </p>
        <ProseLinks
          links={[
            { label: "Hangly product page", href: "/products/hangly" },
            { label: "Download Hangly", href: "/download", note: "Mac, Windows x64 and ARM64" },
            { label: "How to install it", href: "/install" },
            { label: "Frequently asked questions", href: "/faq" },
            { label: "How it compares", href: "/compare" },
          ]}
        />
      </Prose>

      <Prose id="what-is-vision" heading="What Vision is">
        <p>
          Vision is face recognition for the Mac with a native notch experience: you look at your
          machine and it recognises you. Everything happens locally. No face data is uploaded, no
          account is required, and nothing about the recognition depends on a server being
          reachable.
        </p>
        <p>
          It needs macOS 15 or newer, is currently at version 1.1, and is free. It is the smaller
          and quieter of the two products, and the documentation covers how it works, what the Mac
          requirements are, and the privacy and security position in more detail.
        </p>
        <ProseLinks
          links={[
            { label: "Vision product page", href: "/products/vision" },
            { label: "Vision documentation", href: "/products/vision/docs" },
            { label: "Release history for both apps", href: "/changelog" },
          ]}
        />
      </Prose>

      <Prose id="collaboration" heading="Working together">
        <p>
          There are four kinds of conversation that tend to be productive, and it helps to say
          which one you are starting.
        </p>
        <ul>
          <li>
            <strong>A commission.</strong> A film, a documentary, a campaign, a shoot, or a
            product build with a defined scope. Email with what it is, roughly when, and roughly
            what it is worth to you – the last part saves everyone a round trip.
          </li>
          <li>
            <strong>A collaboration.</strong> An idea that needs a second person rather than a
            supplier. Some of the portfolio started this way.
          </li>
          <li>
            <strong>Software.</strong> A bug, a feature request, or a question about Hangly or
            Vision. Email reaches the person who wrote it, which is the whole advantage of an
            independent app.
          </li>
          <li>
            <strong>Press and writing.</strong> If you are covering either app, everything
            published on this site is quotable, and the statistics and changelog pages carry
            specifications rather than marketing copy.
          </li>
        </ul>
        <p>
          Email is the reliable route and is read daily. Instagram, LinkedIn and Behance are all
          live and all checked less often.
        </p>
      </Prose>

      <ProseFaq id="contact-faq" faqs={FAQS} />

      <Prose id="contact-elsewhere" heading="Elsewhere on this site">
        <ProseLinks
          links={[
            { label: "Selected work", href: "/portfolio", note: "films, photography, creative direction" },
            { label: "Both products", href: "/products" },
            { label: "The story so far", href: "/about" },
            { label: "GitHub", href: "https://github.com/SharanCreatedThis", note: "open repositories" },
          ]}
        />
      </Prose>

      <div className="contact-signoff">
        MADE OF CURIOSITY. <span>BASED IN INDIA. CREATING EVERYWHERE.</span>
      </div>
    </>
  );
}
