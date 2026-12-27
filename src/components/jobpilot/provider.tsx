import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { localJobPilotService } from "@/lib/jobpilot-service";
import type { ApplicationRecord, JobListing, ProfileData, WorkspaceState } from "@/lib/jobpilot-types";

interface JobPilotContextValue {
  workspace: WorkspaceState;
  isReady: boolean;
  storageAvailable: boolean;
  updateProfile: (profile: ProfileData) => void;
  updateResume: (resumeTex: string) => void;
  selectJob: (jobId: string) => void;
  addJob: (job: Omit<JobListing, "id">) => void;
  updateJob: (jobId: string, changes: Partial<Omit<JobListing, "id">>) => void;
  ensureApplication: (jobId: string) => void;
  updateApplication: (jobId: string, changes: Partial<Omit<ApplicationRecord, "id" | "jobId">>) => void;
}

const JobPilotContext = createContext<JobPilotContextValue | null>(null);

export function JobPilotProvider({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState<WorkspaceState>(() => localJobPilotService.load());
  const [isReady, setIsReady] = useState(false);
  const [storageAvailable, setStorageAvailable] = useState(true);

  useEffect(() => {
    setWorkspace(localJobPilotService.load());
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    setStorageAvailable(localJobPilotService.save(workspace));
  }, [workspace, isReady]);

  const value: JobPilotContextValue = {
    workspace,
    isReady,
    storageAvailable,
    updateProfile: (profile) => setWorkspace((current) => ({ ...current, profile })),
    updateResume: (resumeTex) => setWorkspace((current) => ({ ...current, resumeTex })),
    selectJob: (selectedJobId) => setWorkspace((current) => ({ ...current, selectedJobId })),
    addJob: (job) => {
      const id = `local-role-${Date.now()}`;
      setWorkspace((current) => ({
        ...current,
        jobs: [{ ...job, id }, ...current.jobs],
        selectedJobId: id,
      }));
    },
    updateJob: (jobId, changes) => {
      setWorkspace((current) => ({
        ...current,
        jobs: current.jobs.map((job) => (job.id === jobId ? { ...job, ...changes } : job)),
      }));
    },
    ensureApplication: (jobId) => {
      setWorkspace((current) => {
        if (current.applications.some((application) => application.jobId === jobId)) {
          return { ...current, selectedJobId: jobId };
        }
        const job = current.jobs.find((candidate) => candidate.id === jobId);
        if (!job) return current;
        const newApplication: ApplicationRecord = {
          id: `local-application-${Date.now()}`,
          jobId,
          stage: "saved",
          stageDate: new Date().toISOString().slice(0, 10),
          notes: "",
          checklist: [],
          resumeChangeNotes: "",
          isSample: job.isSample,
        };
        return {
          ...current,
          applications: [newApplication, ...current.applications],
          selectedJobId: jobId,
        };
      });
    },
    updateApplication: (jobId, changes) => {
      setWorkspace((current) => ({
        ...current,
        applications: current.applications.map((application) =>
          application.jobId === jobId ? { ...application, ...changes } : application,
        ),
      }));
    },
  };

  return <JobPilotContext.Provider value={value}>{children}</JobPilotContext.Provider>;
}

export function useJobPilot() {
  const context = useContext(JobPilotContext);
  if (!context) throw new Error("useJobPilot must be used inside JobPilotProvider");
  return context;
}
