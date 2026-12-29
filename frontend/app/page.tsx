import Hero from "@/components/Hero";
import Card from "@/components/Card";

export default function Home() {
  const cards = [
    {
      title: "Patient Registration",
      description: "Create new OPD registration records using voice input or manual entry.",
      badge: "Voice-enabled",
      action: { label: "Start Intake", href: "/intake" },
    },
    {
      title: "Live Queue",
      description: "View real-time queue tokens and estimated wait times for today's appointments.",
      badge: "Live",
      action: { label: "View Queue", href: "/dashboard" },
    },
    {
      title: "Staff Login",
      description: "Secure staff portal for doctors and admins to manage patient records.",
      badge: "Auth",
      action: { label: "Sign In", href: "/login" },
    },
  ];

  return (
    <div className="space-y-12">
      <Hero />
      <section className="px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((card, index) => (
              <Card key={index} {...card} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
