import { useEffect } from "react";
import { Handshake, Compass, GraduationCap, Activity, ShieldCheck } from "lucide-react";

type CardItem = {
  title: string;
  desc: React.ReactNode;
  border: string;
  badgeBg: string;
  badgeFg: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

type Bucket = {
  num: number;
  title: string;
  color: string;
  items: string[];
};

export function WhatWeDoSection() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.1 }
    );

    const hiddenEls = document.querySelectorAll(".fade-in");
    hiddenEls.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const part1: CardItem[] = [
    {
      title: "Supporting",
      desc: (
        <>
          Enable AMS Team to access <strong>subject matter expertise</strong> by
          facilitating knowledge transfer and documenting best practices.
        </>
      ),
      border: "var(--rich-blue)",
      badgeBg: "var(--sensitive-blue)",
      badgeFg: "var(--rich-blue)",
      Icon: Handshake,
    },
    {
      title: "Guiding",
      desc: (
        <>
          Provide <strong>standard methodologies</strong> and{" "}
          <strong>knowledge</strong> for teams to leverage so solutions
          effectively meet LS business needs.
        </>
      ),
      border: "var(--rich-purple)",
      badgeBg: "var(--sensitive-pink)",
      badgeFg: "var(--rich-purple)",
      Icon: Compass,
    },
    {
      title: "Learning",
      desc: (
        <>
          Provide <strong>training and development</strong> and enable engagement
          based on identified interaction points and adoption strategies.
        </>
      ),
      border: "var(--rich-green)",
      badgeBg: "var(--sensitive-green)",
      badgeFg: "var(--rich-green)",
      Icon: GraduationCap,
    },
    {
      title: "Monitoring",
      desc: (
        <>
          Effective <strong>metric settings</strong> and monitoring of day-to-day
          operations to make deliverables effective.{" "}
          <em>Monitoring = Mentoring</em>.
        </>
      ),
      border: "var(--vibrant-magenta)",
      badgeBg: "var(--sensitive-pink)",
      badgeFg: "var(--vibrant-magenta)",
      Icon: Activity,
    },
    {
      title: "Governing",
      desc: (
        <>
          <strong>Monitor progress</strong> and act as gatekeeper for production
          applications and deliver <strong>quality of services</strong>.
        </>
      ),
      border: "var(--rich-red)",
      badgeBg: "var(--sensitive-yellow)",
      badgeFg: "var(--rich-red)",
      Icon: ShieldCheck,
    },
  ];

  const padTo3 = (3 - (part1.length % 3)) % 3;
  const placeholders = Array.from({ length: padTo3 });

  const part2: Bucket[] = [
    {
      num: 1,
      title: "Governance & Procedures",
      color: "var(--rich-purple)",
      items: [
        "Review CRs and validate into production system",
        "Project to Support KT extensions",
        "IT4YOU BSN / CMDB Harmonization",
      ],
    },
    {
      num: 2,
      title: "Stable ERP Operations",
      color: "var(--rich-blue)",
      items: [
        "Ensuring Audit documents are up to date live",
        "Monitoring of Disaster Recover Plan & Test",
        "Release Management validations with ITCC",
      ],
    },
    {
      num: 3,
      title: "Project / CR Management",
      color: "var(--rich-green)",
      items: [
        "Converting Business issues into NEW CR if out scope of AMS",
        "Bi-weekly Collaboration call with LSIT and COE Team",
        "New Requirement clarification and conclusion",
      ],
    },
    {
      num: 4,
      title: "Operational Excellence",
      color: "var(--vibrant-cyan)",
      items: [
        "System Health monitor EWA & Vulnerability",
        "Extensive drive on MOD Business issues",
        "Problem Management solutions via P1/P2",
      ],
    },
    {
      num: 5,
      title: "Compliance & Cyber Protection",
      color: "var(--rich-red)",
      items: [
        "Vulnerability Trace Report Analysis & Coordinate the Fix",
        "NIS-2 ERP validation support",
      ],
    },
    {
      num: 6,
      title: "KPI Monitoring",
      color: "var(--vibrant-magenta)",
      items: [
        "Multiple Dashboards created to track AMS performance",
        "Ensuring Contractual agreed KPIs are met",
      ],
    },
    {
      num: 7,
      title: "System Performance",
      color: "var(--rich-green)",
      items: [
        "System stabilization and improvement",
        "House Keeping activities, IDOC, Queue, Dumps, Open doc’s",
      ],
    },
    {
      num: 8,
      title: "Merck’s Audit",
      color: "var(--rich-blue)",
      items: [
        "Co-ordination with Deloitte & EY Auditors – Monthly review",
        "Internal audit support",
      ],
    },
  ];

  return (
    <>
      <style>{`
        .fade-in {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.8s ease, transform 0.8s ease;
        }
        .fade-in.show {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>

      <section
        id="what-we-do"
        className="w-full"
        style={{
          backgroundColor: "var(--sensitive-blue)", // ✅ soft background from your palette
        }}
      >
        <div className="mx-auto max-w-[1200px] w-full px-8">
          {/* MAIN HEADING */}
          <div className="fade-in" style={{ paddingTop: "5.5rem" }}>
            <h1
              style={{
              fontFamily: "'Varela Round', sans-serif",
              fontWeight: 900,
              textTransform: "uppercase",
              textAlign: "center",
              color: "black",            // pure black
              letterSpacing: "0.06em",
              lineHeight: "1.1",
              marginBottom: "3.5rem",
              fontSize: "4rem",
              textShadow: "none",        // remove pink glow
              WebkitTextStroke: "0",     // remove outline
              filter: "none",            // ensure no CSS filter effect remains
  }}
>
  What We Do
</h1>

          </div>

          {/* ---- HOW WE WORK ---- */}
          <div
            id="how-we-work"
            className="min-h-[100svh] flex flex-col fade-in"
            style={{
              paddingTop: "1rem",
              paddingBottom: "3.5rem",
              scrollMarginTop: "5.5rem",
            }}
          >
            <div className="flex-1 flex items-stretch fade-in">
              <div
                className="mx-auto"
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(3, 340px)",
                  gap: 36,
                  justifyContent: "space-between",
                }}
              >
                {part1.map((it) => (
                  <Card key={it.title} {...it} />
                ))}
                {placeholders.map((_, i) => (
                  <div key={`ph-${i}`} style={{ width: 340, height: 180, opacity: 0 }} />
                ))}
              </div>
            </div>
          </div>

          {/* ---- CAPABILITIES ---- */}
          <div
            id="capabilities"
            className="min-h-[100svh] flex flex-col fade-in"
            style={{
              paddingTop: "5.5rem",
              paddingBottom: "3.5rem",
              scrollMarginTop: "5.5rem",
            }}
          >
            <h2
              className="text-black font-extrabold tracking-wide fade-in"
              style={{
                fontSize: "4rem",
                lineHeight: 1.05,
                textAlign: "left",
                marginBottom: "2.2rem",
                letterSpacing: "0.02em",
              }}
            >
              Capabilities
            </h2>

            <div className="flex-1 flex flex-col justify-between fade-in">
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  columnGap: 30,
                  rowGap: 30,
                }}
              >
                {part2.map((b) => (
                  <div key={b.num}>
                    <ArrowHeader num={b.num} title={b.title} color={b.color} />
                    <div className="mt-4 space-y-4">
                      {b.items.map((txt, i) => (
                        <div
                          key={i}
                          className="rounded-xl border-2 fade-in"
                          style={{
                            backgroundColor: "#ffffff", // ✅ contrast box
                            borderColor: b.color,
                            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                            padding: "12px 16px",
                            color: "#1F2937",
                            fontSize: 14,
                            lineHeight: 1.45,
                          }}
                        >
                          {txt}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ height: 12 }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---- Card Components ---- */
function Card({ title, desc, border, badgeBg, badgeFg, Icon }: CardItem) {
  return (
    <div
      className="rounded-2xl border-4 fade-in"
      style={{
        width: 340,
        height: 180,
        padding: 22,
        backgroundColor: "#ffffff", // ✅ contrasting white box
        borderColor: border,
        boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        <div
          className="rounded-xl flex items-center justify-center"
          style={{ width: 44, height: 44, backgroundColor: badgeBg }}
        >
          <Icon width={22} height={22} style={{ color: badgeFg }} />
        </div>
        <h3 className="m-0" style={{ fontWeight: 700, color: "black" }}>
          {title}
        </h3>
      </div>
      <p className="text-sm leading-6" style={{ color: "#374151" }}>
        {desc}
      </p>
    </div>
  );
}

function ArrowHeader({
  num,
  title,
  color,
}: {
  num: number;
  title: string;
  color: string;
}) {
  return (
    <div className="flex items-stretch fade-in">
      <div
        className="flex items-center justify-center text-white font-bold"
        style={{
          width: 38,
          height: 38,
          borderRadius: 9999,
          backgroundColor: color,
          marginRight: 10,
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        {num}
      </div>
      <div
        className="text-white font-semibold flex items-center px-4"
        style={{
          backgroundColor: color,
          borderRadius: 8,
          position: "relative",
          height: 38,
          clipPath: "polygon(0% 0%, 88% 0%, 100% 50%, 88% 100%, 0% 100%)",
          paddingRight: 36,
          whiteSpace: "nowrap",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        }}
      >
        {title}
      </div>
    </div>
  );
}
