import { sampleWorkspace } from "./jobpilot-mock";
import type { WorkspaceState } from "./jobpilot-types";

const STORAGE_KEY = "jobpilot.local-workspace.v1";

export interface JobPilotService {
  load(): WorkspaceState;
  save(state: WorkspaceState): boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isWorkspaceState(value: unknown): value is WorkspaceState {
  if (!isRecord(value)) return false;
  return (
    value["version"] === 1 &&
    isRecord(value["profile"]) &&
    Array.isArray(value["jobs"]) &&
    Array.isArray(value["applications"]) &&
    typeof value["resumeTex"] === "string" &&
    typeof value["selectedJobId"] === "string"
  );
}

export const localJobPilotService: JobPilotService = {
  load() {
    if (typeof window === "undefined") return sampleWorkspace;
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) return sampleWorkspace;
      const parsed: unknown = JSON.parse(stored);
      return isWorkspaceState(parsed) ? parsed : sampleWorkspace;
    } catch {
      return sampleWorkspace;
    }
  },
  save(state) {
    if (typeof window === "undefined") return false;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch {
      return false;
    }
  },
};
