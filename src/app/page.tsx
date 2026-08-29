import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const stats = [
  { value: "48h", label: "Site live" },
  { value: "24/7", label: "AI answering" },
  { value: "0", label: "Missed calls" },
  { value: "1", label: "Monthly bill" },
];

const features = [
  {
    icon: "🌐",
    title: "Professional Website",
    description:
      "An AI-built, multi-page website that's hosted and maintained for you. Mobile-ready and made to turn visitors into customers.",
    points: ["Multi-page & mobile-ready", "Hosted & maintained", "Instant lead notifications"],
  },
  {
    icon: "📞",
    title: "AI Receptionist",
    description:
      "AI answers your business calls around the clock, takes messages, books appointments, and transfers to you when it matters.",
    points: ["Answers 24/7", "Books appointments", "Transfers when needed"],
    featured: true,
  },
  {
    icon: "📊",
    title: "One Simple Dashboard",
    description:
      "Manage everything in one place — your website content, leads, call transcripts, and billing. No web designer required.",
    points: ["Leads & call transcripts", "Edit your site content", "Self-serve billing"],
  },
];

const steps = [
  {
    title: "Tell us about your business",
    description:
      "Share your services, area, and branding. It takes about 10 minutes — no tech skills needed.",
  },
  {
    title: "We build & launch",
    description:
      "Your professional website goes live fast, fully hosted and ready for customers to find you.",
  },
  {
    title: "AI handles your calls",
    description:
      "Your AI receptionist answers every call, books jobs, and drops transcripts straight into your dashboard.",
  },
];

const plans = [
  {
    name: "Website Plan",
    price: "$299",
    description: "Everything you need to get online and capture leads.",
    features: [
      "AI-built multi-page website",
      "Hosted and maintained for you",
      "Contact form with instant lead notifications",
      "Dashboard to manage everything",
      "Cancel anytime",
    ],
    cta: "Get started",
    featured: false,
  },
  {
    name: "Website + AI Receptionist",
    price: "$399",
    description: "Never miss a call. AI answers, books, and follows up.",
    features: [
      "Everything in Website Plan",
      "AI answers your business calls 24/7",
      "Takes messages & books appointments",
      "Call transcripts in your dashboard",
      "Transfers to you when needed",
    ],
    cta: "Get started",
    featured: true,
  },
];

const faqs = [
  {
    q: "How fast can my website go live?",
    a: "Most sites are live quickly after you send your business details — no waiting weeks for a web developer.",
  },
  {
    q: "What does the AI Receptionist do?",
    a: "It answers your business calls 24/7, takes messages, books appointments, and transfers to you when needed. Every call is transcribed into your dashboard.",
  },
  {
    q: "Do I need any technical skills?",
    a: "None. We build and host everything for you, and you manage it all from one simple dashboard.",
  },
  {
    q: "Can I start with just the website?",
    a: "Yes. Start on the Website Plan and add the AI Receptionist whenever you're ready.",
  },
  {
    q: "How does billing work?",
    a: "One simple monthly subscription, handled securely. No long-term contracts — cancel anytime.",
  },
];

export default function MarketingHome() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/70 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <span className="flex items-center gap-2 text-lg font-semibold">
            <span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground">
              <span className="size-2 rounded-full bg-background" />
            </span>
            LocalPilot AI
          </span>
          <nav className="flex items-center gap-2">
            <Link href="#pricing" className="hidden sm:block">
              <Button variant="ghost">Pricing</Button>
            </Link>
            <Link href="#faq" className="hidden sm:block">
              <Button variant="ghost">FAQ</Button>
            </Link>
            <Link href="/login">
              <Button variant="ghost">Log in</Button>
            </Link>
            <Link href="#pricing">
              <Button>Get started</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_70%_-10%,color-mix(in_oklch,var(--primary)_18%,transparent),transparent),radial-gradient(50rem_25rem_at_0%_10%,color-mix(in_oklch,var(--primary)_12%,transparent),transparent)]"
          />
          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 py-20 lg:grid-cols-2 lg:py-28">
            <div className="space-y-6">
              <Badge variant="secondary" className="rounded-full px-3 py-1">
                ⚡ Websites + AI, for local business
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                A website, a receptionist, and new customers —{" "}
                <span className="bg-gradient-to-r from-primary to-sky-400 bg-clip-text text-transparent">
                  on autopilot.
                </span>
              </h1>
              <p className="max-w-xl text-lg text-muted-foreground">
                LocalPilot AI builds your business a professional website, answers
                your customer calls with AI, and handles it all for one monthly
                subscription. No web designer, no missed calls.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link href="#pricing">
                  <Button size="lg">Get started &rarr;</Button>
                </Link>
                <Link href="#how">
                  <Button size="lg" variant="outline">
                    See how it works
                  </Button>
                </Link>
              </div>
              <p className="text-sm text-muted-foreground">
                <span className="text-amber-500">★★★★★</span> &nbsp;Built for local
                service businesses • Cancel anytime
              </p>
            </div>

            {/* Phone / call demo */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-[300px] rounded-[2.5rem] border bg-card p-3 shadow-2xl">
                <div className="rounded-[2rem] bg-muted/40 p-4">
                  <div className="flex items-center gap-3 border-b pb-3">
                    <div className="grid size-10 place-items-center rounded-full bg-primary font-bold text-primary-foreground">
                      LP
                    </div>
                    <div>
                      <div className="text-sm font-semibold">LocalPilot AI</div>
                      <div className="flex items-center gap-1.5 text-xs text-emerald-500">
                        <span className="size-1.5 rounded-full bg-emerald-500" />
                        Answering calls
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 py-4">
                    <div className="max-w-[85%] self-start rounded-2xl rounded-bl-sm bg-secondary px-3 py-2 text-sm text-secondary-foreground">
                      📞 Incoming call — new customer
                    </div>
                    <div className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
                      Thanks for calling Mike&apos;s Plumbing! How can we help?
                    </div>
                    <div className="max-w-[85%] self-start rounded-2xl rounded-bl-sm bg-secondary px-3 py-2 text-sm text-secondary-foreground">
                      My kitchen sink is leaking badly!
                    </div>
                    <div className="max-w-[85%] self-end rounded-2xl rounded-br-sm bg-primary px-3 py-2 text-sm font-medium text-primary-foreground">
                      We can be there tomorrow at 9am. Shall I book it?
                    </div>
                    <div className="max-w-[85%] self-end rounded-2xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                      ✅ Booked & added to your calendar
                    </div>
                  </div>
                  <div className="border-t pt-2 text-center text-xs text-muted-foreground">
                    Handled by AI in{" "}
                    <span className="font-semibold text-primary">seconds</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mx-auto w-full max-w-6xl px-6 pb-8">
            <div className="grid grid-cols-2 gap-4 rounded-2xl border bg-card p-6 shadow-sm sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl font-bold text-primary">{s.value}</div>
                  <div className="text-sm text-muted-foreground">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Everything a local business needs to win more jobs
            </h2>
            <p className="mt-3 text-muted-foreground">
              One platform: a website that converts and an AI that never sleeps.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <Card
                key={f.title}
                className={
                  f.featured
                    ? "relative border-primary shadow-md"
                    : "transition-shadow hover:shadow-md"
                }
              >
                <CardHeader>
                  <div className="mb-2 grid size-12 place-items-center rounded-xl bg-accent text-2xl">
                    {f.icon}
                  </div>
                  <CardTitle>{f.title}</CardTitle>
                  <CardDescription>{f.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm">
                    {f.points.map((p) => (
                      <li key={p} className="flex items-center gap-2">
                        <span className="grid size-4 place-items-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                          ✓
                        </span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="border-y bg-muted/30">
          <div className="mx-auto w-full max-w-6xl px-6 py-20">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Live fast, capturing leads from day one
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {steps.map((step, i) => (
                <Card key={step.title}>
                  <CardHeader>
                    <div className="mb-2 grid size-11 place-items-center rounded-xl bg-primary text-lg font-bold text-primary-foreground">
                      {i + 1}
                    </div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                    <CardDescription>{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="mx-auto w-full max-w-5xl px-6 py-20">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Simple pricing. One monthly bill.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Start with a website. Add the AI Receptionist when you&apos;re ready.
              Cancel anytime.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {plans.map((plan) => (
              <Card
                key={plan.name}
                className={
                  plan.featured
                    ? "relative border-2 border-primary shadow-lg"
                    : "border-2"
                }
              >
                {plan.featured && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full">
                    Most popular
                  </Badge>
                )}
                <CardHeader>
                  <CardTitle>{plan.name}</CardTitle>
                  <CardDescription>
                    <span className="text-4xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground">/month</span>
                  </CardDescription>
                  <p className="pt-1 text-sm text-muted-foreground">
                    {plan.description}
                  </p>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                  <ul className="space-y-2.5 text-sm">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                          ✓
                        </span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Link href="/login" className="block">
                    <Button
                      className="w-full"
                      variant={plan.featured ? "default" : "outline"}
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t bg-muted/30">
          <div className="mx-auto w-full max-w-3xl px-6 py-20">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Questions, answered
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-xl border bg-card px-5 py-1 [&_summary]:list-none"
                >
                  <summary className="flex cursor-pointer items-center justify-between py-4 font-semibold">
                    {faq.q}
                    <span className="text-primary transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-4 text-sm text-muted-foreground">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="mx-auto w-full max-w-6xl px-6 py-20">
          <div className="rounded-3xl bg-primary px-8 py-14 text-center text-primary-foreground shadow-xl">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Stop losing customers to missed calls.
            </h2>
            <p className="mx-auto mt-3 max-w-xl opacity-90">
              Get a professional website and an AI receptionist that books jobs
              while you work.
            </p>
            <Link href="#pricing" className="mt-8 inline-block">
              <Button size="lg" variant="secondary">
                Get started &rarr;
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t px-6 py-8 text-center text-sm text-muted-foreground">
        &copy; {new Date().getFullYear()} LocalPilot AI. All rights reserved.
      </footer>
    </div>
  );
}
