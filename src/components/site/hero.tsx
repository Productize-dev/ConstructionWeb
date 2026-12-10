"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const FACTS = [
  { label: "Established", value: "2014" },
  { label: "Custom homes", value: "100+" },
  { label: "License", value: "Unlimited NC" },
  { label: "Territory", value: "Piedmont Triad" },
] as const;

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const reduce = media.matches;
      setReducedMotion(reduce);
      const video = videoRef.current;
      if (!video) return;
      if (reduce) {
        video.pause();
        setPlaying(false);
      } else {
        void video
          .play()
          .then(() => setPlaying(true))
          .catch(() => setPlaying(false));
      }
    };

    apply();
    media.addEventListener("change", apply);
    const enter = window.setTimeout(() => setReady(true), media.matches ? 0 : 40);
    return () => {
      media.removeEventListener("change", apply);
      window.clearTimeout(enter);
    };
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video || reducedMotion) return;
    if (video.paused) {
      void video
        .play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  return (
    <section className="border-b border-line bg-paper">
      <div className="relative isolate aspect-[16/10] w-full overflow-hidden bg-navy-deep sm:aspect-video">
        <div
          className={cn(
            "absolute inset-0 origin-center transition-transform duration-[2400ms] ease-out",
            ready && !reducedMotion ? "scale-100" : "scale-[1.035]"
          )}
        >
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover object-center"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/videos/hero-poster.jpg"
            aria-label="J&L Construction project film — custom homes across the Piedmont Triad"
          >
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-navy-deep/70 to-transparent"
          aria-hidden
        />

        {!reducedMotion && (
          <button
            type="button"
            onClick={togglePlayback}
            aria-label={playing ? "Pause project film" : "Play project film"}
            className={cn(
              "absolute right-4 bottom-4 z-10 inline-flex items-center gap-2 border border-paper/30 bg-navy-deep/55 px-3 py-2 text-[11px] font-semibold tracking-[0.14em] text-paper uppercase backdrop-blur-sm transition-all duration-500 hover:border-paper/55 hover:bg-navy-deep/75 sm:right-6 sm:bottom-6",
              ready ? "opacity-100" : "opacity-0"
            )}
          >
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
            {playing ? "Pause" : "Play"}
          </button>
        )}
      </div>

      <div className="bg-navy text-paper">
        <div className="container grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:items-end lg:gap-10 lg:py-12">
          <div
            className={cn(
              "lg:col-span-7 transition-all duration-700 ease-out",
              ready ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            )}
          >
            <p className="text-[11px] font-semibold tracking-[0.22em] text-paper/70 uppercase">
              <span className="text-pink">J&amp;L Construction</span>
              <span className="mx-3 inline-block h-px w-8 translate-y-[-3px] bg-pink align-middle" />
              Piedmont Triad
            </p>
            <h1 className="mt-4 max-w-[14ch] text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[1.02] font-semibold">
              Built right, from the ground up.
            </h1>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-paper/70">
              Custom homes, communities, and commercial spaces — delivered on
              time and on budget since 2014.
            </p>
          </div>

          <div
            className={cn(
              "flex flex-wrap gap-3 lg:col-span-5 lg:justify-end transition-all delay-100 duration-700 ease-out",
              ready ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            )}
          >
            <Button asChild variant="primary">
              <Link href="/get-started">Get started</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="!border-paper/40 !text-paper hover:!border-paper hover:!bg-paper hover:!text-navy"
            >
              <Link href="/portfolio">View our work</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-navy-deep">
        <div className="container grid grid-cols-2 divide-x divide-white/10 md:grid-cols-4">
          {FACTS.map((fact) => (
            <div key={fact.label} className="px-4 py-4 md:px-6 md:py-5">
              <p className="text-[10px] font-semibold tracking-[0.16em] text-pink uppercase">
                {fact.label}
              </p>
              <p className="mt-1 text-sm font-semibold text-paper md:text-base">
                {fact.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
