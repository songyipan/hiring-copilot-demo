import { jobPostDraft, jobPostForm } from '@/lib/mock-data';

const fieldBlocks = [
  {
    label: 'Role title',
    value: jobPostForm.roleTitle,
  },
  {
    label: 'Location',
    value: jobPostForm.location,
  },
  {
    label: 'Employment type',
    value: jobPostForm.employmentType,
  },
  {
    label: 'Pay range',
    value: jobPostForm.payRange,
  },
  {
    label: 'Experience level',
    value: jobPostForm.experienceLevel,
  },
  {
    label: 'Team style',
    value: jobPostForm.teamStyle,
  },
] as const;

export function JobCopilotPage() {
  return (
    <main className="grid gap-6 lg:grid-cols-[1.2fr_0.9fr]">
      <section className="space-y-6">
        <div className="glass-panel rounded-[30px] px-6 py-6 md:px-8">
          <div className="mb-6 flex flex-col gap-3 border-b border-[rgba(62,43,28,0.12)] pb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#8b7155]">
              Employer job builder
            </p>
            <h2 className="display-font text-4xl leading-none font-semibold">
              Create a role with AI support
            </h2>
            <p className="muted-copy max-w-2xl text-sm leading-7 md:text-base">
              This demo shows a structured job-post workflow, not a generic AI
              text box. Employers can generate a full draft, rewrite only one
              section, and push approved text back into the form.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {fieldBlocks.map((item) => (
              <div
                key={item.label}
                className="rounded-[24px] border border-[rgba(62,43,28,0.08)] bg-white/70 p-4"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8b7155]">
                  {item.label}
                </p>
                <p className="mt-3 text-base font-semibold text-[#2f271f]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-[30px] px-6 py-6 md:px-8">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Editable job form
              </p>
              <h3 className="mt-2 text-2xl font-semibold">
                AI result maps into structured fields
              </h3>
            </div>
            <button className="rounded-full bg-[#1e1b16] px-4 py-2 text-sm font-semibold text-[#fff3e8]">
              Save draft
            </button>
          </div>

          <div className="space-y-5">
            <section className="rounded-[24px] bg-white/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8b7155]">
                Summary
              </p>
              <p className="mt-3 text-sm leading-7 text-[#302821]">
                {jobPostDraft.summary}
              </p>
            </section>

            <section className="rounded-[24px] bg-white/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8b7155]">
                Responsibilities
              </p>
              <div className="mt-3 space-y-2">
                {jobPostDraft.responsibilities.map((item) => (
                  <div
                    key={item}
                    className="rounded-[18px] border border-[rgba(62,43,28,0.08)] bg-[#fcfaf5] px-4 py-3 text-sm leading-6 text-[#302821]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-5 md:grid-cols-2">
              <div className="rounded-[24px] bg-white/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8b7155]">
                  Requirements
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-[#302821]">
                  {jobPostDraft.requirements.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[24px] bg-white/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8b7155]">
                  Benefits
                </p>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-[#302821]">
                  {jobPostDraft.benefits.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section className="rounded-[24px] bg-white/70 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[#8b7155]">
                Call to action
              </p>
              <p className="mt-3 text-sm leading-7 text-[#302821]">
                {jobPostDraft.callToAction}
              </p>
            </section>
          </div>
        </div>
      </section>

      <aside className="space-y-6 lg:sticky lg:top-6 lg:h-fit">
        <div className="glass-panel overflow-hidden rounded-[30px]">
          <div className="border-b border-[rgba(62,43,28,0.12)] bg-[linear-gradient(135deg,#173c33,#24493f)] px-6 py-6 text-[#eef8f4]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#abd6c5]">
              AI Job Copilot
            </p>
            <h3 className="display-font mt-3 text-4xl leading-none font-semibold">
              Structured JD generation
            </h3>
            <p className="mt-3 text-sm leading-6 text-[#cce4da]">
              The copilot uses employer inputs, tone preferences, and hiring
              constraints to produce section-by-section copy rather than one
              unstructured block of text.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#effaf5]">
                {jobPostForm.tone}
              </span>
              <span className="rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#effaf5]">
                Medium length
              </span>
              <span className="rounded-full bg-white/12 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#effaf5]">
                Hospitality
              </span>
            </div>
          </div>

          <div className="space-y-6 px-6 py-6">
            <section>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                AI controls
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="rounded-full bg-[#173c33] px-4 py-2 text-sm font-semibold text-[#eef8f4]">
                  Generate full draft
                </button>
                <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#5c4b3d]">
                  Rewrite summary
                </button>
                <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#5c4b3d]">
                  Rewrite requirements
                </button>
              </div>
            </section>

            <section>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Why this output works
              </p>
              <div className="mt-3 space-y-3">
                <div className="rounded-[20px] bg-[#edf5f0] px-4 py-3 text-sm leading-6 text-[#214f3f]">
                  Uses pay range, tone, and team style to avoid generic “we are
                  hiring” copy.
                </div>
                <div className="rounded-[20px] bg-[#fff4e7] px-4 py-3 text-sm leading-6 text-[#7a4f1f]">
                  Generates sectioned JSON so the UI can map content directly
                  into job-post fields.
                </div>
                <div className="rounded-[20px] bg-[#f8eef1] px-4 py-3 text-sm leading-6 text-[#8a3952]">
                  Keeps rewrite scope small, so employers can regenerate one
                  section without losing the rest.
                </div>
              </div>
            </section>

            <section>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Quality checks
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-[#302821]">
                {jobPostDraft.qualityChecks.map((item) => (
                  <li
                    key={item}
                    className="rounded-[18px] border border-[rgba(62,43,28,0.08)] bg-white/75 px-4 py-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </aside>
    </main>
  );
}
