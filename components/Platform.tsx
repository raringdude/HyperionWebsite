import Reveal from "./Reveal";

const features = [
  {
    title: "Predictive maintenance",
    body: "Issues get flagged and triaged before they become emergencies. Routine and urgent repairs are dispatched to the right vendor automatically.",
    icon: "M12 3l7 4v10l-7 4-7-4V7l7-4z M12 8v8 M8.5 10v4 M15.5 10v4",
  },
  {
    title: "Automated resident communication",
    body: "Residents get instant answers, reminders, and renewal follow-ups — around the clock — while our team handles anything that needs a human.",
    icon: "M4 6h16v10H9l-5 4V6z M8 10h8 M8 13h5",
  },
  {
    title: "Data-driven leasing",
    body: "Thorough screening and market-informed pricing put reliable tenants in place fast and keep units earning what they should.",
    icon: "M4 20V10 M10 20V4 M16 20v-7 M22 20H2",
  },
  {
    title: "Real-time owner reporting",
    body: "Transparent statements and live financials — rent collected, expenses, and performance — visible whenever you want them.",
    icon: "M4 4h16v14H4z M4 22h16 M8 12l3-3 2 2 4-4",
  },
  {
    title: "Smart home & security",
    body: "Smart access, monitoring, and security automation integrated across your properties to protect assets and raise their value.",
    icon: "M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7l8-4z M9.5 12l2 2 3.5-3.5",
  },
  {
    title: "Cost & vendor optimization",
    body: "Expense analysis, vendor contract renegotiation, and workflow improvements that cut waste and raise net returns.",
    icon: "M12 2v20 M17 6.5c0-1.9-2.2-3-5-3s-5 1.1-5 3 2 2.8 5 3.5 5 1.6 5 3.5-2.2 3-5 3-5-1.1-5-3",
  },
];

export default function Platform() {
  return (
    <section id="platform" className="relative scroll-mt-20 overflow-hidden py-24 md:py-32">
      <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-navy-light/25 blur-[140px]" />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow">The platform</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.02em] md:text-5xl">
            Intelligence built into{" "}
            <span className="text-gold-grad">every operation.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-mist">
            We harness cutting-edge technology to elevate the property
            management experience for owners and residents alike — and back it
            with a team that actually picks up the phone.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={(i % 3) * 100}>
              <div className="glass glass-hover group h-full p-7">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-gold/30 bg-gold/10 transition group-hover:bg-gold/20">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5 stroke-gold-light"
                    fill="none"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={f.icon} />
                  </svg>
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">
                  {f.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-mist">
                  {f.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
