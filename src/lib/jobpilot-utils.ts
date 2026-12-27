import { STRICT_SALARY_FLOOR_LPA, type JobListing, type SalaryInfo } from "./jobpilot-types";

export function formatSalary(salary: SalaryInfo) {
  if (salary.disclosure === "undisclosed") return "Not disclosed";
  if (salary.minLpa === null && salary.maxLpa === null) return "Range not entered";
  const lower = salary.minLpa === null ? "—" : String(salary.minLpa);
  const upper = salary.maxLpa === null ? "—" : String(salary.maxLpa);
  return `${lower}–${upper} LPA`;
}

export function salaryRuleLabel(job: JobListing) {
  const { salary } = job;
  if (job.isSample) {
    if (salary.disclosure === "estimate") return "Sample estimate · review required";
    if (salary.disclosure === "undisclosed") return "Sample · salary unknown";
    if (salary.minLpa !== null && salary.minLpa > STRICT_SALARY_FLOOR_LPA) {
      return "Sample band above ₹15 · not verified";
    }
    return "Sample band does not clear > ₹15";
  }
  if (salary.disclosure === "estimate") {
    return salary.reviewed ? "Estimate reviewed · still unconfirmed" : "Estimate · review required";
  }
  if (salary.disclosure === "undisclosed" || salary.minLpa === null) return "Salary not verified";
  if (salary.minLpa <= STRICT_SALARY_FLOOR_LPA) return "Does not clear strict > ₹15 floor";
  if (!salary.reviewed) return "Potentially above target · review source";
  return "Above ₹15 · user-reviewed source";
}

export function isSalaryBelowFloor(job: JobListing) {
  return job.salary.disclosure === "disclosed" &&
    job.salary.minLpa !== null &&
    job.salary.minLpa <= STRICT_SALARY_FLOOR_LPA;
}

export function isEligibleSalary(job: JobListing) {
  return !job.isSample &&
    job.salary.disclosure === "disclosed" &&
    job.salary.reviewed &&
    job.salary.minLpa !== null &&
    job.salary.minLpa > STRICT_SALARY_FLOOR_LPA;
}

export function safeHttpsUrl(value: string) {
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}
