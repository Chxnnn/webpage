import { Card } from "./ui/card";
import { useEffect } from "react";

export function AccomplishmentsSection() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("show")),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".fade-in").forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const accomplishmentData = [
    { name: "Built strong partnership with internal IT and business key stakeholders" },
    { name: "Empowered team in agile/delivery executions learned from past MOD issues" },
    { name: "Improved IT service delivery's ticket closure of 3 biz days from 65% to 85%" },
    { name: "Mentored AMS towards business expectations" },
    { name: "Reopen tickets sustained @ <3%" },
    { name: "Erroneous IDOCs - Bot Automation WIP" },
  ];

  const recentSuccess = [
    "Collaborated with COE, LSIT, and business teams to minimize dependencies and expedite LRT",
    "Close collaboration with SAP TQM to expedite dependency tickets and ensure timely fixes.",
    "Published KPIs and daily closure reports to assess team performance and progress.",
    "Documented recurring fixes to ensure quicker resolutions for similar future issues.",
    "Organized knowledge-sharing sessions to enable faster issue resolution.",
    "Engaged with business units across APAC, EMEA, and NASA to prioritize and resolve open issues.",
    "Transferred ticket ownership from Merck internal team to AMS to reduce resolution time.",
  ];

  const improvements = [
    "SAP NFS implemented in NEXT ERP system – High availability achieved with two nodes.",
    "XPS system slowness resolved – Automated cron job added to delete .hprof files every 15 mins;",
    "Loftware system optimization – SGA memory raised from 7.4GB to 11GB; server memory upgraded from 40GB to 50GB for better label printing performance.",
    "EWM queues performance improved – Resolved IDOC backlog (2.5 million records) and updated status from 51 to 68.",
    "Database optimization – Cleaned up 7 tables in PSE, reducing HANA DB size from 2.5TB to 1.1TB.",
  ];

  const challenges = [
    "Accountability – Clearer ownership of escalations and issue handling",
    "Communication – Stronger collaboration between AMS, SDMs, and business teams.",
    "Knowledge – Broader SAP expertise to reduce dependency and delays.",
    "Continuity – Stable team structure and effective knowledge transfer.",
    "Efficiency – Streamlined monitoring and change management processes.",
    "Improvement – Proactive focus on quality and responsiveness.",
  ];

  const roadmap = [
    {
      title: "1. Advance KPIs & Governance",
      bullets: ["Achieve >85% 3-day closure rate", "Maintain <2% reopen rate", "Optimize LRT ticket volume"],
    },
    {
      title: "2. Stabilize ERP Operations",
      bullets: ["Automate repetitive tasks", "Strengthen housekeeping processes", "Improve overall system resilience"],
    },
    {
      title: "3. Resolve Core Issues",
      bullets: ["Eliminate 29 key recurring issues", "Reduce MOD incidents to single digits"],
    },
    {
      title: "4. Empower Knowledge & Growth",
      bullets: ["Document key learnings and best practices", "Enable new partner onboarding by 2027"],
    },
  ];

  return (
    <>
      <style>{`
        .fade-in { opacity: 0; transform: translateY(25px); transition: opacity .8s ease, transform .8s ease; }
        .fade-in.show { opacity: 1; transform: translateY(0); }

        /* Heading — black, bold, same size as other sections */
        .accomplishments-heading {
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
        @media (max-width: 1024px) {
          .accomplishments-heading { font-size: 3rem; }
        }
      `}</style>

      <section
        id="accomplishments"
        className="py-20 px-8"
        style={{
          // ✅ Solid background from your palette (no gradient)
          backgroundColor: "var(--sensitive-yellow)",
        }}
      >
        <div className="max-w-6xl mx-auto text-center mb-16">
          <h1 className="fade-in accomplishments-heading">Accomplishments</h1>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid gap-8 md:grid-cols-2">
            {/* Key Highlights — white card, Rich Purple accents */}
            <Card
              className="p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl bg-white"
              style={{
                borderWidth: 4,
                borderStyle: "solid",
                borderColor: "var(--rich-purple)",
                color: "black",
              }}
            >
              <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold" style={{ color: "var(--rich-purple)" }}>
                🏆 Key Highlights
              </h3>
              <ul className="space-y-4">
                {accomplishmentData.map((item, index) => (
                  <li
                    key={index}
                    className="rounded-lg p-4 transition-all"
                    style={{
                      backgroundColor: "var(--sensitive-pink)",
                      color: "black",
                    }}
                  >
                    {item.name}
                  </li>
                ))}
              </ul>
            </Card>

            {/* Recent Successes — white card, Rich Blue accents */}
            <Card
              className="p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl bg-white"
              style={{
                borderWidth: 4,
                borderStyle: "solid",
                borderColor: "var(--rich-blue)",
                color: "black",
              }}
            >
              <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold" style={{ color: "var(--rich-blue)" }}>
                <span className="text-2xl">📈</span> Recent Successes
              </h3>
              <ul className="space-y-4">
                {recentSuccess.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-xl" style={{ color: "var(--rich-blue)" }}>✓</span>
                    <span className="flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Process Improvements — white card, Rich Green accents */}
            <Card
              className="p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl bg-white"
              style={{
                borderWidth: 4,
                borderStyle: "solid",
                borderColor: "var(--rich-green)",
                color: "black",
              }}
            >
              <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold" style={{ color: "var(--rich-green)" }}>
                <span className="text-2xl">💡</span> Process Improvements
              </h3>
              <ul className="space-y-4">
                {improvements.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-xl" style={{ color: "var(--rich-green)" }}>→</span>
                    <span className="flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>

            {/* Challenges — white card, Rich Purple accents */}
            <Card
              className="p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl bg-white"
              style={{
                borderWidth: 4,
                borderStyle: "solid",
                borderColor: "var(--rich-purple)",
                color: "black",
              }}
            >
              <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold" style={{ color: "var(--rich-purple)" }}>
                <span className="text-2xl">⚠️</span> Current Challenges
              </h3>
              <ul className="space-y-4">
                {challenges.map((item, index) => (
                  <li key={index} className="flex gap-3">
                    <span className="text-xl" style={{ color: "var(--rich-purple)" }}>!</span>
                    <span className="flex-1">{item}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>

          {/* Future Roadmap — white card, Rich Purple border */}
          <Card
            className="mt-8 p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl bg-white"
            style={{
              borderWidth: 4,
              borderStyle: "solid",
              borderColor: "var(--rich-purple)",
              color: "black",
            }}
          >
            <h3 className="mb-6 flex items-center gap-2 text-2xl font-semibold" style={{ color: "var(--rich-purple)" }}>
              <span className="text-2xl">🚀</span> Future Roadmap
            </h3>

            <div className="grid gap-4 md:grid-cols-2">
              {roadmap.map((item, index) => (
                <div
                  key={index}
                  className="rounded-lg p-6 transition-all"
                  style={{
                    backgroundColor: "var(--sensitive-blue)",
                    color: "black",
                  }}
                >
                  <h4 className="font-semibold mb-2">{item.title}</h4>
                  <ul className="list-disc pl-5 space-y-1">
                    {item.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
