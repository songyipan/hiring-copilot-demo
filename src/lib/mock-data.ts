export type CandidateRiskLevel = 'low' | 'medium' | 'high';

export interface CandidateInsight {
  draftMessage: string;
  strengths: string[];
  risks: Array<{
    label: string;
    level: CandidateRiskLevel;
  }>;
  suggestedAction: string;
  summary: string;
  toolCalls: string[];
}

export interface CandidateProfile {
  appliedRole: string;
  availability: string[];
  experience: Array<{
    company: string;
    focus: string;
    period: string;
    title: string;
  }>;
  id: string;
  location: string;
  matchScore: number;
  name: string;
  skills: string[];
  stage: string;
  timeline: Array<{
    detail: string;
    time: string;
    title: string;
  }>;
}

export interface JobPostDraft {
  benefits: string[];
  callToAction: string;
  qualityChecks: string[];
  requirements: string[];
  responsibilities: string[];
  summary: string;
}

export interface JobPostForm {
  employmentType: string;
  experienceLevel: string;
  location: string;
  payRange: string;
  roleTitle: string;
  teamStyle: string;
  tone: string;
}

export const candidateProfile: CandidateProfile = {
  appliedRole: 'Bar Supervisor',
  availability: ['Weeknights', 'Friday PM', 'Saturday full day'],
  experience: [
    {
      company: 'Marlow Dining Group',
      focus: 'Floor operations, high-volume service, roster support',
      period: '2022 - Present',
      title: 'Senior Bar Attendant',
    },
    {
      company: 'Cinder Social Club',
      focus: 'Cocktail prep, VIP tables, team onboarding',
      period: '2020 - 2022',
      title: 'Bar Team Lead',
    },
  ],
  id: 'cand-1287',
  location: 'Sydney CBD',
  matchScore: 84,
  name: 'Sarah Chen',
  skills: [
    'Cocktail service',
    'POS & cash-up',
    'Shift leadership',
    'Guest recovery',
    'Training juniors',
  ],
  stage: 'Applied 2 days ago',
  timeline: [
    {
      detail: 'Imported from the Peeple app profile with verified mobile and shift history.',
      time: '09:12',
      title: 'Profile synced',
    },
    {
      detail: 'Applied to the Friday-Sunday venue lead role after viewing wage range.',
      time: '11:47',
      title: 'Application submitted',
    },
    {
      detail: 'AI copilot detected likely hospitality-lead fit with limited festival venue exposure.',
      time: '12:18',
      title: 'Auto-analysis queued',
    },
  ],
};

export const candidateInsight: CandidateInsight = {
  draftMessage:
    "Hi Sarah, thanks for applying for our Bar Supervisor role. Your leadership background and guest-facing experience look strong for this venue. We'd like to invite you to a 20-minute screening call this week to talk through high-volume service experience and weekend availability.",
  risks: [
    {
      label: 'No explicit large-venue or festival bar experience listed',
      level: 'medium',
    },
    {
      label: 'Availability is strong on evenings, but Sunday close shift is still unclear',
      level: 'low',
    },
  ],
  strengths: [
    'Shows progression from bar lead to floor-support responsibilities',
    'Candidate profile highlights training and guest recovery, both important for shift supervision',
    'Peeple app history suggests reliable attendance across hospitality shifts',
  ],
  suggestedAction: 'Invite to a screening interview and verify large-venue service exposure.',
  summary:
    'Sarah looks like a high-confidence shortlist candidate for a premium casual venue. She has the right customer-facing presence and shift leadership signals, but the employer should validate experience in high-volume rushes before moving to a paid trial.',
  toolCalls: [
    'getJobDetail(job_9012)',
    'getCandidateProfile(cand_1287)',
    'getApplicationHistory(job_9012,cand_1287)',
    'getConversationHistory(cand_1287)',
  ],
};

export const interviewQuestions = [
  'Tell me about a shift where you had to reset service quality during a rush.',
  'How do you coach junior bar staff when standards slip mid-service?',
  'What is your approach to cash-up and POS discrepancies at close?',
  'How do you handle an upset guest while keeping the bar team moving?',
];

export const jobPostForm: JobPostForm = {
  employmentType: 'Casual with weekend focus',
  experienceLevel: '2+ years hospitality leadership',
  location: 'Surry Hills, Sydney',
  payRange: '$33 - $37 / hr',
  roleTitle: 'Bar Supervisor',
  teamStyle: 'Fast-paced, warm, premium but not formal',
  tone: 'Confident and polished',
};

export const jobPostDraft: JobPostDraft = {
  benefits: [
    'Premium casual venue with a stable returning crowd',
    'Structured onboarding and clear supervisor growth pathway',
    'Strong weekend team and supportive venue manager',
  ],
  callToAction:
    'If you thrive in service-led venues and enjoy leading from the floor, apply now with your latest hospitality experience.',
  qualityChecks: [
    'Role summary is clear, but venue identity could be more specific.',
    'Good balance between leadership and hands-on service expectations.',
    'Wage range is visible, which should improve application quality.',
  ],
  requirements: [
    'At least 2 years in hospitality with exposure to team coordination or shift leadership',
    'Confident with POS, close procedures, and guest issue recovery',
    'Available for peak Thursday to Sunday service windows',
  ],
  responsibilities: [
    'Lead the floor and bar handover across peak evening service',
    'Coach junior staff in pace, presentation, and guest interaction',
    'Support the venue manager with close, stock awareness, and standards',
  ],
  summary:
    'We are hiring a service-first Bar Supervisor to lead busy evening shifts in our Surry Hills venue. This is a hands-on leadership role for someone who can keep standards high, lift team energy, and stay calm when the room gets full.',
};
