# JobPilot Career Desk

Build the frontend for JobPilot, a local-first job application assistant. Create a polished, responsive, accessible desktop-first React app with a clear sidebar and working navigation, forms, empty/loading/error statesandreusablecomponents.Views:overviewdashboardwithapplicationmetricsandnextactions;Profileforcontact details, skills, work eligibility, experience, education and job preferences; Resume studio with a LaTeX editor, job-specific tailored-resume review, PDF preview and one-page validation; Discover jobs with search, filters, job cards, source and link, relevance/matched and missing skills, salary details and a manually added job; Application workspace showing job details, truthful resume changes, readiness checklist and an Open company website / Submit button; and a progress tracker with editable stages, dates, notes and filters. The final company-site submission must be done by the user, never automatically. Show autofill as a user-initiated assisted step with a review of the site and fields before filling, not a promise that all sites work. Salary rule: strictly above 15 LPA; clearly distinguish disclosed salary from an estimate, show evidence and uncertainty for undisclosed salary, and require review rather than treating an unverified estimate as fact. Never fabricate resume facts or claim a PDF is one page until verified. Show clear statuses when functionality is not connected; do not claim demo jobs, estimates, PDFs, autofill or applications are real. Use synthetic demo data only, no real personal details. Keep data local; do not add cloud storage, analytics, authentication, backend services or secrets. Isolate mock data and service interfaces cleanly so an existing local JobPilot backend can be integrated later. Make the interface feel like a thoughtful productivity tool, with clean typography, calm neutral surfaces, a restrained blue accent and strong visual hierarchy. Do not publish or deploy.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/fb4d0479-73c2-4351-a985-e997ab0baf6f).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
