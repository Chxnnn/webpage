import React, { useEffect, useMemo, useRef, useState } from "react";

/**
 * AccomplishmentsSection
 * - Sticky tab bar with smooth scroll between sections
 * - 5 parts (your list collapsed into 5 buckets)
 * - 10 points per part (edit the arrays below)
 * - Auto-highlight active tab while scrolling
 */

type BucketKey =
  | "achievements"
  | "successes"
  | "improvements"
  | "challenges"
  | "roadmap";

type Bucket = {
  key: BucketKey;
  label: string;
  color: string; // accent color for the bucket
  items: string[];
};

export function AccomplishmentsSection() {
  // ====== DATA (edit freely) ======
  const buckets: Bucket[] = useMemo(
    () => [
      {
        key: "achievements",
        label: "Achievements",
        color: "#5B3A99",
        items: [
          "Delivered 50+ production deployments with zero Sev-1 incidents",
          "Reduced average resolution time by 22%",
          "Completed SAP module upgrades ahead of schedule",
          "Established cross-regional on-call model",
          "Automated health checks for critical jobs",
          "Implemented CI/CD for AMS enhancements",
          "Introduced weekly KPI dashboard reviews",
          "Optimized ticket triage to < 15 minutes",
          "Delivered L3 knowledge base with 100+ articles",
          "Achieved 99.95% platform availability",
        ],
      },
      {
        key: "successes",
        label: "Recent Successes",
        color: "#E91E63",
        items: [
          "Stabilized month-end close with zero escalations",
          "Resolved long-running data sync defect in EWM",
          "Recovered failed interfaces in < 2 hours",
          "Migrated reporting to new Power BI workspace",
          "Closed audit findings related to access & roles",
          "Enabled auto-retries for transient IDoc failures",
          "Rolled out guided procedures for support team",
          "Onboarded new region with no service dip",
          "Reduced reopen rate from 7% to 2%",
          "Completed NIS-2 validation support artifacts",
        ],
      },
      {
        key: "improvements",
        label: "Improvements",
        color: "#00A6A6",
        items: [
          "Backlog grooming cadence every Tuesday",
          "Refined priority matrix with business sign-off",
          "Service catalog restructured by modules",
          "Standardized RCA format across teams",
          "Added synthetic monitors for critical APIs",
          "Improved handover notes quality checklist",
          "Created release cutover runbook template",
          "Instituted DoD for AMS change requests",
          "Reduced noisy alerts by 40%",
          "Introduced pair-troubleshooting for L2 cases",
        ],
      },
      {
        key: "challenges",
        label: "Challenges",
        color: "#F9A825",
        items: [
          "Volume spikes during quarter-end peak",
          "Legacy custom code with poor documentation",
          "Intermittent vendor API throttling",
          "Complexity around E2E data lineage",
          "Coordinating multi-region maintenance windows",
          "Dependency on external master data timelines",
          "RCA delays due to limited logs",
          "Parallel initiatives competing for SME time",
          "Training bandwidth for new joiners",
          "Scaling playbooks for niche scenarios",
        ],
      },
      {
        key: "roadmap",
        label: "Roadmap & Strategies",
        color: "#0097A7",
        items: [
          "Consolidate dashboards into single Insights hub",
          "Expand auto-healing for known error signatures",
          "Define golden signals per module",
          "Shift-left knowledge to L1 with micro-lessons",
          "Finish hardening of month-end workflows",
          "Complete E2E monitoring for critical interfaces",
          "Introduce SLOs with business alignment",
          "Automate audit evidence generation",
          "Pilot AI-assisted ticket summarization",
          "Run quarterly GameDay resilience drills",
        ],
      },
    ],
    []
  );

  // ====== SCROLL / TABS ======
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headerRef = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState<BucketKey>("achievements");

  // Build refs for each bucket section
  const bucketRefs = useMemo(
    () =>
      Object.fromEntries(
        buckets.map((b) => [b.key, React.createRef<HTMLDivElement>()])
      ) as Record<BucketKey, React.RefObject<HTMLDivElement>>,
    [buckets]
  );

  // Smooth scroll behavior (accounts for sticky header height)
  const scrollToBucket = (key: BucketKey) => {
    const el = bucketRefs[key]?.current;
    if (!el) return;
    const headerH = headerRef.current?.offsetHeight ?? 0;
    const top = el.getBoundingClientRect().top + window.scrollY - headerH - 12;
    window.scrollTo({ top, behavior: "smooth" });
  };

  // Observe sections to update active tab on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        // pick the most visible entry
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target) {
          const found = buckets.find((b) => bucketRefs[b.key].current === visible.target);
          if (found) setActive(found.key);
        }
      },
      {
        root: null,
        rootMargin: "0px 0px -40% 0px", // detect a bit before center
        threshold: [0.2, 0.4, 0.6, 0.8],
      }
    );

    buckets.forEach((b) => {
      const node = bucketRefs[b.key].current;
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, [buckets, bucketRefs]);

  return (
    <section
      id="accomplishments"
      ref={sectionRef}
      className="w-full"
      style={{ background: "linear-gradient(135deg, #F6F7FB 0%, #EAF2FF 100%)" }}
    >
      <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-8 py-16 sm:py-24">
        {/* Sticky Tabs */}
        <div
          ref={headerRef}
          className="sticky top-16 z-20 -mx-6 sm:-mx-8 px-6 sm:px-8 py-3 sm:py-4 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 rounded-xl border border-white/60 shadow-sm"
        >
          <nav className="flex flex-wrap gap-2 sm:gap-3">
            {buckets.map((b) => {
              const isActive = active === b.key;
              return (
                <button
                  key={b.key}
                  onClick={() => scrollToBucket(b.key)}
                  className={`px-3.5 sm:px-4 py-2 rounded-full text-sm sm:text-[0.95rem] font-semibold transition ${
                    isActive
                      ? "text-white shadow"
                      : "text-slate-700 hover:text-slate-900"
                  }`}
                  style={{
                    background: isActive ? b.color : "transparent",
                    border: `2px solid ${b.color}`,
                  }}
                >
                  {b.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Title */}
        <header className="mt-10 sm:mt-12 mb-8 sm:mb-10">
          <h2 className="text-slate-900 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Accomplishments
          </h2>
          <p className="text-slate-600 mt-2">
            Highlights, outcomes, improvements, risks, and what’s next.
          </p>
        </header>

        {/* Buckets */}
        <div className="space-y-14 sm:space-y-16">
          {buckets.map((b) => (
            <section
              key={b.key}
              ref={bucketRefs[b.key]}
              aria-labelledby={`${b.key}-title`}
              className="scroll-mt-28"
            >
              <div className="flex items-center gap-3 mb-4 sm:mb-5">
                <span
                  className="inline-block w-2.5 h-8 rounded-full"
                  style={{ background: b.color }}
                />
                <h3
                  id={`${b.key}-title`}
                  className="text-2xl sm:text-3xl font-bold text-slate-900"
                >
                  {b.label}
                </h3>
              </div>

              <ul className="grid sm:grid-cols-2 gap-3 sm:gap-4">
                {b.items.map((txt, i) => (
                  <li key={i}>
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-white/90 border border-slate-200 shadow-sm">
                      <span
                        className="flex-none mt-0.5 inline-flex items-center justify-center w-7 h-7 rounded-full text-white text-sm font-bold"
                        style={{ background: b.color }}
                      >
                        {i + 1}
                      </span>
                      <p className="text-slate-800 leading-relaxed">{txt}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
