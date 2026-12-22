export const site = {
  name: "CHERRVEY Construction Services",
  shortName: "CHERRVEY",
  legalName: "CHERRVEY Construction Services",
  url: "https://www.cherrveyconstruction.com",
  domain: "cherrveyconstruction.com",
  tagline: "Building across Mindanao.",
  description: "CHERRVEY is a general contractor based in Misamis Oriental. We build and renovate facilities and install building systems for public and private clients across Mindanao.",
  foundedYear: 2021,
  founder: "Harvey John M. Pong",
  pcabNumber: "50206",
  email: "info@cherrveyconstruction.com",
  phones: [{ display: "0917 704 2069", href: "tel:+639177042069" }, { display: "0954 399 3723", href: "tel:+639543993723" }],
  address: { line: "Zone 12, Molugan", city: "El Salvador City", province: "Misamis Oriental", country: "Philippines", display: "Zone 12, Molugan, El Salvador City, Misamis Oriental" },
} as const;

export const mission = { title:"Our mission",body:"Give clients a clear scope, skilled crews and regular updates on cost, progress and workmanship." } as const;
export const vision = { title:"Our vision",body:"Grow from our base in Mindanao to serve clients nationwide by 2033, while maintaining close supervision on every site." } as const;
export const values = [
  { letter: "P", title: "Passion", body: "Take pride in the work and the care it requires." },
  { letter: "L", title: "Leadership", body: "Give clear direction and take responsibility." },
  { letter: "O", title: "Optimism", body: "Approach challenges with a practical, constructive mindset." },
  { letter: "W", title: "Work-Life Balance", body: "Respect the wellbeing of the people behind each project." },
  { letter: "I", title: "Integrity", body: "Act honestly and communicate clearly." },
  { letter: "N", title: "Nature", body: "Respect the environment and surrounding communities." },
  { letter: "G", title: "Gratitude", body: "Value the trust of clients, partners and colleagues." },
] as const;

export const capabilities = [
  { title: "Field Execution", body: "Project coordination with professional and skilled personnel, aligned with drawings, specifications and schedule." },
  { title: "Quality Control", body: "Implementation, testing and workmanship checks for construction and technical infrastructure." },
  { title: "Technology-Enabled Coordination", body: "Practical monitoring and communication between office and site." },
  { title: "Project Turnover", body: "Testing, documentation, training and as-built records where the scope requires them." },
  { title: "Institutional Experience", body: "Project experience with Philippine government and institutional clients." },
] as const;
export const organizationCapabilities = [
  { title: "Management", body: "Project leadership and client coordination." },
  { title: "Project Engineering", body: "Drawings, specifications and technical requirements." },
  { title: "QA / QC", body: "Inspection and workmanship verification." },
  { title: "Safety", body: "Site discipline and work coordination." },
  { title: "Administration", body: "Documentation and procurement support." },
  { title: "Supervision", body: "On-site direction of trades and technical crews." },
  { title: "Skilled Workers", body: "Trade and technical personnel." },
  { title: "Site Personnel", body: "Field support for installation and facility works." },
] as const;
export const credentials = [{ id: "pcab", name: "PCAB License", number: "50206", displayPublicly: true }] as const;
export const credentialsNote = "For company documents and project-specific procurement requirements, contact CHERRVEY.";
