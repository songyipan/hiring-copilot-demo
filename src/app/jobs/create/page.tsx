import { DemoShell } from '@/components/demo-shell';
import { JobCopilotPage } from '@/components/job-copilot-page';

export default function CreateJobPage() {
  return (
    <DemoShell current="job">
      <JobCopilotPage />
    </DemoShell>
  );
}
