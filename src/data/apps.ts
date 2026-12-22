export interface HelmApp {
  id: string;
  name: string;
  status: "Live";
  href: string;
  previewHref?: string;
  screenshot?: string;
  screenshotAlt?: string;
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
    screenshot: "/images/apps/navarea-mobile.webp",
    screenshotAlt: "Helm.Warning mobile interface showing the global NAVAREA warnings map.",
    summary:
      "View NAVAREA navigational warnings on a world map. Helm.Warning brings together warnings from all 21 NAVAREA regions using its configured hydrographic sources.",
    metadataPrimary: "21 regions",
    problem:
      "A watchkeeper checking NAVAREA warnings may need to move between regional coordinator websites and compare bulletins published in different formats. Helm.Warning puts the warnings collected by its source pipeline on one map for review.",
    features: [
      "Displays in-force NAVAREA warnings on an interactive world map. Automated ingestion collects bulletins from the configured sources.",
      "Includes all 21 NAVAREA regions and AUSCOAST coastal warnings in its source registry.",
      "Keeps records of warning status changes, including cancellation, expiry and supersession.",
      "Flags warnings with ambiguous coordinates for human review rather than plotting an uncertain position.",
    ],
    stack:
      "Vanilla JS public portal, React admin console, Supabase (PostGIS), Python ingestion pipelines on GitHub Actions, deployed on Vercel.",
  },
  {
    id: "ports",
    name: "Helm.Ports",
    status: "Live",
    href: "https://ports.helmology.com/",
    screenshot: "/images/apps/ports-mobile.webp",
    screenshotAlt: "Helm.Ports mobile interface showing searchable port records and port details.",
    summary:
      "Search a digital directory based on the NGA Publication 150 World Port Index. Filter ports by name, country, size and facilities, then inspect available port, tide, weather and sun-moon information.",
    metadataPrimary: "NGA Pub 150",
    problem:
      "Finding a port in the NGA World Port Index can mean working through a large reference publication. Helm.Ports puts the index into a searchable directory and presents available port details alongside related context.",
    features: [
      "Search and browse port records from NGA Publication 150 in a directory with an interactive map.",
      "Search by port name, country, size or facilities, including supported alternate names.",
      "Port detail sheets show available weather, tide and sun-moon information for reference during voyage planning.",
      "Provides access to the original NGA record alongside the directory's searchable fields.",
    ],
    stack:
      "React 19, Vite, MapLibre GL, Express/Vercel serverless functions. Data from NGA Publication 150.",
  },
  {
    id: "almanac",
    name: "Helm.Almanac",
    status: "Live",
    href: "https://almanac.helmology.com/",
    screenshot: "/images/apps/almanac-mobile.webp",
    screenshotAlt: "Helm.Almanac mobile interface showing sunrise, twilight and a celestial sky view.",
    summary:
      "Browser-based nautical almanac and celestial-navigation tools for working with astronomical data, planning observations and checking compass error.",
    metadataPrimary: "Celestial navigation",
    problem:
      "Celestial navigation work can involve moving between almanac data, sky references and separate calculation tools. Helm.Almanac brings these reference and calculation workflows together in one browser-based application.",
    features: [
      "Look up astronomical information used in celestial navigation.",
      "Use celestial-navigation calculators for observation and sight-work calculations.",
      "Explore a star chart to support navigational star identification and selection.",
      "Calculate compass error using variation and deviation.",
      "Use the browser-based tools without creating an account; calculations run locally.",
    ],
    stack:
      "React 19, TypeScript and Vite, with astronomy-engine for astronomical calculations and browser-based local storage and service-worker caching.",
  },
  {
    id: "seatime",
    name: "Helm.Seatime",
    status: "Live",
    href: "https://seatime.helmology.com/",
    screenshot: "/images/apps/seatime-mobile.webp",
    screenshotAlt: "Helm.Seatime mobile dashboard showing NRI day-count progress and voyage records.",
    summary:
      "Keep voyage records and review days outside India by Indian financial year. Helm.Seatime also estimates how a planned contract may affect progress towards a selected NRI day target.",
    metadataPrimary: "Voyage & NRI tracker",
    problem:
      "Voyage dates and time outside India can span several Indian financial years. Helm.Seatime keeps those records together and lets users compare their day counts with a selected planning target.",
    features: [
      "Add voyage dates and review recorded sea time, latest departures and days outside India by financial year.",
      "Review day-count progress against the available NRI planning targets and financial-year summaries.",
      "Enter a planned sign-on date and contract duration to estimate when a selected day-count target may be reached.",
      "Use guest mode to store records on the device, or sign in to access supported manual backup and restore features.",
    ],
    stack:
      "Local-first web application with on-device voyage records and optional account authentication.",
  },
  {
    id: "pomodoro",
    name: "Helm.Pomodoro",
    status: "Live",
    href: "https://pomodoro.helmology.com/",
    screenshot: "/images/apps/pomodoro-mobile.webp",
    screenshotAlt: "Helm.Pomodoro mobile focus timer showing a 25-minute focus session.",
    summary:
      "Set a focus interval, choose a break schedule and track completed sessions. Optional soundscapes play in the browser.",
    metadataPrimary: "Focus timer",
    problem:
      "When a task needs uninterrupted attention, a visible timer gives the session a defined start and end, with breaks scheduled between rounds.",
    features: [
      "Choose from 25/5, 50/10, 52/17, 45/15 or Study presets.",
      "Switch between focus, short-break and long-break sessions.",
      "Review completed sessions, levels and daily streaks.",
      "Play optional rain, forest, ocean or brown-noise soundscapes generated in the browser.",
    ],
    stack:
      "Browser-based Pomodoro timer with locally generated focus soundscapes.",
  },
  {
    id: "tools",
    name: "Helm.Tools",
    status: "Live",
    href: "https://tools.helmology.com/",
    summary:
      "Seven browser-based bridge calculators for ETA, waypoint timing, speed, interpolation, anchorage swing radius, wind and CPA/TCPA.",
    metadataPrimary: "7 bridge calculators",
    problem:
      "Bridge calculations often mean switching between separate references or working through repeated arithmetic. Helm.Tools brings a set of common passage-planning and bridge-work calculators into one browser-based workspace.",
    features: [
      "Calculate ETA across multiple speed intervals and estimate arrival times at route waypoints.",
      "Convert distance, time and speed, and interpolate between two reference values.",
      "Estimate anchorage swinging radius from ship length and anchor cable paid out.",
      "Calculate true and apparent wind from ship movement and observed wind.",
      "Assess relative motion with CPA/TCPA calculations and a visual plot.",
      "Run calculations locally in the browser.",
      "Check all results against approved publications and vessel procedures before using them for navigation.",
    ],
    stack:
      "Browser-based bridge calculators. Calculations run locally on the device.",
  },
];

export const seriesProjects: readonly HelmSeriesProject[] = [
  { id: "distance", name: "Helm.Distance", status: "Coming soon" },
  { id: "productivity", name: "Helm.Productivity", status: "Coming soon" },
  { id: "bond", name: "Helm.Bond", status: "Coming soon" },
  { id: "fasting", name: "Helm.Fasting", status: "Coming soon" },
  { id: "nri", name: "Helm.NRI", status: "Coming soon" },
];
