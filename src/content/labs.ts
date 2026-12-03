export type DomainFocus = "all" | "ai" | "web" | "embedded";

export type LabId =
  | "ai-product"
  | "beacon"
  | "vehicle"
  | "cookies"
  | "disaster"
  | "credify";

export type DomainConfig = {
  id: DomainFocus;
  label: string;
  shortLabel: string;
  summary: string;
  defaultLab: LabId;
  metric: string;
};

export const domainConfigs: DomainConfig[] = [
  {
    id: "all",
    label: "All Systems",
    shortLabel: "ALL",
    summary: "2 AI internships · 5 engineering builds · Full-stack + hardware",
    defaultLab: "ai-product",
    metric: "SYS // MULTI-STACK",
  },
  {
    id: "ai",
    label: "AI Pipelines",
    shortLabel: "AI",
    summary: "Concurrent asyncio LLM pipelines, fallbacks & deterministic scoring",
    defaultLab: "ai-product",
    metric: "ASYNCIO // MULTI-LLM",
  },
  {
    id: "web",
    label: "Full-Stack Web",
    shortLabel: "WEB",
    summary: "React, TypeScript, Node/Express, MongoDB, Supabase & CloudFront",
    defaultLab: "cookies",
    metric: "EDGE // FULL-STACK",
  },
  {
    id: "embedded",
    label: "Embedded & BLE",
    shortLabel: "HW",
    summary: "ESP32-C3 wearables, I²C sensors, BLE GATT, Android & PID control",
    defaultLab: "beacon",
    metric: "RTOS // GATT + PID",
  },
];

export const projectDomainMap: Record<string, DomainFocus[]> = {
  cookies: ["web"],
  beacon: ["embedded"],
  vehicle: ["embedded"],
  disaster: ["web", "ai"],
  credify: ["web", "embedded"],
};

export const highlightDomainMap: Record<string, DomainFocus[]> = {
  "Competitive Analysis Pipeline": ["ai"],
  "Concurrent Evaluation & Deterministic Scoring": ["ai"],
  "Multi-Engine Fallback & Guardrails": ["ai"],
  "Custom Landing-Page CMS": ["web"],
  "AWS CloudFront & Cache Invalidation": ["web"],
  "DRY/KISS Refactoring & UX Polish": ["web", "ai"],
  "Technical Video Documentation": ["ai"],
  "Product Asset Restructuring": ["ai"],
};

export const skillGroupDomainMap: Record<string, DomainFocus> = {
  "Programming & AI": "ai",
  "Web & databases": "web",
  "Cloud & tools": "web",
  "Mobile & embedded": "embedded",
};

export type ArchitectureNode = {
  id: string;
  title: string;
  layer: string;
  detail: string;
  tech: string[];
};

export type LabSpec = {
  id: LabId;
  code: string;
  title: string;
  subtitle: string;
  kind:
    | "ai-sim"
    | "ble-sim"
    | "pid-sim"
    | "vrcookiez-sim"
    | "credify-sim"
    | "disaster-sim";
  nodes: ArchitectureNode[];
};

export const labSpecs: Record<LabId, LabSpec> = {
  "ai-product": {
    id: "ai-product",
    code: "LAB-00 // HUMANIZE AI",
    title: "Async LLM Evaluation & Fallback Pipeline",
    subtitle:
      "Concurrent asyncio evaluation separating non-deterministic LLM reasoning from deterministic scoring and automated Word/PDF generation.",
    kind: "ai-sim",
    nodes: [
      {
        id: "extract",
        title: "Web-Context Extractor",
        layer: "01 · Ingestion",
        detail:
          "Extracts and normalizes product/vendor evidence before prompt assembly.",
        tech: ["Python", "Structured Context"],
      },
      {
        id: "async-fanout",
        title: "asyncio Concurrent Stages",
        layer: "02 · Parallel Execution",
        detail:
          "Evaluates New Implementation, Migration, and AMS Support concurrently.",
        tech: ["asyncio", "LangChain"],
      },
      {
        id: "fallback",
        title: "Multi-Engine Fallback",
        layer: "03 · Resilience",
        detail:
          "Routes around rate limits or malformed outputs via secondary LLM engines with schema validation.",
        tech: ["Pydantic", "Multi-LLM"],
      },
      {
        id: "scoring",
        title: "Deterministic Scoring & Export",
        layer: "04 · Output",
        detail:
          "Computes normalized scores, N/A handling, effort estimates, and Word/PDF reports.",
        tech: ["Scoring Engine", "DOCX / PDF"],
      },
    ],
  },
  beacon: {
    id: "beacon",
    code: "LAB-02 // SMART SAFETY BEACON",
    title: "ESP32-C3 Wearable & BLE GATT Telemetry",
    subtitle:
      "Sensor fusion over I²C (MAX30102 + BME680 + SSD1306) streamed to an Android foreground-service alert companion.",
    kind: "ble-sim",
    nodes: [
      {
        id: "sensors",
        title: "MAX30102 + BME680",
        layer: "01 · I²C Bus",
        detail:
          "Samples PPG heart-rate signal and environmental VOC/air-quality metrics.",
        tech: ["ESP32-C3", "I²C", "C++"],
      },
      {
        id: "oled",
        title: "SSD1306 OLED + Filter",
        layer: "02 · Edge DSP",
        detail:
          "Applies noise filtering on raw optical pulse readings and renders live status on OLED.",
        tech: ["Filtered BPM", "SSD1306"],
      },
      {
        id: "gatt",
        title: "BLE GATT Characteristic Stream",
        layer: "03 · Wireless",
        detail:
          "Notifies paired Android device on telemetry intervals and immediate physical SOS interrupt.",
        tech: ["BLE GATT", "Notifications"],
      },
      {
        id: "android",
        title: "Android Foreground Companion",
        layer: "04 · Mobile Alerting",
        detail:
          "Evaluates hazard thresholds in background foreground service and fires alerts.",
        tech: ["Kotlin", "Foreground Service"],
      },
    ],
  },
  vehicle: {
    id: "vehicle",
    code: "LAB-03 // PID LINE-FOLLOWER",
    title: "Closed-Loop 8-IR PID Steering Lab",
    subtitle:
      "Tune proportional, integral, and derivative gains to observe damping behavior on an 8-channel IR sensor array.",
    kind: "pid-sim",
    nodes: [
      {
        id: "ir",
        title: "8-Channel IR Sensor Array",
        layer: "01 · Feedback",
        detail:
          "Computes weighted lateral line offset error from discrete reflectance channels.",
        tech: ["8-Ch IR", "ADC / GPIO"],
      },
      {
        id: "pid",
        title: "ESP32 PID Control Loop",
        layer: "02 · Controller",
        detail:
          "Combines proportional error, integral drift, and derivative damping into differential motor PWM.",
        tech: ["ESP32", "C / C++", "PID"],
      },
      {
        id: "driver",
        title: "TB6612FNG Dual H-Bridge",
        layer: "03 · Actuation",
        detail:
          "Modulates left/right DC motor velocity from custom power distribution circuitry.",
        tech: ["TB6612FNG", "PWM", "Custom PCB"],
      },
    ],
  },
  cookies: {
    id: "cookies",
    code: "LAB-01 // VRCOOKIEZ",
    title: "Commercial E-Commerce & Admin Architecture",
    subtitle:
      "Responsive React + Vite storefront backed by Supabase Postgres/Storage/Auth and Vercel Edge delivery.",
    kind: "vrcookiez-sim",
    nodes: [
      {
        id: "storefront",
        title: "Responsive React Storefront",
        layer: "01 · Client UI",
        detail:
          "Reusable catalog cards, mobile-first layout, and modern CSS design system.",
        tech: ["React", "Vite", "Responsive CSS"],
      },
      {
        id: "admin",
        title: "Authenticated Admin Portal",
        layer: "02 · Operations",
        detail:
          "Role-gated inventory & product media management powered by Supabase Auth policies.",
        tech: ["Supabase Auth", "RLS"],
      },
      {
        id: "supabase",
        title: "Relational Data & Media Storage",
        layer: "03 · Persistence",
        detail:
          "PostgreSQL schema for products/orders paired with bucket asset storage.",
        tech: ["PostgreSQL", "Supabase Storage"],
      },
      {
        id: "vercel",
        title: "GitHub → Vercel Edge CI/CD",
        layer: "04 · Delivery",
        detail:
          "Zero-downtime preview & production builds triggered straight from repository pushes.",
        tech: ["GitHub", "Vercel"],
      },
    ],
  },
  disaster: {
    id: "disaster",
    code: "LAB-04 // DISASTERREADY",
    title: "Modular Preparedness & Interactive Games",
    subtitle:
      "DRY/KISS refactored React + Node.js learning platform combining educational modules with interactive drills.",
    kind: "disaster-sim",
    nodes: [
      {
        id: "modules",
        title: "Interactive Learning Modules",
        layer: "01 · Curriculum",
        detail:
          "Scenario-driven preparedness guides unified through reusable DRY UI components.",
        tech: ["React", "Shared Components"],
      },
      {
        id: "games",
        title: "Preparedness Mini-Games",
        layer: "02 · Engagement",
        detail:
          "Interactive decision drills reinforcing emergency response habits.",
        tech: ["Game State", "React"],
      },
      {
        id: "api",
        title: "Node.js + Python Services",
        layer: "03 · Backend",
        detail:
          "Refactored routes and state logic eliminating duplication across endpoints.",
        tech: ["Node.js", "Python", "DRY/KISS"],
      },
    ],
  },
  credify: {
    id: "credify",
    code: "LAB-05 // CREDIFY",
    title: "Trust Verification & Fraud Alert Pipeline",
    subtitle:
      "Cross-platform web + Kotlin Android security flow backed by normalized MySQL tables and Supabase.",
    kind: "credify-sim",
    nodes: [
      {
        id: "scan",
        title: "Document Scan & Fraud Reporting",
        layer: "01 · Capture",
        detail:
          "Structured submission workflows validating document checks and suspicious communication flags.",
        tech: ["Web App", "Validation"],
      },
      {
        id: "android-alert",
        title: "Kotlin Suspicious Alert Client",
        layer: "02 · Mobile Guard",
        detail:
          "Companion Android application surfacing real-time communication safety warnings.",
        tech: ["Kotlin", "Android"],
      },
      {
        id: "mysql",
        title: "Normalized MySQL Verification Ledger",
        layer: "03 · Relational Core",
        detail:
          "Normalized tables tracking verification events, entities, and fraud report history.",
        tech: ["Node.js", "MySQL", "Supabase"],
      },
    ],
  },
};
