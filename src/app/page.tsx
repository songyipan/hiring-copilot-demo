import Link from 'next/link';

import { DemoShell } from '@/components/demo-shell';

const featureCards = [
  {
    blurb:
      'A fake employer-side candidate detail experience with AI brief, next-action recommendation, outreach draft, and interview prompts.',
    cta: 'Open candidate flow',
    href: '/candidates/sarah-chen',
    label: 'Candidate Copilot',
    tone: 'from-[#fff5df] to-[#ffe4cf]',
  },
  {
    blurb:
      'A structured job-post builder that generates summary, responsibilities, requirements, benefits, and quality checks from employer inputs.',
    cta: 'Open job-post flow',
    href: '/jobs/create',
    label: 'Job Copilot',
    tone: 'from-[#e7f8ef] to-[#dff2eb]',
  },
] as const;

const buildNotes = [
  'Standalone Next.js 16 + TypeScript demo inside your current workspace',
  'No real API calls yet: all data is driven by local mock objects',
  'Pages are intentionally product-shaped so you can swap in Java or AI APIs later',
] as const;

export default function HomePage() {
  return (
    <DemoShell current="home">
      <main className="space-y-6">
        <section className="glass-panel overflow-hidden rounded-[34px]">
          <div className="grid gap-8 px-6 py-8 md:grid-cols-[1.08fr_0.92fr] md:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8b7155]">
                Product concept
              </p>
              <h2 className="display-font mt-4 max-w-3xl text-5xl leading-[0.96] font-semibold md:text-6xl">
                A hiring agent demo that looks like a real employer workflow.
              </h2>
              <p className="muted-copy mt-5 max-w-2xl text-base leading-8 md:text-lg">
                This local project is meant to be visual first. You can click
                through candidate analysis and job-post creation flows now, then
                replace the fake data with real AI and Java endpoints later.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/candidates/sarah-chen"
                  className="rounded-full bg-[#1f1a16] px-5 py-3 text-sm font-semibold text-[#fff3e8]"
                >
                  Start with candidate flow
                </Link>
                <Link
                  href="/jobs/create"
                  className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#5d4b3e]"
                >
                  View job copilot
                </Link>
              </div>
            </div>

            <div className="rounded-[30px] bg-[linear-gradient(135deg,#1e1b16,#7a4129)] p-6 text-[#fff2e9]">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#ffceb3]">
                Why this is useful
              </p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-[22px] bg-white/8 p-4">
                  <p className="text-3xl font-semibold">2</p>
                  <p className="mt-2 text-sm text-[#f4d7c7]">
                    realistic product flows instead of one generic chat page
                  </p>
                </div>
                <div className="rounded-[22px] bg-white/8 p-4">
                  <p className="text-3xl font-semibold">6+</p>
                  <p className="mt-2 text-sm text-[#f4d7c7]">
                    AI surfaces like summary, draft, quality check, and trace
                  </p>
                </div>
                <div className="rounded-[22px] bg-white/8 p-4 sm:col-span-2">
                  <p className="text-sm leading-7 text-[#ffe7da]">
                    The point is to show a believable employer product before
                    wiring real agent orchestration. Once you like the shape,
                    you can add LangGraph, tool calls, and your Java APIs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          {featureCards.map((card) => (
            <article
              key={card.label}
              className={`glass-panel rounded-[32px] bg-gradient-to-br ${card.tone} px-6 py-6 md:px-8`}
            >
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8b7155]">
                Demo page
              </p>
              <h3 className="mt-3 text-3xl font-semibold text-[#241d17]">
                {card.label}
              </h3>
              <p className="muted-copy mt-4 max-w-xl text-sm leading-7 md:text-base">
                {card.blurb}
              </p>
              <Link
                href={card.href}
                className="mt-6 inline-flex rounded-full bg-[#1f1a16] px-5 py-3 text-sm font-semibold text-[#fff3e8]"
              >
                {card.cta}
              </Link>
            </article>
          ))}
        </section>

        <section className="glass-panel rounded-[32px] px-6 py-6 md:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8b7155]">
            Build notes
          </p>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {buildNotes.map((item) => (
              <div
                key={item}
                className="rounded-[24px] border border-[rgba(62,43,28,0.08)] bg-white/65 px-4 py-4 text-sm leading-7 text-[#342b23]"
              >
                {item}
              </div>
            ))}
          </div>
        </section>
      </main>
    </DemoShell>
  );
}
