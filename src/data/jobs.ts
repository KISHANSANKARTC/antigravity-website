export interface Job {
  id: string;
  title: string;
  location: string;
  serviceLine: string;
  type: string;
  seniority: string;
  salary: string;
  postedDate: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  niceToHaves?: string[];
  whatWeOffer?: string[];
  clientInfo?: string;
  closingDate?: string;
}

export const seedJobs: Job[] = [
  {
    id: "senior-oracle-fusion-consultant",
    title: "Senior Oracle Fusion Consultant",
    location: "Dubai, United Arab Emirates",
    serviceLine: "Recruitment Solutions",
    type: "Permanent",
    seniority: "Senior",
    salary: "Competitive",
    postedDate: "2026-05-05",
    summary: "Leading regional bank seeks a Senior Oracle Fusion Consultant to support a multi-year ERP transformation. Hands-on configuration experience across Financials and SCM essential.",
    responsibilities: [
      "Lead functional design workshops with business stakeholders",
      "Configure Oracle Fusion Financials and SCM modules",
      "Mentor junior team members and act as solution lead on workstreams",
      "Partner with the SI on integration and go-live readiness"
    ],
    requirements: [
      "7+ years Oracle ERP experience, with at least 3 years on Fusion",
      "Prior delivery experience in the GCC banking sector",
      "Strong written and spoken English",
      "Bachelor’s degree in a relevant field"
    ],
    niceToHaves: [
      "Arabic language",
      "Experience with Oracle Cloud Infrastructure"
    ],
    whatWeOffer: [
      "Competitive salary and benefits package",
      "Relocation assistance if required",
      "Work on some of the largest transformation projects in the region"
    ],
    clientInfo: "A leading regional bank in the UAE.",
    closingDate: "2026-06-05"
  },
  {
    id: "rpo-recruiter-technology",
    title: "RPO Recruiter, Technology",
    location: "Riyadh, Saudi Arabia",
    serviceLine: "HR as a Service · RPO",
    type: "Contract",
    seniority: "Mid",
    salary: "Competitive",
    postedDate: "2026-05-01",
    summary: "Marc Ellis is hiring an RPO Recruiter to embed full-time with a Riyadh-based client across a major technology hiring programme. You will work as part of the client’s internal TA team, with full Marc Ellis support behind you.",
    responsibilities: [
      "Manage the end-to-end recruitment lifecycle for technology roles",
      "Build longlists within 24 hours and shortlists within 72 hours",
      "Deliver against agreed SLAs and KPIs",
      "Represent Marc Ellis on-site with professionalism"
    ],
    requirements: [
      "4+ years technology recruitment experience",
      "Prior RPO or in-house experience",
      "Saudi market experience strongly preferred",
      "Comfort working to clear monthly hire targets"
    ],
    clientInfo: "Riyadh-based technology firm.",
    closingDate: "2026-05-30"
  },
  {
    id: "cybersecurity-architect",
    title: "Cybersecurity Architect",
    location: "Doha, Qatar",
    serviceLine: "Managed Services",
    type: "Permanent",
    seniority: "Senior",
    salary: "Competitive",
    postedDate: "2026-05-04",
    summary: "A Marc Ellis Managed Services client in the Qatari banking sector is hiring a Cybersecurity Architect to lead the design of their next-generation security architecture across cloud and on-premise environments.",
    responsibilities: [
      "Design end-to-end security architectures aligned with regulatory requirements",
      "Lead vendor selection and proof-of-concept work",
      "Partner with the CISO on board-level reporting"
    ],
    requirements: [
      "10+ years in cybersecurity, with at least 3 in an architect-level role",
      "Strong knowledge of cloud security across AWS or Azure",
      "Industry certifications such as CISSP, CISM or SABSA"
    ],
    clientInfo: "Qatari banking sector client.",
    closingDate: "2026-06-04"
  }
];
