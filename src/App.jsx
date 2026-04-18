import React, { useMemo, useState } from "react";

const BUCKETS = [
  { key: "Mini", teamMax: 3, headcountMax: 50 },
  { key: "Small", teamMax: 10, headcountMax: 100 },
  { key: "Medium", teamMax: 20, headcountMax: 500 },
  { key: "Large", teamMax: 40, headcountMax: 2000 },
  { key: "Enterprise", teamMax: 70, headcountMax: 5000 },
];

const PACKAGE_MODULES = [
  {
    id: "core-recruitment",
    label: "Core Recruitment Module",
    prices: {
      Mini: 126250,
      Small: 202000,
      Medium: 325000,
      Large: 1022000,
      Enterprise: 2100000,
    },
  },
  {
    id: "agency-delivery",
    label: "Agency & Delivery Partner Addon",
    prices: {
      Mini: 4500,
      Small: 4500,
      Medium: 7600,
      Large: 25000,
      Enterprise: 54000,
    },
  },
  {
    id: "succession-addon",
    label: "Succession Planning Addon",
    prices: {
      Mini: 19615,
      Small: 25500,
      Medium: 34000,
      Large: 110400,
      Enterprise: 251000,
    },
  },
  {
    id: "grow-addon",
    label: "Grow & Talent Marketplace Addon",
    prices: {
      Mini: 38961,
      Small: 60000,
      Medium: 92800,
      Large: 516000,
      Enterprise: 571700,
    },
  },
  {
    id: "vip-addon",
    label: "VIP Referral Addon",
    prices: {
      Mini: 2339,
      Small: 7251,
      Medium: 23928,
      Large: 78965,
      Enterprise: 157930,
    },
  },
];

const INDIVIDUAL_MODULES = [
  {
    id: "succession",
    label: "Succession Planning",
    prices: {
      Mini: 63307,
      Small: 87500,
      Medium: 119000,
      Large: 276000,
      Enterprise: 502000,
    },
  },
  {
    id: "grow",
    label: "Grow & Talent Marketplace",
    prices: {
      Mini: 140000,
      Small: 210000,
      Medium: 324800,
      Large: 1290000,
      Enterprise: 1427500,
    },
  },
  {
    id: "vip",
    label: "VIP Referral",
    prices: {
      Mini: 17264,
      Small: 36255,
      Medium: 95712,
      Large: 197412,
      Enterprise: 315830,
    },
  },
];

const TECHNOLOGY_GROUPS = [
  {
    label: "Recruitment Technologies",
    items: [
      {
        id: "job-posting",
        label: "Job Posting",
        tech: { Mini: 245.3333, Small: 400, Medium: 1350, Large: 4000, Enterprise: 14000 },
        llm: { Mini: 0.16, Small: 0.6, Medium: 2, Large: 8, Enterprise: 30 },
      },
      {
        id: "cv-parsing",
        label: "CV Parsing (AI Parser)",
        tech: { Mini: 8832, Small: 14400, Medium: 43200, Large: 192000, Enterprise: 504000 },
        llm: { Mini: 12, Small: 45, Medium: 150, Large: 750, Enterprise: 2250 },
      },
      {
        id: "candidate-matching",
        label: "Candidate Matching (AI Matcher)",
        tech: { Mini: 3827.2, Small: 6240, Medium: 9400, Large: 25200, Enterprise: 57600 },
        llm: { Mini: 60, Small: 225, Medium: 375, Large: 1350, Enterprise: 3000 },
      },
      {
        id: "ai-interviews",
        label: "AI Interviews",
        tech: { Mini: 5520, Small: 9000, Medium: 13500, Large: 48000, Enterprise: 105000 },
        llm: { Mini: 52, Small: 195, Medium: 325, Large: 1560, Enterprise: 3250 },
      },
      {
        id: "documents-ocr",
        label: "Documents OCR Analysis",
        tech: { Mini: 736, Small: 1200, Medium: 4050, Large: 9600, Enterprise: 18900 },
        llm: { Mini: 5.6, Small: 21, Medium: 79, Large: 300, Enterprise: 473 },
      },
      {
        id: "ai-summary",
        label: "AI Summary Generations",
        tech: { Mini: 306.6667, Small: 500, Medium: 2250, Large: 8000, Enterprise: 26250 },
        llm: { Mini: 2.6, Small: 9.75, Medium: 49, Large: 180, Enterprise: 731 },
      },
      {
        id: "ai-assessment-generation",
        label: "AI Assessment Generation",
        tech: { Mini: 138, Small: 120, Medium: 270, Large: 480, Enterprise: 1260 },
        llm: { Mini: 0.12, Small: 0.45, Medium: 2, Large: 7, Enterprise: 14 },
      },
      {
        id: "ai-assessment-evaluator",
        label: "AI Assessment Evaluator",
        tech: { Mini: 40616.16, Small: 66222, Medium: 118800, Large: 187200, Enterprise: 840000 },
        llm: { Mini: 360, Small: 1350, Medium: 2250, Large: 4500, Enterprise: 9000 },
      },
      {
        id: "jd-wizard",
        label: "Opportunity (JD) Wizard",
        tech: { Mini: 184, Small: 300, Medium: 1080, Large: 2880, Enterprise: 5040 },
        llm: { Mini: 0.16, Small: 0.6, Medium: 2, Large: 7, Enterprise: 14 },
      },
    ],
  },
  {
    label: "Succession Technologies",
    items: [
      {
        id: "critical-role-identification",
        label: "Critical Role Identification",
        tech: { Mini: 195.776, Small: 319, Medium: 1436, Large: 4785, Enterprise: 9765 },
        llm: { Mini: 0.48, Small: 1.8, Medium: 9, Large: 34, Enterprise: 79 },
      },
      {
        id: "employee-profile-analysis",
        label: "Employee Profile Analysis",
        tech: { Mini: 440.864, Small: 719, Medium: 3773, Large: 13412, Enterprise: 26816 },
        llm: { Mini: 0.96, Small: 3.6, Medium: 21, Large: 84, Enterprise: 192 },
      },
      {
        id: "successor-recommendation",
        label: "Successor Recommendation",
        tech: { Mini: 48.576, Small: 79, Medium: 356, Large: 1185, Enterprise: 2415 },
        llm: { Mini: 0.8, Small: 3, Medium: 15, Large: 56, Enterprise: 131 },
      },
    ],
  },
  {
    label: "Grow & Talent Marketplace Technologies",
    items: [
      {
        id: "learning-plans",
        label: "AI-Generated Learning Plans",
        tech: { Mini: 1452.864, Small: 2369, Medium: 9708, Large: 32355, Enterprise: 59755 },
        llm: { Mini: 2.4, Small: 9, Medium: 45, Large: 169, Enterprise: 356 },
      },
      {
        id: "lms-generate-course",
        label: "LMS Generate Course",
        tech: { Mini: 138, Small: 120, Medium: 270, Large: 480, Enterprise: 1680 },
        llm: { Mini: 0.02, Small: 0.075, Medium: 0, Large: 2, Enterprise: 9 },
      },
      {
        id: "mentor-matching",
        label: "Mentor Matching",
        tech: { Mini: 1766.4, Small: 2880, Medium: 8700, Large: 23040, Enterprise: 50400 },
        llm: { Mini: 4.8, Small: 18, Medium: 60, Large: 180, Enterprise: 450 },
      },
      {
        id: "ai-translation",
        label: "AI Translation",
        tech: { Mini: 368, Small: 600, Medium: 850, Large: 2640, Enterprise: 4950 },
        llm: { Mini: 0.2, Small: 0.75, Medium: 2, Large: 8, Enterprise: 25 },
      },
    ],
  },
  {
    label: "Workforce Planning Technologies",
    items: [
      {
        id: "staff-allocation",
        label: "Staff Allocation",
        tech: { Mini: 35573.33, Small: 58000, Medium: 104000, Large: 192000, Enterprise: 320000 },
        llm: { Mini: 10, Small: 37.5, Medium: 188, Large: 375, Enterprise: 750 },
      },
      {
        id: "staff-forecasting",
        label: "Staff Forecasting",
        tech: { Mini: 83413.33, Small: 136207, Medium: 258000, Large: 412000, Enterprise: 760000 },
        llm: { Mini: 10, Small: 37.5, Medium: 188, Large: 375, Enterprise: 750 },
      },
    ],
  },
];

const MODULE_TO_TECH_GROUPS = {
  "core-recruitment": ["Recruitment Technologies"],
  "agency-delivery": [],
  "succession-addon": ["Succession Technologies"],
  "grow-addon": ["Grow & Talent Marketplace Technologies"],
  "vip-addon": [],
  succession: ["Succession Technologies"],
  grow: ["Grow & Talent Marketplace Technologies"],
  vip: [],
};

const MODULE_TO_EXTRA_TECH_ITEM_IDS = {
  "core-recruitment": [],
  "agency-delivery": [],
  "succession-addon": [],
  "grow-addon": [
    "job-posting",
    "candidate-matching",
    "jd-wizard",
    "ai-assessment-generation",
    "ai-assessment-evaluator",
  ],
  "vip-addon": [],
  succession: [],
  grow: [
    "job-posting",
    "candidate-matching",
    "jd-wizard",
    "ai-assessment-generation",
    "ai-assessment-evaluator",
  ],
  vip: [],
};

const ALL_TECH_ITEMS = TECHNOLOGY_GROUPS.flatMap((group) =>
  group.items.map((item) => ({
    ...item,
    sourceGroupLabel: group.label,
  }))
);

const TECHNOLOGY_LIMITS = {
  "job-posting": {
    tech: { Mini: 11, Small: 40, Medium: 150, Large: 500, Enterprise: 2000 },
    llm: { Mini: 0.02, Small: 0.08, Medium: 0.3, Large: 1, Enterprise: 4 },
  },
  "cv-parsing": {
    tech: { Mini: 800, Small: 3000, Medium: 10000, Large: 50000, Enterprise: 150000 },
    llm: { Mini: 1.6, Small: 6, Medium: 20, Large: 100, Enterprise: 300 },
  },
  "candidate-matching": {
    tech: { Mini: 3200, Small: 12000, Medium: 20000, Large: 60000, Enterprise: 160000 },
    llm: { Mini: 8, Small: 30, Medium: 50, Large: 180, Enterprise: 400 },
  },
  "ai-interviews": {
    tech: { Mini: 160, Small: 600, Medium: 1000, Large: 4000, Enterprise: 10000 },
    llm: { Mini: 0.8, Small: 3, Medium: 5, Large: 24, Enterprise: 50 },
  },
  "documents-ocr": {
    tech: { Mini: 1067, Small: 4000, Medium: 15000, Large: 40000, Enterprise: 90000 },
    llm: { Mini: 0.75, Small: 2.8, Medium: 10.5, Large: 40, Enterprise: 63 },
  },
  "ai-summary": {
    tech: { Mini: 267, Small: 1000, Medium: 5000, Large: 20000, Enterprise: 75000 },
    llm: { Mini: 0.35, Small: 1.3, Medium: 6.5, Large: 24, Enterprise: 97.5 },
  },
  "critical-role-identification": {
    tech: { Mini: 21, Small: 80, Medium: 400, Large: 1500, Enterprise: 3500 },
    llm: { Mini: 0.06, Small: 0.24, Medium: 1.2, Large: 4.5, Enterprise: 10.5 },
  },
  "employee-profile-analysis": {
    tech: { Mini: 32, Small: 120, Medium: 700, Large: 2800, Enterprise: 6400 },
    llm: { Mini: 0.13, Small: 0.48, Medium: 2.8, Large: 11.2, Enterprise: 25.6 },
  },
  "successor-recommendation": {
    tech: { Mini: 21, Small: 80, Medium: 400, Large: 1500, Enterprise: 3500 },
    llm: { Mini: 0.11, Small: 0.4, Medium: 2, Large: 7.5, Enterprise: 17.5 },
  },
  "learning-plans": {
    tech: { Mini: 64, Small: 240, Medium: 1200, Large: 4500, Enterprise: 9500 },
    llm: { Mini: 0.32, Small: 1.2, Medium: 6, Large: 22.5, Enterprise: 47.5 },
  },
  "ai-assessment-generation": {
    tech: { Mini: 10, Small: 20, Medium: 50, Large: 100, Enterprise: 300 },
    llm: { Mini: 0.02, Small: 0.06, Medium: 0.3, Large: 0.9, Enterprise: 1.8 },
  },
  "ai-assessment-evaluator": {
    tech: { Mini: 2400, Small: 9000, Medium: 22000, Large: 39000, Enterprise: 200000 },
    llm: { Mini: 48, Small: 180, Medium: 300, Large: 600, Enterprise: 1200 },
  },
  "jd-wizard": {
    tech: { Mini: 7, Small: 25, Medium: 100, Large: 300, Enterprise: 600 },
    llm: { Mini: 0.02, Small: 0.08, Medium: 0.3, Large: 0.9, Enterprise: 1.8 },
  },
  "lms-generate-course": {
    tech: { Mini: 5, Small: 10, Medium: 25, Large: 50, Enterprise: 200 },
    llm: { Mini: 0.003, Small: 0.01, Medium: 0.06, Large: 0.3, Enterprise: 1.2 },
  },
  "mentor-matching": {
    tech: { Mini: 160, Small: 600, Medium: 2000, Large: 6000, Enterprise: 15000 },
    llm: { Mini: 0.64, Small: 2.4, Medium: 8, Large: 24, Enterprise: 60 },
  },
  "ai-translation": {
    tech: { Mini: 80, Small: 300, Medium: 500, Large: 1650, Enterprise: 3300 },
    llm: { Mini: 0.03, Small: 0.1, Medium: 0.33, Large: 1, Enterprise: 3.3 },
  },
  "staff-allocation": {
    tech: { Mini: 267, Small: 1000, Medium: 2000, Large: 4000, Enterprise: 8000 },
    llm: { Mini: 1.33, Small: 5, Medium: 25, Large: 50, Enterprise: 100 },
  },
  "staff-forecasting": {
    tech: { Mini: 267, Small: 1000, Medium: 2000, Large: 4000, Enterprise: 8000 },
    llm: { Mini: 1.33, Small: 5, Medium: 25, Large: 50, Enterprise: 100 },
  },
};

function roundPriceForDisplay(value) {
  if (value >= 100000) return Math.round(value / 1000) * 1000;
  if (value >= 10000) return Math.round(value / 100) * 100;
  if (value >= 1000) return Math.round(value / 50) * 50;
  if (value >= 100) return Math.round(value / 10) * 10;
  if (value >= 10) return Math.round(value / 5) * 5;
  return Math.round(value);
}

function roundLimitForDisplay(value) {
  if (value >= 100000) return Math.round(value / 10000) * 10000;
  if (value >= 10000) return Math.round(value / 1000) * 1000;
  if (value >= 1000) return Math.round(value / 100) * 100;
  if (value >= 100) return Math.round(value / 10) * 10;
  if (value >= 10) return Math.round(value / 5) * 5;
  return Math.round(value);
}

function formatLimitValue(value) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(roundLimitForDisplay(value));
}

function getTechnologyUnitLabel(itemId) {
  const labels = {
    "job-posting": "jobs",
    "cv-parsing": "CV parses",
    "candidate-matching": "matchings",
    "ai-interviews": "interviews",
    "documents-ocr": "documents",
    "ai-summary": "summaries",
    "critical-role-identification": "critical roles",
    "employee-profile-analysis": "profiles",
    "successor-recommendation": "recommendations",
    "learning-plans": "learning plans",
    "ai-assessment-generation": "assessments",
    "ai-assessment-evaluator": "evaluations",
    "jd-wizard": "JDs",
    "lms-generate-course": "courses",
    "mentor-matching": "mentor matchings",
    "ai-translation": "translations",
    "staff-allocation": "allocations",
    "staff-forecasting": "forecasts",
  };

  return labels[itemId] || "units";
}

function getTechnologyLimitText(itemId, bucketKey) {
  const limits = TECHNOLOGY_LIMITS[itemId];

  if (!limits) {
    return "";
  }

  return `${formatLimitValue(limits.tech[bucketKey])} ${getTechnologyUnitLabel(itemId)}`;
}

function getTechnologyRateCardCell(item, bucketKey) {
  const mergedPrice = item.tech[bucketKey] + item.llm[bucketKey];

  return {
    priceText: formatMoney(mergedPrice),
    limitText: getTechnologyLimitText(item.id, bucketKey),
  };
}

const ONE_TIME_DEPLOYMENT_FEE = 150000;

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

function formatMoney(value) {
  return money.format(roundPriceForDisplay(value));
}

function getBucketIndexByTeam(team) {
  return BUCKETS.findIndex((bucket) => team <= bucket.teamMax);
}

function getBucketIndexByHeadcount(headcount) {
  return BUCKETS.findIndex((bucket) => headcount <= bucket.headcountMax);
}

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <span className="text-slate-300">{label}</span>
      <span className="text-right font-medium text-white">{value}</span>
    </div>
  );
}

export default function DeploymentPricingCalculator() {
  const [deploymentType, setDeploymentType] = useState("single");
  const [teamCount, setTeamCount] = useState(1);
  const [headcount, setHeadcount] = useState(10);
  const [selectedPackageModules, setSelectedPackageModules] = useState(["core-recruitment", "agency-delivery"]);
  const [selectedIndividualModule, setSelectedIndividualModule] = useState("succession");

  const teamBucketIndex = useMemo(() => {
    const value = Number(teamCount || 0);
    const index = getBucketIndexByTeam(value);
    return index === -1 ? BUCKETS.length - 1 : index;
  }, [teamCount]);

  const headcountBucketIndex = useMemo(() => {
    const value = Number(headcount || 0);
    const index = getBucketIndexByHeadcount(value);
    return index === -1 ? BUCKETS.length - 1 : index;
  }, [headcount]);

  const selectedBucket = BUCKETS[Math.max(teamBucketIndex, headcountBucketIndex)];
  const isAboveSourceRange = Number(teamCount) > 70 || Number(headcount) > 5000;

  const selectedModuleItems = useMemo(() => {
    if (deploymentType === "single") {
      return PACKAGE_MODULES.filter((item) => selectedPackageModules.includes(item.id)).map((item) => ({
        label: item.label,
        price: item.prices[selectedBucket.key],
      }));
    }

    const selected = INDIVIDUAL_MODULES.find((item) => item.id === selectedIndividualModule);
    return selected
      ? [
          {
            label: selected.label,
            price: selected.prices[selectedBucket.key],
          },
        ]
      : [];
  }, [deploymentType, selectedPackageModules, selectedIndividualModule, selectedBucket.key]);

  const selectedTechnologySections = useMemo(() => {
    const activeModules =
      deploymentType === "single"
        ? selectedPackageModules
            .map((moduleId) => PACKAGE_MODULES.find((item) => item.id === moduleId))
            .filter(Boolean)
            .map((item) => ({ id: item.id, label: item.label }))
        : INDIVIDUAL_MODULES.filter((item) => item.id === selectedIndividualModule).map((item) => ({ id: item.id, label: item.label }));

    const assignedTechItemIds = new Set();

    return activeModules.map((module) => {
      const relevantGroupLabels = MODULE_TO_TECH_GROUPS[module.id] || [];
      const extraItemIds = MODULE_TO_EXTRA_TECH_ITEM_IDS[module.id] || [];

      const items = ALL_TECH_ITEMS.filter(
        (item) => relevantGroupLabels.includes(item.sourceGroupLabel) || extraItemIds.includes(item.id)
      )
        .filter((item) => {
          if (assignedTechItemIds.has(item.id)) {
            return false;
          }
          assignedTechItemIds.add(item.id);
          return true;
        })
        .map((item) => ({
          id: item.id,
          label: item.label,
          mergedPrice: item.tech[selectedBucket.key] + item.llm[selectedBucket.key],
          limitText: getTechnologyLimitText(item.id, selectedBucket.key),
        }));

      return {
        moduleLabel: module.label,
        items,
      };
    });
  }, [deploymentType, selectedPackageModules, selectedIndividualModule, selectedBucket.key]);

  const moduleTotal = selectedModuleItems.reduce((sum, item) => sum + item.price, 0);
  const technologyTotal = selectedTechnologySections
    .flatMap((section) => section.items)
    .reduce((sum, item) => sum + item.mergedPrice, 0);
  const deploymentFee = ONE_TIME_DEPLOYMENT_FEE;
  const grandTotal = moduleTotal + technologyTotal + deploymentFee;
  const selectedModulesCount =
    deploymentType === "single" ? selectedPackageModules.length : selectedModuleItems.length;

  const togglePackageModule = (id) => {
    setSelectedPackageModules((current) => {
      const isSelected = current.includes(id);

      if (isSelected) {
        return current.length <= 2 ? current : current.filter((item) => item !== id);
      }

      return [...current, id];
    });
  };

  const resetAll = () => {
    setDeploymentType("single");
    setTeamCount(1);
    setHeadcount(10);
    setSelectedPackageModules(["core-recruitment", "agency-delivery"]);
    setSelectedIndividualModule("succession");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-900">
      <div className="mx-auto max-w-7xl px-4 pb-32 pt-4 sm:px-6 sm:pb-10 sm:pt-6">
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900 px-5 py-6 text-white shadow-2xl sm:px-6">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(56,189,248,0.22),_transparent_30%),radial-gradient(circle_at_bottom_left,_rgba(14,165,233,0.18),_transparent_26%)]" />
          <div className="relative flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-sky-200/80">Mobile Estimator</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Deployment and Technology License Estimator</h1>
              <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">
                Pick a deployment type, let the calculator determine the pricing bucket from the core recruitment team and company headcount,
                then add modules and merge Technology License + AI LLM Consumption pricing into one total.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm">
                <div className="text-xs uppercase tracking-[0.2em] text-slate-400">Live total</div>
                <div className="mt-1 text-2xl font-semibold">{formatMoney(grandTotal)}</div>
              </div>
              <button
                onClick={resetAll}
                className="rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
              <h2 className="text-xl font-semibold">1. Deployment Setup</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <label className={classNames("rounded-3xl border p-4 transition", deploymentType === "single" ? "border-slate-900 bg-slate-50 shadow-sm" : "border-slate-200")}>
                  <input
                    type="radio"
                    name="deploymentType"
                    value="single"
                    checked={deploymentType === "single"}
                    onChange={() => {
                      setDeploymentType("single");
                      setSelectedPackageModules((current) =>
                        current.length >= 2 ? current : ["core-recruitment", "agency-delivery"]
                      );
                    }}
                    className="sr-only"
                  />
                  <div className="text-base font-semibold">Single Tenant</div>
                  <div className="mt-1 text-sm text-slate-600">Uses the packaged module pricing table.</div>
                </label>

                <label className={classNames("rounded-3xl border p-4 transition", deploymentType === "separate" ? "border-slate-900 bg-slate-50 shadow-sm" : "border-slate-200")}>
                  <input
                    type="radio"
                    name="deploymentType"
                    value="separate"
                    checked={deploymentType === "separate"}
                    onChange={() => setDeploymentType("separate")}
                    className="sr-only"
                  />
                  <div className="text-base font-semibold">Separate Tenant</div>
                  <div className="mt-1 text-sm text-slate-600">Uses the individual module pricing table.</div>
                </label>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Core recruitment team</label>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={teamCount}
                    onChange={(e) => setTeamCount(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full rounded-3xl border border-slate-300 px-4 py-4 text-base outline-none transition focus:border-slate-900"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Company headcount</label>
                  <input
                    type="number"
                    min="0"
                    inputMode="numeric"
                    value={headcount}
                    onChange={(e) => setHeadcount(e.target.value === "" ? "" : Number(e.target.value))}
                    className="w-full rounded-3xl border border-slate-300 px-4 py-4 text-base outline-none transition focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="mt-6 rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-200">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-slate-600">Detected pricing bucket</span>
                  <span className="rounded-full bg-slate-900 px-4 py-1.5 text-sm font-semibold text-white">{selectedBucket.key}</span>
                </div>
                <p className="mt-3 text-sm text-slate-600">
                  Team bucket: <span className="font-medium text-slate-900">{BUCKETS[teamBucketIndex].key}</span> · Headcount bucket: <span className="font-medium text-slate-900">{BUCKETS[headcountBucketIndex].key}</span>
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  The calculator uses the higher of the two to avoid under-sizing the license package.
                </p>
                {isAboveSourceRange && (
                  <p className="mt-3 rounded-2xl bg-amber-50 px-3 py-2 text-sm text-amber-800 ring-1 ring-amber-200">
                    Your input is above the largest range in the source sheet, so the calculator is using the Enterprise bucket as the closest available option.
                  </p>
                )}
              </div>
            </section>

            <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-200 sm:p-6">
              <h2 className="text-xl font-semibold">2. Module Selection</h2>

              {deploymentType === "single" ? (
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {PACKAGE_MODULES.map((module) => {
                    const checked = selectedPackageModules.includes(module.id);
                    return (
                      <label
                        key={module.id}
                        className={classNames(
                          "flex cursor-pointer items-start gap-3 rounded-3xl border p-4 transition",
                          checked ? "border-slate-900 bg-slate-50 shadow-sm" : "border-slate-200"
                        )}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => togglePackageModule(module.id)}
                          className="mt-1 h-4 w-4 rounded border-slate-300"
                        />
                        <div>
                          <div className="text-sm font-semibold">{module.label}</div>
                          <div className="mt-1 text-sm text-slate-600">{formatMoney(module.prices[selectedBucket.key])}</div>
                        </div>
                      </label>
                    );
                  })}
                </div>
              ) : (
                <div className="mt-5 grid gap-3 sm:grid-cols-3">
                  {INDIVIDUAL_MODULES.map((module) => {
                    const checked = selectedIndividualModule === module.id;
                    return (
                      <label
                        key={module.id}
                        className={classNames(
                          "cursor-pointer rounded-3xl border p-4 transition",
                          checked ? "border-slate-900 bg-slate-50 shadow-sm" : "border-slate-200"
                        )}
                      >
                        <input
                          type="radio"
                          name="individualModule"
                          checked={checked}
                          onChange={() => setSelectedIndividualModule(module.id)}
                          className="sr-only"
                        />
                        <div className="text-sm font-semibold">{module.label}</div>
                        <div className="mt-1 text-sm text-slate-600">{formatMoney(module.prices[selectedBucket.key])}</div>
                      </label>
                    );
                  })}
                </div>
              )}

              {deploymentType === "single" && (
                <p className="mt-4 text-sm text-slate-500">
                  For Single Tenant, at least two modules must remain selected.
                </p>
              )}

              {deploymentType === "separate" && (
                <p className="mt-4 text-sm text-slate-500">
                  Separate Tenant is limited to the modules that have individual-module pricing in the source table.
                </p>
              )}
            </section>

            <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-lg font-semibold">3. Relevant Technology License Items</h2>
                <div className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Total: {formatMoney(technologyTotal)}
                </div>
              </div>
              <div className="mt-2 text-xs text-slate-500">
                Shared technology items are shown only under the first selected module and counted once in the total. Limits shown are the included tech volumes for the selected bucket. Displayed values are rounded for easier reading.
              </div>

              <div className="mt-4 space-y-3">
                {selectedTechnologySections.every((section) => section.items.length === 0) ? (
                  <p className="rounded-3xl bg-slate-50 p-4 text-sm text-slate-500">
                    No related technology license items are mapped to the currently selected module(s).
                  </p>
                ) : (
                  selectedTechnologySections.map((section) => (
                    <div key={section.moduleLabel} className="rounded-3xl border border-slate-200 px-4 py-4">
                      <div className="text-sm font-semibold text-slate-900">{section.moduleLabel}</div>
                      {section.items.length === 0 ? (
                        <div className="mt-1 text-sm text-slate-500">No mapped technology items</div>
                      ) : (
                        <div className="mt-3 grid gap-2 sm:grid-cols-2">
                          {section.items.map((item) => (
                            <div
                              key={`${section.moduleLabel}-${item.label}`}
                              className="rounded-3xl bg-slate-100 px-4 py-3 text-sm text-slate-700"
                            >
                              <div className="font-medium text-slate-800">{item.label}</div>
                              <div className="mt-1 text-xs text-slate-500">{item.limitText}</div>
                              <div className="mt-2 text-sm font-semibold text-slate-900">{formatMoney(item.mergedPrice)}</div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </section>

            <section className="rounded-[2rem] bg-white p-5 shadow-sm ring-1 ring-slate-200">
              <details className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-lg font-semibold text-slate-900">
                  <span>4. Rate Card</span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition group-open:bg-slate-900 group-open:text-white">
                    Click to expand
                  </span>
                </summary>

                <div className="mt-3 text-xs text-slate-500">
                  Displayed prices and included tech limits are rounded for easier reading.
                </div>

                <div className="mt-4 space-y-4">
                  <div className="overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="min-w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Bucket Criteria</th>
                          {BUCKETS.map((bucket) => (
                            <th key={bucket.key} className="px-4 py-3 font-semibold">{bucket.key}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-t border-slate-200">
                          <td className="px-4 py-3 font-medium text-slate-900">Core Recruitment Team</td>
                          <td className="px-4 py-3 text-slate-600">Up to 3</td>
                          <td className="px-4 py-3 text-slate-600">Up to 10</td>
                          <td className="px-4 py-3 text-slate-600">Up to 20</td>
                          <td className="px-4 py-3 text-slate-600">Up to 40</td>
                          <td className="px-4 py-3 text-slate-600">Up to 70</td>
                        </tr>
                        <tr className="border-t border-slate-200">
                          <td className="px-4 py-3 font-medium text-slate-900">Company Headcount</td>
                          <td className="px-4 py-3 text-slate-600">0 - 50</td>
                          <td className="px-4 py-3 text-slate-600">51 - 100</td>
                          <td className="px-4 py-3 text-slate-600">101 - 500</td>
                          <td className="px-4 py-3 text-slate-600">501 - 2000</td>
                          <td className="px-4 py-3 text-slate-600">2001 - 5000</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                  <div className="overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="min-w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Single Tenant Modules</th>
                          {BUCKETS.map((bucket) => (
                            <th key={bucket.key} className="px-4 py-3 font-semibold">{bucket.key}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {PACKAGE_MODULES.map((module) => (
                          <tr key={module.id} className="border-t border-slate-200">
                            <td className="px-4 py-3 font-medium text-slate-900">{module.label}</td>
                            {BUCKETS.map((bucket) => (
                              <td key={bucket.key} className="px-4 py-3 text-slate-600">{formatMoney(module.prices[bucket.key])}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="min-w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Separate Tenant Modules</th>
                          {BUCKETS.map((bucket) => (
                            <th key={bucket.key} className="px-4 py-3 font-semibold">{bucket.key}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {INDIVIDUAL_MODULES.map((module) => (
                          <tr key={module.id} className="border-t border-slate-200">
                            <td className="px-4 py-3 font-medium text-slate-900">{module.label}</td>
                            {BUCKETS.map((bucket) => (
                              <td key={bucket.key} className="px-4 py-3 text-slate-600">{formatMoney(module.prices[bucket.key])}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-slate-200">
                    <table className="min-w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-600">
                        <tr>
                          <th className="px-4 py-3 font-semibold">Technology Item</th>
                          {BUCKETS.map((bucket) => (
                            <th key={bucket.key} className="px-4 py-3 font-semibold">{bucket.key}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {ALL_TECH_ITEMS.map((item) => (
                          <tr key={item.id} className="border-t border-slate-200">
                            <td className="px-4 py-3 font-medium text-slate-900">{item.label}</td>
                            {BUCKETS.map((bucket) => {
                              const cell = getTechnologyRateCardCell(item, bucket.key);
                              return (
                                <td key={bucket.key} className="px-4 py-3 text-slate-600">
                                  <div>{cell.priceText}</div>
                                  <div className="mt-1 text-xs text-slate-500">{cell.limitText}</div>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </details>
            </section>
          </div>

          <aside className="hidden space-y-6 lg:block">
            <section className="sticky top-6 rounded-[2rem] bg-slate-900 p-6 text-white shadow-sm">
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-300">Estimate</p>
              <div className="mt-3 text-sm text-slate-300">Grand total</div>
              <div className="mt-1 text-4xl font-semibold tracking-tight">{formatMoney(grandTotal)}</div>
              <div className="mt-3 text-sm text-slate-300">Annual license summary with one-time deployment fee</div>

              <div className="mt-6 grid gap-3 rounded-2xl bg-white/5 p-4 text-sm">
                <SummaryRow label="Deployment" value={deploymentType === "single" ? "Single Tenant" : "Separate Tenant"} />
                <SummaryRow label="Bucket" value={selectedBucket.key} />
                <SummaryRow label="Selected modules" value={String(selectedModulesCount)} />
                <SummaryRow label="Core recruitment team" value={String(teamCount || 0)} />
                <SummaryRow label="Company headcount" value={String(headcount || 0)} />
                <SummaryRow label="One-time deployment fee" value={formatMoney(deploymentFee)} />
                <SummaryRow label="Annual module license" value={formatMoney(moduleTotal)} />
                <SummaryRow label="Annual technology license total" value={formatMoney(technologyTotal)} />
              </div>
            </section>
          </aside>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-white/10 bg-slate-950/90 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur lg:hidden">
          <div className="mx-auto max-w-7xl rounded-[1.75rem] border border-white/10 bg-slate-900 px-4 py-4 text-white shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-xs uppercase tracking-[0.25em] text-slate-400">Estimate</div>
                <div className="mt-2 text-3xl font-semibold leading-none">{formatMoney(grandTotal)}</div>
                <div className="mt-2 text-sm text-slate-400">
                  {selectedBucket.key} bucket · {selectedModulesCount} module{selectedModulesCount === 1 ? "" : "s"}
                </div>
              </div>
              <div className="rounded-2xl bg-white/5 px-3 py-2 text-right text-xs text-slate-300">
                <div>Modules {formatMoney(moduleTotal)}</div>
                <div className="mt-1">Tech {formatMoney(technologyTotal)}</div>
                <div className="mt-1">Deploy {formatMoney(deploymentFee)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
