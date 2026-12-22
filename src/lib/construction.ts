import { HardHat, Hammer, Network, Server, Cctv, ClipboardCheck } from "lucide-react";
import type { ProjectSlug } from "@/lib/projects";

export type SitePhoto = { src: string; alt: string };
function photo(name: string, alt: string): SitePhoto {
  return { src: "/images/temporary/" + name + ".webp", alt };
}
export const photos = {
  crew: photo("crew", "Two construction workers positioning steel reinforcement on a building site"),
  atrium: photo("atrium", "Daylight falling across the glass partitions of a finished office atrium"),
  cabinets: photo("cabinets", "Equipment cabinets and overhead cable trays in a data room"),
  concrete: photo("concrete", "Reinforced concrete columns and beams viewed from below"),
  plans: photo("plans", "A builder checking a floor plan against an interior space"),
  cranes: photo("cranes", "Tower cranes above a building site at sunset"),
  drawings: photo("drawings", "Architectural drawings laid out for review"),
};

export const projectTitles: Record<ProjectSlug, string> = {
  "csc-network-rehabilitation": "Regional office network rehabilitation",
  "ppa-structured-cabling": "Port network maintenance",
  "dti-cctv-it-room": "CCTV and IT room upgrade",
  "ppa-data-room": "Building 2 data room maintenance",
  "emb-region-ix-data-network": "Data network installation",
};

export const services = [
  {
    id: "general-construction",
    title: "General construction",
    nav: "General construction",
    summary: "Building and civil works for new facilities and extensions.",
    detail:
      "We handle building and civil works for new facilities and extensions. Our supervisors coordinate trades and check materials and workmanship against the plans.",
    icon: HardHat,
  },
  {
    id: "facility-upgrades",
    title: "Renovation & fit-out",
    nav: "Renovation & fit-out",
    summary: "Interior fit-outs, repairs and upgrades to existing facilities.",
    detail:
      "We renovate interiors and upgrade existing facilities. In occupied buildings, we agree on access routes and work schedules with your team before construction starts.",
    icon: Hammer,
  },
  {
    id: "structured-cabling",
    title: "Cabling & networks",
    nav: "Cabling & networks",
    summary: "Structured data cabling, network switches and wireless access.",
    detail:
      "We plan cable routes, install and label data outlets, and connect them to patch panels. We also configure network switches and wireless access points.",
    icon: Network,
  },
  {
    id: "data-room",
    title: "Data rooms",
    nav: "Data rooms",
    summary: "Equipment cabinets, grounding and cable management.",
    detail:
      "We prepare technical rooms, install equipment racks and grounding, and organize cables so your team can trace connections during maintenance.",
    icon: Server,
  },
  {
    id: "cctv-security",
    title: "CCTV installation",
    nav: "CCTV installation",
    summary: "Camera installation and upgrades to existing security systems.",
    detail:
      "We review camera locations and coverage with your team, install or upgrade equipment, and test each camera and its connection.",
    icon: Cctv,
  },
  {
    id: "testing-commissioning",
    title: "Testing & turnover",
    nav: "Testing & turnover",
    summary: "Commissioning, as-built drawings and operator training.",
    detail:
      "We test the installed systems, train your staff and hand over the as-built drawings and records specified in your contract.",
    icon: ClipboardCheck,
  },
] as const;

export const families = [
  services[0],
  services[1],
  {
    ...services[2],
    title: "Building systems",
    summary: "Network cabling, data rooms and CCTV installations.",
  },
];
export const workSteps = [
  {
    title: "Site review",
    text: "Walk the site with your team and confirm the scope, access and constraints.",
  },
  { title: "Planning", text: "Agree on specifications, costs and the sequence of work." },
  { title: "Construction", text: "Coordinate trades and inspect the work as each stage progresses." },
  { title: "Turnover", text: "Check the finished work together and hand over the agreed records." },
];
