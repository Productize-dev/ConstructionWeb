import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { PageCta, PageIntro } from "@/components/site/page-intro";
import { communities } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Communities | J&L Construction",
  description:
    "J&L Construction plans and builds residential communities across the North Carolina Piedmont Triad, including Hidden Woods Village and Brookberry Farm.",
};

const work = [
  {
    title: "Site and infrastructure",
    body: "Roads, utilities, drainage, and the sequence of the site are planned before the first house is released. The community has to work as a whole, not as a row of unrelated lots.",
  },
  {
    title: "Lot and home planning",
    body: "We coordinate lot layout with the homes that will sit on them — setbacks, driveways, and how each house meets the street — so the neighborhood reads as one project.",
  },
  {
    title: "Construction through closeout",
    body: "The same crew standards used on a single custom home apply here: schedule, inspections, and a walkthrough before a buyer moves in. Spec homes and custom builds in a J&L community are both supported.",
  },
];

const phases = [
  {
    step: "01",
    title: "Land and program",
    body: "We start with the property, the number of homes, and the price range the community has to hit.",
  },
  {
    step: "02",
    title: "Infrastructure",
    body: "Civil work, utilities, and access are sequenced so vertical construction is not waiting on the site.",
  },
  {
    step: "03",
    title: "Vertical construction",
    body: "Homes are released in a controlled order. Each one is built to the plans, not adjusted in the field without a decision.",
  },
  {
    step: "04",
    title: "Turnover",
    body: "Punch, walkthrough, and a clear handoff. The last house is held to the same standard as the first.",
  },
];

export default function ResidentialDevelopmentPage() {
  return (
    <main>
      <Nav />
      <PageIntro
        eyebrow="Communities"
        title="Communities built as one project, not a stack of houses."
        lede="J&L plans and builds residential communities across the Piedmont Triad. Hidden Woods Village is the reference: infrastructure, lots, and homes delivered with the same communication we use on a single custom build. Spec homes, custom homes in a J&L development, and work with other builders on our sites are all on the table."
      />

      <section className="bg-paper">
        <div className="container grid grid-cols-1 items-center gap-10 py-16 lg:grid-cols-2 lg:py-24">
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden bg-offwhite">
              <Image
                src="/images/hero-hidden-woods.jpg"
                alt="Hidden Woods Village site developed by J&L Construction"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-pink uppercase">
              Featured community
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-navy">
              Hidden Woods Village
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              Development work fails when the site and the houses are treated
              as separate jobs. We keep both under one general contractor so
              grading, utilities, and the homes stay on one schedule.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              Four finished homes on Timber Hill Court — 211, 223, 224, and
              229 — with construction videos and photography of each house.
            </p>
            <div className="mt-6">
              <Button asChild variant="primary">
                <Link href="/portfolio/hidden-woods">View the community</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-offwhite">
        <div className="container py-16 md:py-20">
          <Reveal>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-pink uppercase">
              Communities
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold text-navy">
              Named communities across the Triad
            </h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-ink-soft">
              Full community names and the work tied to each one. Start with
              Hidden Woods Village, or browse all projects.
            </p>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {communities.map((community, index) => (
              <Reveal key={community.name} delay={index * 60}>
                <Link
                  href={community.href}
                  className="group grid grid-cols-1 overflow-hidden border border-line bg-paper transition-colors hover:border-navy sm:grid-cols-5"
                >
                  <div className="relative aspect-[4/3] sm:col-span-2 sm:aspect-auto sm:min-h-[160px]">
                    <Image
                      src={community.src}
                      alt={`${community.name}, ${community.place}`}
                      fill
                      sizes="(min-width: 640px) 20vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-5 sm:col-span-3 sm:p-6">
                    <h3 className="text-lg font-semibold text-navy">
                      {community.name}
                    </h3>
                    <p className="mt-1 text-[12px] tracking-wide text-ink-soft uppercase">
                      {community.place}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                      {community.note}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-sm text-ink-soft">
            Looking for a single home outside a community?{" "}
            <Link
              href="/residential/construction"
              className="font-medium text-navy hover:text-pink"
            >
              See Homes
            </Link>{" "}
            or{" "}
            <Link
              href="/portfolio"
              className="font-medium text-navy hover:text-pink"
            >
              all projects
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container grid grid-cols-1 gap-10 py-16 md:grid-cols-3 md:py-20">
          {work.map((item, index) => (
            <Reveal key={item.title} delay={index * 70}>
              <p className="text-[11px] font-semibold tracking-[0.16em] text-pink">
                0{index + 1}
              </p>
              <h2 className="mt-3 text-xl font-semibold text-navy">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-paper">
        <div className="container py-16 md:py-24">
          <Reveal>
            <h2 className="max-w-xl text-3xl font-semibold text-navy">
              How a community project moves.
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
            {phases.map((phase) => (
              <div key={phase.step} className="bg-paper p-6">
                <p className="text-[12px] font-semibold tracking-[0.14em] text-pink">
                  {phase.step}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-navy">
                  {phase.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {phase.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Planning a residential community?"
        body="Tell us the site, the number of homes, and the timing. We will say plainly whether we are the right contractor."
      />
      <Footer />
    </main>
  );
}
