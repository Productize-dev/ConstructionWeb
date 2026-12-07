import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { Button } from "@/components/ui/button";
import { PageCta, PageIntro } from "@/components/site/page-intro";
import { projects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Homes | J&L Construction",
  description:
    "J&L Construction builds spec and custom homes from about $100k to $1 million+ across Winston-Salem, Clemmons, and the North Carolina Piedmont Triad.",
};

const included = [
  {
    title: "Plans before production",
    body: "Selections, structure, and the budget are settled before framing starts. Changes still happen. They happen as decisions, not as surprises on the invoice.",
  },
  {
    title: "Architecture through financing",
    body: "We coordinate engineers, architects, and trades — and work with financial institutions on construction loans and mortgages — so you are not left assembling the team alone.",
  },
  {
    title: "A schedule you can see",
    body: "You know what is happening this month. Inspections, trades, and finish work are sequenced so the house is not sitting half-done between subcontractors.",
  },
  {
    title: "Finish that matches the approval",
    body: "The home you walk at the end is the one you approved: contemporary or traditional, on the budget that was agreed — from about $100k to $1 million and above.",
  },
];

const homes = projects.filter((project) => project.category === "Residential").slice(0, 8);

export default function ResidentialConstructionPage() {
  return (
    <main>
      <Nav />
      <PageIntro
        eyebrow="Homes"
        title="Spec and custom homes, built to the plan and the budget."
        lede="J&L is a leading custom home builder in the Piedmont Triad. More than 100 spec and custom homes are already standing — from about $100k to $1 million and above — with a large portfolio of layouts and a team of engineers, architects, and trades."
      />

      <section className="grid grid-cols-1 lg:grid-cols-2">
        <div className="relative min-h-[420px]">
          <Image
            src="/images/maple/01.jpg"
            alt="1348 Maple Chase Lane at Brookberry Farm, a luxury home by J&L Construction"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex items-center bg-offwhite px-6 py-16 sm:px-12 lg:px-16">
          <Reveal>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-pink uppercase">
              Featured · Brookberry Farm
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-navy">
              1348 Maple Chase Lane
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
              A finished home from the Luxury Homes Division at Brookberry
              Farm: brick and board-and-batten, open kitchen and living, a
              screened porch, and field views from the bedrooms.
            </p>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
              Building a community instead of one house? That work lives under{" "}
              <Link
                href="/residential/development"
                className="font-medium text-navy hover:text-pink"
              >
                Communities
              </Link>
              .
            </p>
            <div className="mt-6">
              <Button asChild variant="primary">
                <Link href="/portfolio/1348-maple">View the residence</Link>
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container grid grid-cols-1 gap-12 py-16 md:grid-cols-2 md:py-24">
          {included.map((item, index) => (
            <Reveal key={item.title} delay={(index % 2) * 60}>
              <p className="text-[12px] font-semibold tracking-[0.14em] text-pink">
                0{index + 1}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-navy">
                {item.title}
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-offwhite py-16 md:py-20">
        <div className="container">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.18em] text-pink uppercase">
                Selected homes
              </p>
              <h2 className="mt-2 text-2xl font-semibold text-navy">
                Recent homes across the Triad
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-sm font-medium text-navy hover:text-pink"
            >
              All projects
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
            {homes.map((home) => (
              <Link
                key={home.src}
                href={home.href ?? "/portfolio"}
                className="group relative aspect-[4/5] overflow-hidden bg-navy"
              >
                <Image
                  src={home.src}
                  alt={`${home.name}, ${home.place}`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/80 to-transparent p-4">
                  <p className="text-sm font-medium text-paper">{home.name}</p>
                  <p className="text-[11px] tracking-wide text-paper/70 uppercase">
                    {home.place}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <PageCta
        title="Ready to build a home?"
        body="Send the residential questionnaire with the lot, the size, and a budget range if you have one. We will call to talk through whether we should meet."
      />
      <Footer />
    </main>
  );
}
