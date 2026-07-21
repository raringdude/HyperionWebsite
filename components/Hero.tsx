import Image from "next/image";
import Reveal from "./Reveal";

const chips = [
  "Predictive maintenance",
  "Automated resident comms",
  "Data-driven leasing",
  "Real-time owner reporting",
  "Smart home integration",
];

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-24 pt-40 md:pb-32 md:pt-52">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-navy-abyss" />
      <div className="absolute inset-0 bg-grid-faint [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_35%,black,transparent)]" />
      <div className="absolute left-1/2 top-[-20%] h-[560px] w-[900px] -translate-x-1/2 rounded-full bg-navy-light/40 blur-[140px]" />
      <div className="absolute left-1/2 top-[30%] h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-gold/10 blur-[120px]" />

      <div className="container-x relative">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal delay={100}>
            <h1 className="text-4xl font-semibold leading-[1.08] tracking-[-0.03em] md:text-6xl">
              Property management,
              <br />
              <span className="text-gold-grad">engineered with intelligence.</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-relaxed text-mist md:text-lg">
              Hyperion pairs a hands-on, dedicated team with smart, streamlined
              operations — so issues are caught before they become emergencies,
              residents get answers fast, and owners see exactly how their
              properties perform.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <a href="#contact" className="btn-gold">
                Talk to us
                <span aria-hidden>→</span>
              </a>
              <a href="#platform" className="btn-ghost">
                Explore the platform
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={450}>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-3 md:mt-20">
            {chips.map((c) => (
              <span
                key={c}
                className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-mist"
              >
                {c}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal delay={550}>
          <div className="pointer-events-none mx-auto mt-20 flex justify-center opacity-90 md:mt-24">
            <Image
              src="/brand/full-logo-white.svg"
              alt="Hyperion Residential Group"
              width={300}
              height={180}
              className="animate-float"
              priority
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
