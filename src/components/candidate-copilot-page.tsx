import {
  candidateInsight,
  candidateProfile,
  interviewQuestions,
} from '@/lib/mock-data';

const riskToneMap = {
  high: 'bg-[#fde1e5] text-[#8f3041]',
  low: 'bg-[#e4f5ec] text-[#236047]',
  medium: 'bg-[#fff0d8] text-[#9f6a10]',
} as const;

export function CandidateCopilotPage() {
  return (
    <main className="grid gap-6 lg:grid-cols-[1.25fr_0.92fr]">
      <section className="space-y-6">
        <div className="glass-panel rounded-[30px] px-6 py-6 md:px-8">
          <div className="mb-6 flex flex-col gap-4 border-b border-[rgba(62,43,28,0.12)] pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#8b7155]">
                Candidate detail
              </p>
              <h2 className="display-font text-4xl leading-none font-semibold">
                {candidateProfile.name}
              </h2>
              <p className="muted-copy mt-3 text-base">
                Applied for {candidateProfile.appliedRole} in{' '}
                {candidateProfile.location}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-[22px] bg-[#fff8ef] px-4 py-3">
                <p className="text-xs uppercase tracking-[0.24em] text-[#8b7155]">
                  Match
                </p>
                <p className="mt-2 text-3xl font-semibold">
                  {candidateProfile.matchScore}%
                </p>
              </div>
              <div className="rounded-[22px] bg-[#fff8ef] px-4 py-3">
                <p className="text-xs uppercase tracking-[0.24em] text-[#8b7155]">
                  Stage
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {candidateProfile.stage}
                </p>
              </div>
              <div className="rounded-[22px] bg-[#fff8ef] px-4 py-3 sm:col-span-1 col-span-2">
                <p className="text-xs uppercase tracking-[0.24em] text-[#8b7155]">
                  Availability
                </p>
                <p className="mt-2 text-sm font-semibold">
                  {candidateProfile.availability.join(', ')}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <div className="rounded-[28px] bg-[rgba(255,255,255,0.58)] p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Skill graph snapshot
              </p>
              <div className="mb-5 rounded-[24px] bg-[linear-gradient(135deg,#173c33,#2d6352)] p-5 text-[#edf8f4]">
                <p className="text-sm text-[#bad8cd]">
                  Agent summary confidence
                </p>
                <div className="mt-3 flex items-end gap-3">
                  <span className="text-5xl font-semibold">8.4</span>
                  <span className="mb-1 text-sm text-[#bedfd2]">
                    / 10 shortlist confidence
                  </span>
                </div>
                <div className="mt-4 h-3 overflow-hidden rounded-full bg-white/15">
                  <div className="h-full w-[84%] rounded-full bg-[linear-gradient(90deg,#f7e6a6,#fff5d1)]" />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {candidateProfile.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[rgba(62,43,28,0.1)] bg-white/70 px-3 py-2 text-sm font-medium text-[#42372d]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] bg-[rgba(255,255,255,0.58)] p-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Experience highlights
              </p>
              <div className="space-y-4">
                {candidateProfile.experience.map((item) => (
                  <article
                    key={`${item.company}-${item.period}`}
                    className="rounded-[22px] border border-[rgba(62,43,28,0.1)] bg-white/70 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold">{item.title}</h3>
                        <p className="muted-copy text-sm">{item.company}</p>
                      </div>
                      <span className="rounded-full bg-[#f6ebdd] px-3 py-1 text-xs font-semibold text-[#7a6147]">
                        {item.period}
                      </span>
                    </div>
                    <p className="muted-copy mt-3 text-sm leading-6">
                      {item.focus}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="glass-panel rounded-[30px] px-6 py-6 md:px-8">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Hiring timeline
              </p>
              <h3 className="mt-2 text-2xl font-semibold">
                Platform events used by the agent
              </h3>
            </div>
            <span className="rounded-full bg-[#fff2e1] px-4 py-2 text-xs font-semibold text-[#9a6632]">
              Read-only tools
            </span>
          </div>

          <div className="space-y-4">
            {candidateProfile.timeline.map((item) => (
              <div
                key={`${item.time}-${item.title}`}
                className="flex gap-4 rounded-[22px] border border-[rgba(62,43,28,0.08)] bg-white/65 p-4"
              >
                <div className="mt-1 h-3 w-3 rounded-full bg-[#c65d3a]" />
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-semibold">{item.title}</h4>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b7155]">
                      {item.time}
                    </span>
                  </div>
                  <p className="muted-copy mt-2 text-sm leading-6">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <aside className="space-y-6 lg:sticky lg:top-6 lg:h-fit">
        <div className="glass-panel rounded-[30px] overflow-hidden">
          <div className="border-b border-[rgba(62,43,28,0.12)] bg-[linear-gradient(135deg,#1e1a16,#4a2d1f)] px-6 py-6 text-[#fff4ea]">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#ffcfa8]">
              Hiring Copilot
            </p>
            <h3 className="display-font mt-3 text-4xl leading-none font-semibold">
              Candidate Brief
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#f8d7bc]">
              The agent reads candidate, job, and application context before
              producing a shortlist recommendation and message draft.
            </p>
            <button className="mt-5 rounded-full bg-[#fff2e6] px-4 py-2 text-sm font-semibold text-[#3c281d] transition hover:bg-white">
              Run AI analysis
            </button>
          </div>

          <div className="space-y-6 px-6 py-6">
            <section>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Summary
              </p>
              <p className="mt-3 text-sm leading-7 text-[#362d25]">
                {candidateInsight.summary}
              </p>
            </section>

            <section>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Strengths
              </p>
              <div className="mt-3 space-y-3">
                {candidateInsight.strengths.map((item) => (
                  <div
                    key={item}
                    className="rounded-[20px] bg-[#edf5f0] px-4 py-3 text-sm leading-6 text-[#214f3f]"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Risks
              </p>
              <div className="mt-3 space-y-3">
                {candidateInsight.risks.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[20px] border border-[rgba(62,43,28,0.08)] bg-white/75 px-4 py-3"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-sm leading-6 text-[#362d25]">
                        {item.label}
                      </p>
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${riskToneMap[item.level]}`}
                      >
                        {item.level}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-[24px] bg-[#fff4e7] p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Recommended next action
              </p>
              <p className="mt-3 text-sm leading-6 text-[#4a2f1f]">
                {candidateInsight.suggestedAction}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button className="rounded-full bg-[#1f4c3e] px-4 py-2 text-sm font-semibold text-[#eef8f3]">
                  Invite interview
                </button>
                <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#5c4b3d]">
                  Hold
                </button>
              </div>
            </section>

            <section>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                  AI message draft
                </p>
                <span className="rounded-full bg-[#fff4e7] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9c6326]">
                  ready to send
                </span>
              </div>
              <div className="mt-3 rounded-[22px] bg-[#fcfaf5] p-4 text-sm leading-7 text-[#362d25]">
                {candidateInsight.draftMessage}
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <button className="rounded-full bg-[#1e1b16] px-4 py-2 text-sm font-semibold text-[#fff3e8]">
                  Use draft
                </button>
                <button className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#5c4b3d]">
                  Regenerate
                </button>
              </div>
            </section>

            <section>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Interview questions
              </p>
              <ol className="mt-3 space-y-2 pl-5 text-sm leading-6 text-[#362d25]">
                {interviewQuestions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </section>
          </div>
        </div>

        <div className="glass-panel rounded-[30px] px-6 py-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[#8b7155]">
                Agent trace
              </p>
              <h3 className="mt-2 text-xl font-semibold">
                Tools used for this recommendation
              </h3>
            </div>
            <span className="rounded-full bg-[#edf5f0] px-3 py-1 text-xs font-semibold text-[#295a49]">
              LangGraph style
            </span>
          </div>

          <div className="space-y-3">
            {candidateInsight.toolCalls.map((item, index) => (
              <div
                key={item}
                className="rounded-[18px] border border-[rgba(62,43,28,0.08)] bg-white/70 px-4 py-3"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b7155]">
                  Step {index + 1}
                </p>
                <p className="mt-2 text-sm font-medium text-[#2a241d]">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </main>
  );
}
