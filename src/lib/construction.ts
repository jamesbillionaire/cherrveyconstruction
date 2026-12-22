import type { ProjectSlug } from "@/lib/projects";

export type SitePhoto = { src: string; alt: string };
function photo(name: string, alt: string): SitePhoto {
  return { src: "/images/temporary/" + name + ".webp", alt };
}
export const photos = {
  crew: photo("crew", "Two construction workers positioning steel reinforcement on a building site"),
  atrium: photo("atrium", "Daylight falling across the glass partitions of a finished office atrium"),
  cabinets: photo("cabinets", "Equipment cabinets and overhead cable trays in a data room"),
  structure: photo("structure", "Concrete building frame with formwork and scaffolding"),
  partitions: photo("partitions", "Metal studs and exposed services during an interior renovation"),
  port: photo("port", "Cranes beside a cargo vessel at sunset"),
  concrete: photo("concrete", "Reinforced concrete columns and beams viewed from below"),
  plans: photo("plans", "A builder checking a floor plan against an interior space"),
  cranes: photo("cranes", "Tower cranes above a building site at sunset"),
  patching: photo("patching", "Blue and yellow cables terminated in a communications rack"),
  switches: photo("switches", "A network switch with active connections"),
  cameras: photo("cameras", "Outdoor security cameras mounted on a pole"),
  drawings: photo("drawings", "Architectural drawings laid out for review"),
};

// Stock photography is illustrative. Do not imply these are the actual project sites.
export const projectPhotos: Record<ProjectSlug, SitePhoto> = {
  "csc-network-rehabilitation": photos.patching,
  "ppa-structured-cabling": photos.port,
  "dti-cctv-it-room": photos.cameras,
  "ppa-data-room": photos.cabinets,
  "emb-region-ix-data-network": photos.switches,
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
      "We review the drawings, plan site access and sequence the trades. Site supervisors check materials and workmanship against the agreed specifications.",
    photo: photos.structure,
  },
  {
    id: "facility-upgrades",
    title: "Renovation & fit-out",
    nav: "Renovation & fit-out",
    summary: "Interior fit-outs, repairs and upgrades to existing facilities.",
    detail:
      "We assess existing finishes, utilities and access routes before work starts. For occupied buildings, we agree on work areas and schedules with the people who use them.",
    photo: photos.partitions,
  },
  {
    id: "structured-cabling",
    title: "Cabling & networks",
    nav: "Cabling & networks",
    summary: "Structured data cabling, network switches and wireless access.",
    detail:
      "We plan cable routes, install and label outlets, terminate connections at patch panels and configure switches and wireless access points.",
    photo: photos.patching,
  },
  {
    id: "data-room",
    title: "Data rooms",
    nav: "Data rooms",
    summary: "Equipment cabinets, grounding and cable management.",
    detail:
      "We prepare technical spaces, assemble racks and organize cabling so maintenance teams can identify and reach equipment.",
    photo: photos.cabinets,
  },
  {
    id: "cctv-security",
    title: "CCTV installation",
    nav: "CCTV installation",
    summary: "Camera installation and upgrades to existing security systems.",
    detail:
      "We review camera positions and cable routes with your team, then install the equipment and check the views and connections.",
    photo: photos.cameras,
  },
  {
    id: "testing-commissioning",
    title: "Testing & turnover",
    nav: "Testing & turnover",
    summary: "Commissioning, as-built drawings and operator training.",
    detail:
      "We test the installed systems, walk your staff through their operation and turn over the records specified in the contract.",
    photo: photos.drawings,
  },
] as const;

export const families = [
  services[0],
  services[1],
  {
    ...services[2],
    title: "Building systems",
    summary: "Network cabling, data rooms and CCTV installations.",
    photo: photos.cabinets,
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
