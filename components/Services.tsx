import Reveal from "./Reveal";

const services = [
  {
    num: "01",
    title: "Property Management",
    body: "Comprehensive, hands-on management that maximizes returns and removes the operational burden — the efficiency of a larger firm with the attentiveness of a small, dedicated team.",
    items: [
      "Tenant screening & placement",
      "Rent collection & financial reporting",
      "Maintenance & repairs",
      "Property inspections & compliance",
      "Lease enforcement & tenant relations",
    ],
  },
  {
    num: "02",
    title: "Acquisitions",
    body: "We identify and evaluate investment opportunities for experienced and first-time investors — with a data-driven approach that validates every deal before you commit.",
    items: [
      "Market research & deal sourcing",
      "Financial underwriting",
      "Risk assessment & due diligence",
    ],
  },
  {
    num: "03",
    title: "Consulting",
    body: "Rising expenses eat returns. We find inefficiencies, cut unnecessary costs, and optimize operations to increase profitability and long-term success.",
    items: [
      "Vendor contract renegotiation",
      "Budget & expense analysis",
      "Maintenance workflow optimization",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative scroll-mt-20 border-t border-white/5 bg-navy-abyss py-24 md:py-32"
    >
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">What we do</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.02em] md:text-5xl">
            Big-picture strategy,{" "}
            <span className="text-gold-grad">hands-on execution.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 120}>
              <div className="glass glass-hover flex h-full flex-col p-8">
                <span className="text-sm font-semibold tracking-widest text-gold/70">
                  {s.num}
                </span>
                <h3 className="mt-4 text-xl font-semibold text-white">
                  {s.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {s.body}
                </p>
                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                  {s.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-white/85"
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="mt-0.5 h-4 w-4 flex-none stroke-gold-light"
                        fill="none"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-auto pt-8 text-sm font-semibold text-gold-light transition hover:text-white"
                >
                  Get started →
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
