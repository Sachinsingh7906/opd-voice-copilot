import Hero from "@/components/Hero";
import Card from "@/components/Card";

export default function Home() {
  const cards = [
    {
      title: "Patient Registration",
      description:
        "Capture patient details in Hindi or English, review the draft, and issue an OPD token.",
      tag: "VOICE INTAKE",
      action: { label: "Open voice intake", href: "/intake" },
    },
    {
      title: "Live Queue",
      description:
        "View token status, filter by department, and check wait times across OPD counters.",
      tag: "DASHBOARD",
      action: { label: "Open queue dashboard", href: "/dashboard" },
    },
    {
      title: "Staff Login",
      description:
        "Preview the staff sign-in and registration screens for front-desk and counter teams.",
      tag: "MOCK ACCESS",
      action: { label: "Open staff login", href: "/login" },
    },
  ];

  return (
    <div>
      <Hero />
      <section className="py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h2 className="text-lg sm:text-xl font-semibold text-ink tracking-tight">
              OPD workflows
            </h2>
            <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-muted tabular-nums whitespace-nowrap">
              03 ENTRY POINTS
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {cards.map((card, index) => (
              <Card key={index} {...card} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
