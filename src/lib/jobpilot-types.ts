export const STRICT_SALARY_FLOOR_LPA = 15;

export type ApplicationStage = "saved" | "applied" | "screening" | "interview" | "offer" | "closed";
export type SalaryDisclosure = "disclosed" | "estimate" | "undisclosed";
export type SalaryUncertainty = "low" | "medium" | "high";

export interface SalaryInfo {
  disclosure: SalaryDisclosure;
  minLpa: number | null;
  maxLpa: number | null;
  evidence: string;
  uncertainty: SalaryUncertainty | null;
  reviewed: boolean;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  workMode: string;
  employmentType: string;
  summary: string;
  source: string;
  sourceUrl: string | null;
  companyUrl: string | null;
  salary: SalaryInfo;
  skills: string[];
  missingSkills: string[];
  match: number;
  isSample: boolean;
}

export interface ProfileData {
  name: string;
  email: string;
  phone: string;
  city: string;
  workEligibility: string;
  skills: string[];
  experienceYears: string;
  experience: string;
  education: string;
  targetRoles: string;
  preferredLocations: string;
  workMode: string;
}

export interface ApplicationRecord {
  id: string;
  jobId: string;
  stage: ApplicationStage;
  stageDate: string;
  notes: string;
  checklist: string[];
  resumeChangeNotes: string;
  isSample: boolean;
}

export interface WorkspaceState {
  version: 1;
  profile: ProfileData;
  jobs: JobListing[];
  applications: ApplicationRecord[];
  resumeTex: string;
  selectedJobId: string;
}

export const APPLICATION_STAGES: { value: ApplicationStage; label: string }[] = [
  { value: "saved", label: "Saved" },
  { value: "applied", label: "Applied" },
  { value: "screening", label: "Screening" },
  { value: "interview", label: "Interview" },
  { value: "offer", label: "Offer" },
  { value: "closed", label: "Closed" },
];

export function isApplicationStage(value: string): value is ApplicationStage {
  return APPLICATION_STAGES.some((stage) => stage.value === value);
}

export function isSalaryDisclosure(value: string): value is SalaryDisclosure {
  return value === "disclosed" || value === "estimate" || value === "undisclosed";
}
