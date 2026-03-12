import Link from 'next/link';

interface DemoShellProps {
  children: React.ReactNode;
  current: 'candidate' | 'home' | 'job';
}

const navItems = [
  {
    href: '/',
    key: 'home',
    label: 'Overview',
  },
  {
    href: '/candidates/sarah-chen',
    key: 'candidate',
    label: 'Candidate Copilot',
  },
  {
    href: '/jobs/create',
    key: 'job',
    label: 'Job Copilot',
  },
] as const;

export function DemoShell({ children, current }: DemoShellProps) {
  return (
    <div className="demo-shell min-h-screen px-4 py-6 text-[#1e1b16] md:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="glass-panel mb-6 rounded-[28px] px-5 py-4 md:px-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="mb-1 text-xs font-semibold uppercase tracking-[0.32em] text-[#8a6f52]">
                Fake Product Demo
              </p>
              <div className="flex items-baseline gap-3">
                <h1 className="display-font text-3xl leading-none font-semibold md:text-4xl">
                  Hiring Copilot
                </h1>
                <span className="rounded-full bg-[#173c33] px-3 py-1 text-xs font-semibold text-[#ecf8f3]">
                  Next.js demo
                </span>
              </div>
              <p className="muted-copy mt-2 max-w-2xl text-sm md:text-base">
                Employer-side AI workspace with fake data. Candidate analysis,
                outreach drafting, interview prep, and job post generation are
                all shown as productized workflows rather than a generic chat box.
              </p>
            </div>

            <nav className="flex flex-wrap gap-2">
              {navItems.map((item) => {
                const isActive = current === item.key;

                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                      isActive
                        ? 'bg-[#1f1a16] text-[#fff5eb]'
                        : 'bg-white/70 text-[#5f5348] hover:bg-white'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </header>

        {children}
      </div>
    </div>
  );
}
