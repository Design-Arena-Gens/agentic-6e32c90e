import Link from "next/link";
import { Accordion } from "@/components/Accordion";

const features = [
  {
    title: "Guided storytelling",
    description:
      "Sequence content into digestible sections and let visitors reveal the story at their own pace.",
  },
  {
    title: "Conversion cues",
    description:
      "Pair each accordion transition with CTAs, micro-copy, or visuals that nudge the next action.",
  },
  {
    title: "Shipped in minutes",
    description:
      "Drop the component into any Next.js page. It’s responsive, accessible, and theme-ready out of the box.",
  },
];

const roadmap = [
  {
    title: "Flexible layouts",
    description:
      "Mix accordions with cards, badges, metrics, and imagery to build immersive scrollytelling pages.",
  },
  {
    title: "Personalized moments",
    description:
      "Trigger open states via URL parameters or cookie preferences so every visitor lands exactly where you want.",
  },
  {
    title: "Insightful analytics",
    description:
      "Track which sections get the most attention and unlock new opportunities to optimize conversions.",
  },
];

const faqs = [
  {
    title: "Is the accordion accessible?",
    content:
      "Yes. Every trigger is a semantic button with ARIA attributes, focus rings, and smooth transitions that respond to keyboard navigation.",
  },
  {
    title: "Can I customize the styling?",
    content:
      "Tailwind utilities keep overrides light. Swap colors, fonts, spacing, or gradients and the layout adapts instantly.",
  },
  {
    title: "Does it work with CMS content?",
    content:
      "Absolutely. Feed the items array from your CMS or API and render dynamic marketing narratives in seconds.",
  },
  {
    title: "How do I deploy this landing page?",
    content:
      "Run the included npm scripts to build and deploy to Vercel. The project is already optimized for serverless environments.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-1/2 h-[680px] w-[680px] -translate-x-1/2 rounded-full bg-sky-500 blur-[180px] opacity-25 md:opacity-35" />
        <div className="absolute bottom-0 left-0 right-0 h-72 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 pb-24 pt-10 sm:px-12 lg:px-20">
        <header className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="#"
            className="flex items-center gap-2 text-lg font-semibold tracking-tight"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-sky-500/20 text-sky-200">
              FL
            </span>
            FoldLanding
          </Link>

          <nav className="flex flex-wrap items-center gap-4 text-sm text-slate-300 sm:gap-6">
            <Link href="#features" className="hover:text-white">
              Features
            </Link>
            <Link href="#experience" className="hover:text-white">
              Experience
            </Link>
            <Link href="#faqs" className="hover:text-white">
              FAQs
            </Link>
            <a
              href="#cta"
              className="rounded-full bg-white px-5 py-2 font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Get Started
            </a>
          </nav>
        </header>

        <main className="mt-16 flex flex-1 flex-col gap-24">
          <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8">
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-sky-200">
                A seamless accordion-first landing experience
              </span>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Guide every visitor with an accordion that unfolds your story.
              </h1>
              <p className="max-w-xl text-lg text-slate-300">
                FoldLanding turns complex offerings into digestible journeys.
                Highlight the value, sequence the narrative, and keep attention
                locked on the moments that matter.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#faqs"
                  className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-sky-400"
                >
                  Explore the accordion
                </a>
                <a
                  href="#experience"
                  className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 text-base font-semibold text-slate-100 transition hover:border-white hover:bg-white/5"
                >
                  See the experience
                </a>
              </div>
              <dl className="grid gap-6 text-left sm:grid-cols-3">
                <div>
                  <dt className="text-sm text-slate-300">Launch faster</dt>
                  <dd className="text-2xl font-semibold text-white">2.5x</dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-300">Increased signups</dt>
                  <dd className="text-2xl font-semibold text-white">+38%</dd>
                </div>
                <div>
                  <dt className="text-sm text-slate-300">Avg. engagement</dt>
                  <dd className="text-2xl font-semibold text-white">4m 12s</dd>
                </div>
              </dl>
            </div>
            <div className="relative rounded-[32px] border border-white/10 bg-gradient-to-br from-white/10 via-white/5 to-white/0 p-8 shadow-2xl shadow-sky-500/10 backdrop-blur-xl">
              <div className="absolute -right-8 -top-8 hidden h-32 w-32 rounded-full border border-white/30 bg-white/10 blur-md lg:block" />
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-white">
                  Launch playbook
                </h2>
                <ul className="space-y-4 text-sm text-slate-200">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/20 text-sky-200">
                      1
                    </span>
                    Draft the sections that convert curious visitors into
                    believers.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/20 text-sky-200">
                      2
                    </span>
                    Drop them into the accordion component with a single data
                    structure.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-sky-500/20 text-sky-200">
                      3
                    </span>
                    Publish to Vercel and watch your story unfold on every
                    device.
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section id="features" className="space-y-12">
            <div className="flex flex-col gap-4 text-center">
              <span className="mx-auto inline-block w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.28em] text-sky-200">
                Build momentum
              </span>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                Every fold pushes your audience closer to “yes”.
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-slate-300">
                Combine product education, social proof, and action-focused
                prompts inside a single immersive landing page built around an
                accordion-first layout.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-3xl border border-white/10 bg-white/5 p-6 text-left shadow-lg shadow-sky-500/5 transition hover:border-white/20 hover:shadow-sky-500/15"
                >
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-500/15 text-lg font-semibold text-sky-200">
                    {feature.title.slice(0, 1)}
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            id="experience"
            className="grid gap-12 rounded-[40px] border border-white/10 bg-white/5 px-8 py-12 backdrop-blur-xl lg:grid-cols-2"
          >
            <div className="space-y-6">
              <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-slate-200">
                Immersive UX
              </span>
              <h2 className="text-3xl font-semibold sm:text-4xl">
                A multi-layered canvas for interactive storytelling.
              </h2>
              <p className="text-lg text-slate-300">
                Use the accordion as the spine of your narrative. Surround it
                with tangible proof—feature cards, customer outcomes, launch
                steps—and let visitors explore without losing context.
              </p>
              <div className="grid gap-5 sm:grid-cols-2">
                {roadmap.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200"
                  >
                    <h3 className="text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              <h3 className="text-lg font-semibold tracking-wide text-sky-200">
                Accordion in action
              </h3>
              <Accordion items={faqs} />
              <p className="text-sm text-slate-300">
                Each section expands with intent—introducing focused copy,
                targeted CTAs, and visuals. Swap in pricing, onboarding flows, or
                product education to match your funnel.
              </p>
            </div>
          </section>

          <section
            id="faqs"
            className="space-y-10 rounded-[48px] border border-white/10 bg-gradient-to-br from-slate-900/60 via-slate-900/70 to-slate-950/80 px-8 py-12 shadow-2xl shadow-sky-500/10 backdrop-blur-xl"
          >
            <div className="flex flex-col gap-3 text-center">
              <span className="mx-auto inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs uppercase tracking-[0.28em] text-slate-200">
                Frequently asked
              </span>
              <h2 className="text-3xl font-semibold text-white sm:text-4xl">
                Questions that help you land with clarity.
              </h2>
              <p className="mx-auto max-w-3xl text-lg text-slate-300">
                Give your audience the confidence to act by preemptively solving
                the hesitations that normally stall conversions.
              </p>
            </div>
            <Accordion items={faqs} defaultOpen={0} />
          </section>
        </main>

        <footer
          id="cta"
          className="mt-24 flex flex-col items-center justify-between gap-6 rounded-3xl border border-white/10 bg-white/5 px-8 py-10 text-center sm:flex-row sm:text-left"
        >
          <div className="space-y-1">
            <h3 className="text-2xl font-semibold text-white">
              Ready to unfold your product story?
            </h3>
            <p className="text-sm text-slate-300">
              Ship this landing page to Vercel and start converting in minutes.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="https://vercel.com/new"
              className="inline-flex items-center justify-center rounded-full bg-sky-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-sky-400"
            >
              Deploy to Vercel
            </a>
            <a
              href="https://github.com/vercel/next.js/tree/canary/examples"
              className="inline-flex items-center justify-center rounded-full border border-white/10 px-6 py-3 font-semibold text-slate-100 transition hover:border-white hover:bg-white/5"
            >
              Browse integrations
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
