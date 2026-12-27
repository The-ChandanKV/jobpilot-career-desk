import type { ApplicationRecord, JobListing, WorkspaceState } from "./jobpilot-types";

export const sampleJobs: JobListing[] = [
  {
    id: "sample-role-1",
    title: "Product Analyst",
    company: "Northstar Labs",
    location: "Bengaluru",
    workMode: "Hybrid",
    employmentType: "Full-time",
    summary: "Synthetic role record for exploring the review workflow. It is not sourced from a real employer.",
    source: "JobPilot sample feed",
    sourceUrl: null,
    companyUrl: null,
    salary: {
      disclosure: "disclosed",
      minLpa: 18,
      maxLpa: 24,
      evidence: "Synthetic disclosed-band example only; no employer posting was checked.",
      uncertainty: null,
      reviewed: false,
    },
    skills: ["SQL", "Product analytics", "A/B testing"],
    missingSkills: ["Python"],
    match: 86,
    isSample: true,
  },
  {
    id: "sample-role-2",
    title: "Data Operations Analyst",
    company: "Harborline",
    location: "Pune",
    workMode: "Remote",
    employmentType: "Full-time",
    summary: "Synthetic role record used to demonstrate salary uncertainty and human review.",
    source: "JobPilot sample feed",
    sourceUrl: null,
    companyUrl: null,
    salary: {
      disclosure: "estimate",
      minLpa: 17,
      maxLpa: 22,
      evidence: "No external evidence available. Synthetic estimate only.",
      uncertainty: "high",
      reviewed: false,
    },
    skills: ["SQL", "Reporting", "Data quality"],
    missingSkills: ["dbt", "Python"],
    match: 78,
    isSample: true,
  },
  {
    id: "sample-role-3",
    title: "Business Analyst",
    company: "Maple Works",
    location: "Chennai",
    workMode: "On-site",
    employmentType: "Full-time",
    summary: "Synthetic role record showing why a minimum of exactly 15 LPA does not clear a strict >15 LPA rule.",
    source: "JobPilot sample feed",
    sourceUrl: null,
    companyUrl: null,
    salary: {
      disclosure: "disclosed",
      minLpa: 15,
      maxLpa: 20,
      evidence: "Synthetic band example only; no employer posting was checked.",
      uncertainty: null,
      reviewed: false,
    },
    skills: ["Requirements analysis", "SQL"],
    missingSkills: ["Power BI", "Stakeholder research"],
    match: 71,
    isSample: true,
  },
  {
    id: "sample-role-4",
    title: "Research Associate",
    company: "Cedarframe",
    location: "Bengaluru",
    workMode: "Hybrid",
    employmentType: "Full-time",
    summary: "Synthetic role record with no salary information; it cannot be counted as above the salary floor.",
    source: "JobPilot sample feed",
    sourceUrl: null,
    companyUrl: null,
    salary: {
      disclosure: "undisclosed",
      minLpa: null,
      maxLpa: null,
      evidence: "No evidence available in this synthetic record.",
      uncertainty: "high",
      reviewed: false,
    },
    skills: ["Research", "SQL"],
    missingSkills: ["Python", "Experiment design"],
    match: 66,
    isSample: true,
  },
];

export const sampleApplications: ApplicationRecord[] = [
  {
    id: "sample-application-1",
    jobId: "sample-role-1",
    stage: "saved",
    stageDate: "2026-12-18",
    notes: "Example tracker note. This is not a real application.",
    checklist: [],
    resumeChangeNotes: "",
    isSample: true,
  },
  {
    id: "sample-application-2",
    jobId: "sample-role-2",
    stage: "interview",
    stageDate: "2026-12-11",
    notes: "Synthetic interview-stage example only.",
    checklist: [],
    resumeChangeNotes: "",
    isSample: true,
  },
  {
    id: "sample-application-3",
    jobId: "sample-role-3",
    stage: "applied",
    stageDate: "2026-12-05",
    notes: "Synthetic status only; no application was submitted.",
    checklist: [],
    resumeChangeNotes: "",
    isSample: true,
  },
];

export const sampleWorkspace: WorkspaceState = {
  version: 1,
  profile: {
    name: "Sample Candidate",
    email: "candidate@example.test",
    phone: "",
    city: "",
    workEligibility: "Unconfirmed",
    skills: ["SQL", "Product analytics", "A/B testing"],
    experienceYears: "",
    experience: "",
    education: "",
    targetRoles: "Product Analyst, Data Analyst",
    preferredLocations: "Bengaluru, Remote",
    workMode: "Hybrid or remote",
  },
  jobs: sampleJobs,
  applications: sampleApplications,
  resumeTex: String.raw`\documentclass[10pt]{article}
\begin{document}
% Keep only facts you can verify.
\section*{Summary}
% Add a summary based on your verified experience.
\section*{Experience}
% Add truthful roles, dates, and outcomes.
\section*{Education}
% Add verified education details.
\section*{Skills}
% Keep only skills you can substantiate.
\end{document}`,
  selectedJobId: "sample-role-1",
};
