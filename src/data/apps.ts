export interface HelmApp {
  id: string;
  name: string;
  status: "Live";
  href: string;
  previewHref?: string;
  summary: string;
  metadataPrimary: string;
  problem: string;
  features: readonly string[];
  stack: string;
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
    previewHref: "https://navarea.helmology.com/?embed=map",
    summary:
      "Live NAVAREA navigational warnings on an interactive world map. All 21 NAVAREA regions, ingested daily from official hydrographic sources.",
    metadataPrimary: "21 regions",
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
  },
  {
    id: "ports",
    name: "Helm.Ports",
    status: "Live",
    href: "https://ports.helmology.com/",
    summary:
      "A free world port directory built on the NGA Publication 150 World Port Index. Search, filter and explore ports with tide, weather and sun-moon data.",
    metadataPrimary: "NGA Pub 150",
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
  },
  {
    id: "seatime",
    name: "Helm.Seatime",
    status: "Live",
    href: "https://seatime.helmology.com/",
    summary:
      "A sea-time and NRI day tracker for seafarers. Log voyages, follow days outside India across financial years, and estimate when a planned contract may meet a selected NRI day target.",
    metadataPrimary: "Voyage & NRI tracker",
    problem:
      "Seafarers need a reliable way to keep voyage dates together and understand how days outside India accumulate across financial years, especially when planning contracts around an NRI day target.",
    features: [
      "Record voyages and track sea days, latest departures and days outside India by financial year.",
      "Compare progress against selectable NRI day targets and view a financial-year overview.",
      "Estimate a target milestone from planned sign-on dates and contract durations.",
      "Start in offline guest mode with local device storage, or sign in to use the online account flow.",
    ],
    stack:
      "Local-first web application with on-device voyage records and optional account authentication.",
  },
  {
    id: "pomodoro",
    name: "Helm.Pomodoro",
    status: "Live",
    href: "https://pomodoro.helmology.com/",
    summary:
      "A focused-work Pomodoro timer with task planning, configurable focus and break presets, session tracking, and optional browser-based soundscapes.",
    metadataPrimary: "Focus timer",
    problem:
      "Long work sessions can become fragmented without a clear rhythm for focused work and breaks. A dedicated timer helps structure sessions and keep attention on the task at hand.",
    features: [
      "Start focused work sessions with 25/5, 50/10, 52/17, 45/15, or Study presets.",
      "Switch between focus, short-break and long-break modes.",
      "Track completed sessions, levels and daily streaks.",
      "Use optional rain, forest, ocean and brown-noise soundscapes generated locally in the browser.",
    ],
    stack:
      "Browser-based Pomodoro timer with locally generated focus soundscapes.",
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
