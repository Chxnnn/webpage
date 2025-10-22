import { Card } from "./ui/card";
import { CheckCircle2, Clock, Zap, Lightbulb } from "lucide-react";

export function InitiativesSection() {
  const currentProjects = [
    { name: "SAP NOW & NEXT ERP Stabilization", color: "blue" },
    { name: "IDOC Bot Automation (RPA)", color: "pink" },
    { name: "Proactive System Housekeeping", color: "green" },
    { name: "System Performance Optimization (Loftware, XPS, EWM, GTS)", color: "orange" },
  ];

  const focusAreas = [
    { title: "User Experience", description: "Drive global ERP stability and >95% user satisfaction.", icon: Zap,   color: "blue" },
    { title: "Performance",     description: "Achieve >85% ticket closures within 3 days and <2% reopen rate.",      icon: Clock, color: "pink" },
    { title: "Automation",      description: "Enhance KPI visibility, SLA governance, and audit readiness.",         icon: CheckCircle2, color: "green" },
    { title: "Innovation",      description: "Build cross-trained AMS teams and retain critical knowledge.",          icon: Lightbulb, color: "orange" },
  ];

  const growthStrategies = [
    {
      category: "Intelligent Automation",
      initiatives: [
        "Implementation of RPA-based IDOC automation and automated ticket triage.",
        "Diagnostic automation for recurring issues and proactive monitoring of critical queues.",
      ],
    },
    {
      category: "Technology",
      initiatives: [
        "Housekeeping automation: Log clearance, open document cleanup, and job scheduling.",
        "Continuous HANA performance tuning to improve ERP response times by up to 40%.",
      ],
    },
    {
      category: "Digital Governance Tools",
      initiatives: [
        "Automated KPI tracking dashboards for SLA adherence and ticket analytics.",
        "Real-time monitoring for LRT trends and compliance metrics.",
      ],
    },
    {
      category: "Sustainability & Efficiency",
      initiatives: [
        "Reduction in infrastructure footprint through database cleanup.",
        "Improved service reliability contributing to €0.29M cost savings.",
      ],
    },
    {
      category: "Agile & Collaborative Culture",
      initiatives: [
        `"Monitoring = Mentoring" approach — daily AMS collaboration and continuous learning.`,
        "Fostering inclusivity and cross-functional synergy across AMS, COE, LSIT, and business stakeholders.",
      ],
    },
  ];

  // Brand-consistent accents for white cards
  const accents = {
    blue:   { border: "var(--rich-blue)",   heading: "var(--rich-blue)",   badgeBg: "var(--sensitive-blue)",   icon: "var(--rich-blue)" },
    pink:   { border: "var(--rich-purple)", heading: "var(--rich-purple)", badgeBg: "var(--sensitive-pink)",   icon: "var(--rich-purple)" },
    green:  { border: "var(--rich-green)",  heading: "var(--rich-green)",  badgeBg: "var(--sensitive-green)",  icon: "var(--rich-green)" },
    orange: { border: "var(--vibrant-yellow)", heading: "var(--rich-red)", badgeBg: "var(--sensitive-yellow)", icon: "var(--rich-red)" },
  } as const;

  const palette = [accents.blue, accents.pink, accents.green, accents.orange];

  return (
    <section
      id="initiatives"
      className="py-20 px-8"
      // ✅ Solid palette background, no gradient
      style={{ backgroundColor: "var(--sensitive-blue)" }}
    >
      <style>{`
        .init-heading {
          font-family: 'Varela Round', sans-serif;
          font-size: 4rem;
          font-weight: 900;
          text-transform: uppercase;
          color: black;
          text-align: center;
          letter-spacing: .06em;
          margin-bottom: 3.5rem;
          line-height: 1.1;
          text-shadow: none;
          -webkit-text-stroke: 0;
          filter: none;
        }
        @media (max-width: 1024px) { .init-heading { font-size: 3rem; } }
      `}</style>

      <div className="max-w-6xl mx-auto">
        {/* Heading — black, bold, same size as other sections */}
        <h1 className="init-heading">Priority Initiatives</h1>

        {/* Current Projects — white boxes with brand borders */}
        <div className="mb-12">
          <h3 className="text-black mb-6" style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Current Projects
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {currentProjects.map((project) => {
              const a = accents[project.color as keyof typeof accents];
              return (
                <Card
                  key={project.name}
                  className="p-6 rounded-2xl shadow-lg bg-white"
                  style={{ borderWidth: 4, borderStyle: "solid", borderColor: a.border, color: "black" }}
                >
                  <h4 style={{ color: a.heading, fontWeight: 700, fontSize: "1.25rem" }}>
                    {project.name}
                  </h4>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Focus Areas — white cards, colored headings/icons */}
        <div className="mb-12">
          <h3 className="text-black mb-6" style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Focus Areas
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {focusAreas.map((area) => {
              const Icon = area.icon;
              const a = accents[area.color as keyof typeof accents];
              return (
                <Card
                  key={area.title}
                  className="p-6 rounded-2xl shadow-lg text-center bg-white"
                  style={{ borderWidth: 4, borderStyle: "solid", borderColor: a.border, color: "black" }}
                >
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 shadow-md"
                    style={{ backgroundColor: a.badgeBg }}
                  >
                    <Icon className="w-7 h-7" style={{ color: a.icon }} />
                  </div>
                  <h4 className="mb-2" style={{ color: a.heading, fontWeight: 700, fontSize: "1.25rem" }}>
                    {area.title}
                  </h4>
                  <p style={{ color: "#1F2937" }}>{area.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Innovation and Growth Strategies — white cards, rotating brand accents */}
        <div>
          <h3 className="text-black mb-6" style={{ fontSize: "1.5rem", fontWeight: 700 }}>
            Innovation and Growth Strategies
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {growthStrategies.map((strategy, index) => {
              const a = palette[index % palette.length];
              return (
                <Card
                  key={strategy.category}
                  className="p-6 rounded-2xl shadow-lg bg-white"
                  style={{ borderWidth: 4, borderStyle: "solid", borderColor: a.border, color: "black" }}
                >
                  <h4 className="mb-4" style={{ color: a.heading, fontWeight: 700, fontSize: "1.25rem" }}>
                    {strategy.category}
                  </h4>
                  <ul className="space-y-3">
                    {strategy.initiatives.map((initiative, idx) => (
                      <li key={idx} className="flex gap-2" style={{ color: "#1F2937" }}>
                        <span>•</span>
                        <span>{initiative}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
