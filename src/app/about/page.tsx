import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/site/nav";
import { Footer } from "@/components/site/footer";
import { Reveal } from "@/components/site/reveal";
import { PageCta, PageIntro } from "@/components/site/page-intro";

export const metadata: Metadata = {
  title: "About | J&L Construction",
  description:
    "J&L Construction is a licensed general contractor in Winston-Salem, North Carolina, founded in 2014 by Jose Londono and Domingo Isasi.",
};

const facts = [
  { label: "Founded", value: "2014" },
  { label: "Based in", value: "Winston-Salem" },
  { label: "License", value: "Unlimited GC, North Carolina" },
  { label: "Combined experience", value: "50+ years" },
  { label: "Homes delivered", value: "100+" },
  { label: "Work", value: "Homes, communities, commercial" },
];

const values = [
  {
    title: "Merit",
    body: "The work has to stand on its own — quality craftsmanship, not marketing copy.",
  },
  {
    title: "Experience",
    body: "More than 50 years of combined construction experience behind every schedule and punch list.",
  },
  {
    title: "Communication",
    body: "Clear updates on timeline and budget. You always know who to call.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <Nav />
      <PageIntro
        eyebrow="About"
        title="Small town service, big city jobs."
        lede="J&L Construction has been building in the Piedmont Triad since 2014. Locally owned and operated, the company holds an unlimited North Carolina general contractor license — which is why the same office can run a residential community and a commercial interior."
      />

      <section className="bg-navy-deep text-paper">
        <div className="container grid grid-cols-2 gap-8 py-14 md:grid-cols-3 md:py-16">
          {facts.map((fact) => (
            <div key={fact.label}>
              <p className="text-[11px] tracking-[0.16em] text-paper/45 uppercase">
                {fact.label}
              </p>
              <p className="mt-2 text-lg font-semibold">{fact.value}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-paper">
        <div className="container grid grid-cols-1 gap-12 py-16 md:grid-cols-12 md:py-24">
          <Reveal className="md:col-span-5">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-pink uppercase">
              Our story
            </p>
            <h2 className="mt-3 text-3xl font-semibold text-navy">
              Built on merit, experience, and communication.
            </h2>
          </Reveal>
          <div className="space-y-5 text-[15px] leading-relaxed text-ink-soft md:col-span-7">
            <p>
              A general contractor is the company that owns the schedule, the
              budget, and the trades. That is the role J&L takes. We are not a
              referral desk. If we agree to build it, we are the ones you call
              when something is late or unclear.
            </p>
            <p>
              We guide projects from architecture through financing —
              coordinating engineers, architects, banks, and trades — so
              residential and commercial clients are not assembling the team
              alone.
            </p>
            <p>
              Homes and communities such as Hidden Woods Village and Brookberry
              Farm sit alongside commercial medical, retail, and office work.
              The company has operated since 2014 from 3067 Waughtown Street in
              Winston-Salem.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-offwhite">
        <div className="container py-16 md:py-24">
          <Reveal>
            <p className="text-[11px] font-semibold tracking-[0.18em] text-pink uppercase">
              Partners
            </p>
            <h2 className="mt-3 max-w-xl text-3xl font-semibold text-navy">
              Jose Londono and Domingo Isasi
            </h2>
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2">
            <Reveal>
              <h3 className="text-xl font-semibold text-navy">Jose Londono</h3>
              <p className="mt-1 text-[12px] tracking-wide text-ink-soft uppercase">
                Partner · Licensed general contractor · Engineer
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                Jose is a fully licensed general contractor and an engineer with
                decades of construction and business experience, focused on
                quality and on adding value to the Winston-Salem community. His
                priority is a rewarding customer experience through the entire
                building process.
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h3 className="text-xl font-semibold text-navy">Domingo Isasi</h3>
              <p className="mt-1 text-[12px] tracking-wide text-ink-soft uppercase">
                Partner · Wake Forest MBA
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
                Domingo, a Wake Forest MBA graduate and a member of the local
                community for over 40 years, left a corporate executive career
                to partner with Jose. He brings operational excellence and a
                customer-first focus to J&L Construction.
              </p>
            </Reveal>
          </div>
          <p className="mt-10 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
            Together with their team — more than 50 years of combined
            construction experience — they have built J&L into a contractor
            known for referrals and for making a client&apos;s vision real
            through architects, engineers, designers, and builders.
          </p>
        </div>
      </section>

      <section className="bg-paper">
        <div className="container grid grid-cols-1 gap-8 py-16 md:grid-cols-3 md:py-20">
          {values.map((value, index) => (
            <Reveal key={value.title} delay={index * 60}>
              <p className="text-[12px] font-semibold tracking-[0.14em] text-pink">
                0{index + 1}
              </p>
              <h2 className="mt-2 text-xl font-semibold text-navy">
                {value.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-soft">
                {value.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-offwhite">
        <div className="container grid grid-cols-1 gap-6 py-16 md:grid-cols-3 md:py-20">
          {[
            {
              href: "/residential/construction",
              title: "Homes",
              body: "Spec and custom single-family construction across the Triad.",
            },
            {
              href: "/residential/development",
              title: "Communities",
              body: "Infrastructure, lots, and the homes that follow.",
            },
            {
              href: "/commercial",
              title: "Commercial",
              body: "Medical, retail, and office construction.",
            },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block border border-line bg-paper p-6 transition-colors hover:border-navy"
            >
              <h2 className="text-xl font-semibold text-navy">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <PageCta
        title="See if the project fits."
        body="The questionnaire is the fastest way to start. If you would rather talk first, call the office."
      />
      <Footer />
    </main>
  );
}
