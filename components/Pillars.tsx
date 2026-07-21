import Reveal from "./Reveal";

const pillars = [
  {
    title: "Efficiency",
    body: "Automation handles the repetitive work — rent collection, triage, follow-ups — so nothing sits in a queue and nothing slips through.",
  },
  {
    title: "Transparency",
    body: "Owners see clear, timely financial statements and live reporting. You always know how your property is performing, without asking.",
  },
  {
    title: "Personalized service",
    body: "You work with a small, dedicated team and get direct communication — the attentiveness a large firm can't offer, with none of the trade-offs.",
  },
];

export default function Pillars() {
  return (
    <section className="relative border-y border-white/5 bg-navy-deep py-20 md:py-24">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-3 md:gap-8">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 120}>
              <div className="border-l border-gold/40 pl-6">
                <h3 className="text-lg font-semibold text-white">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
