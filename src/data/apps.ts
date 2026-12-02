export interface HelmApp {
  id: string;
  name: string;
  status: "Live";
  href: string;
  homeLabel: string;
  summary: string;
  metadataPrimary: string;
  metadataSecondary: string;
  problem: string;
  features: readonly string[];
  stack: string;
  featured: boolean;
}

export interface HelmSeriesProject {
  id: string;
  name: string;
  status: "Coming soon";
}

export const apps: readonly HelmApp[] = [
  {
    id: "warning",
    name: "Helm.Warning",
    status: "Live",
    href: "https://navarea.helmology.com/",
    homeLabel: "Featured",
    summary:
      "Live NAVAREA navigational warnings on an interactive world map. All 21 NAVAREA regions, ingested daily from official hydrographic sources.",
    metadataPrimary: "21 regions",
    metadataSecondary: "daily ingestion",
    problem:
      "NAVAREA navigational warnings are published by 21 separate regional coordinators, each on its own national website, in different formats and update cycles. Getting the full picture means visiting dozens of sources.",
    features: [
      "Plots in-force NAVAREA warnings on an interactive world map, updated daily by automated ingestion pipelines.",
      "Covers all 21 NAVAREA regions plus AUSCOAST coastal warnings, with a per-region source registry.",
      "Preserves full warning lifecycle: active, cancelled, expired and superseded warnings keep their audit trail.",
      "Never guesses ambiguous coordinates — they are flagged for human review instead of being plotted.",
    ],
    stack:
      "Vanilla JS public portal, React admin console, Supabase (PostGIS), Python ingestion pipelines on GitHub Actions, deployed on Vercel.",
    featured: true,
  },
  {
    id: "ports",
    name: "Helm.Ports",
    status: "Live",
    href: "https://ports.helmology.com/",
    homeLabel: "Directory",
    summary:
      "A free world port directory built on the NGA Publication 150 World Port Index. Search, filter and explore ports with tide, weather and sun-moon data.",
    metadataPrimary: "NGA Pub 150",
    metadataSecondary: "free directory",
    problem:
      "The NGA World Port Index is a dense publication that is hard to search, filter or connect to live context like tides and weather.",
    features: [
      "Free port directory and interactive map built on NGA Publication 150 data.",
      "Search and filter by name, country, size and facilities, with alternate port names matched.",
      "Port detail sheets include weather, tides, and sun-moon data for passage planning.",
      "Shows the full original NGA record for every port — nothing is hidden behind the UI.",
    ],
    stack:
      "React 19, Vite, MapLibre GL, Express/Vercel serverless functions. Data from NGA Publication 150.",
    featured: false,
  },
];

export const seriesProjects: readonly HelmSeriesProject[] = [
  { id: "almanac", name: "Helm.Almanac", status: "Coming soon" },
  { id: "distance", name: "Helm.Distance", status: "Coming soon" },
  { id: "productivity", name: "Helm.Productivity", status: "Coming soon" },
  { id: "bond", name: "Helm.Bond", status: "Coming soon" },
  { id: "fasting", name: "Helm.Fasting", status: "Coming soon" },
  { id: "nri", name: "Helm.NRI", status: "Coming soon" },
];
