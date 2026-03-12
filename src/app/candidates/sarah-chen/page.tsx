import { DemoShell } from '@/components/demo-shell';
import { CandidateCopilotPage } from '@/components/candidate-copilot-page';

export default function CandidatePage() {
  return (
    <DemoShell current="candidate">
      <CandidateCopilotPage />
    </DemoShell>
  );
}
