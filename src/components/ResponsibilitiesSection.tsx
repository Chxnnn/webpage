import { Card } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Users, Target, Scale, BarChart3 } from "lucide-react";

export function ResponsibilitiesSection() {
  return (
    <section
      id="responsibilities"
      className="py-20 px-8"
      style={{
        // ✅ Solid brand background (no gradient)
        backgroundColor: "var(--sensitive-pink)",
      }}
    >
      {/* ✨ Tabs styling + heading normalization */}
      <style>{`
        .custom-tabs-trigger {
          position: relative;
          font-weight: 500;
          transition: all 0.25s ease;
          border-radius: 10px;
          padding: 0.6rem 1rem;
          color: #1f2937;
        }

        .custom-tabs-trigger[data-state="active"] {
          background-color: #ffffff;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          color: var(--rich-purple) !important;
          font-weight: 700;
        }

        .custom-tabs-trigger:hover {
          background-color: rgba(255, 255, 255, 0.6);
        }

        /* Heading — black, bold, same size as other sections */
        .resp-heading {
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
          .resp-heading { font-size: 3rem; }
        }
      `}</style>

      <div className="max-w-6xl mx-auto text-center mb-16">
        <h1 className="resp-heading">Responsibilities</h1>
      </div>

      <div className="max-w-6xl mx-auto">
        <Tabs defaultValue="roles" className="w-full">
          {/* 🔲 Tab Header List */}
          <TabsList
            className="grid w-full grid-cols-2 md:grid-cols-4 mb-8 rounded-xl p-2 shadow-md"
            style={{ backgroundColor: "#ffffff" }} // white for contrast on sensitive-pink bg
          >
            <TabsTrigger value="roles" className="custom-tabs-trigger">
              Team Roles
            </TabsTrigger>
            <TabsTrigger value="subteam" className="custom-tabs-trigger">
              Sub-Teams
            </TabsTrigger>
            <TabsTrigger value="framework" className="custom-tabs-trigger">
              Framework
            </TabsTrigger>
            <TabsTrigger value="kpis" className="custom-tabs-trigger">
              KPIs
            </TabsTrigger>
          </TabsList>

          {/* 🧩 Roles */}
          <TabsContent value="roles">
            <Card
              className="p-8 rounded-2xl shadow-lg bg-white"
              style={{
                borderWidth: 4,
                borderStyle: "solid",
                borderColor: "var(--rich-blue)",
                color: "black",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(0, 0, 0, 0.06)" }}>
                  <Users className="w-6 h-6" style={{ color: "var(--rich-blue)" }} />
                </div>
                <h3 className="text-xl font-semibold" style={{ color: "var(--rich-blue)" }}>
                  Team Roles Overview
                </h3>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="mb-3 font-semibold" style={{ color: "var(--rich-blue)" }}>Leadership Roles</h4>
                  <ul className="space-y-2 text-black/90">
                    <li className="flex gap-2">• <span><strong>Head of LS ERP Operations:</strong> Strategic
                        leadership, governance, and cross-region ERP direction.</span></li>
                    <li className="flex gap-2">• <span><strong>Sub-Team Leads / Architects:</strong> Domain
                        ownership, regional coordination, and stabilization initiatives.</span></li>
                    <li className="flex gap-2">• <span><strong>AMS Functional Leads:</strong> SLA delivery,
                        dependency closures, and stakeholder engagement.</span></li>
                  </ul>
                </div>

                <div>
                  <h4 className="mb-3 font-semibold" style={{ color: "var(--rich-blue)" }}>Execution Roles</h4>
                  <ul className="space-y-2 text-black/90">
                    <li className="flex gap-2">• <span><strong>SAP Functional & Technical Consultants:</strong>
                        Incident/CR handling, enhancements, and RCA.</span></li>
                    <li className="flex gap-2">• <span><strong>Governance & Reporting Team:</strong> Daily KPIs,
                        SLA tracking, audits, and performance analytics.</span></li>
                    <li className="flex gap-2">• <span><strong>COE & SAP TQM Collaborators:</strong> System
                        optimization, knowledge sharing, and LRT reduction.</span></li>
                  </ul>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Sub-Teams */}
          <TabsContent value="subteam">
            <Card
              className="p-8 rounded-2xl shadow-lg bg-white"
              style={{
                borderWidth: 4,
                borderStyle: "solid",
                borderColor: "var(--rich-purple)",
                color: "black",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(0, 0, 0, 0.06)" }}>
                  <Target className="w-6 h-6" style={{ color: "var(--rich-purple)" }} />
                </div>
                <h3 className="text-xl font-semibold" style={{ color: "var(--rich-purple)" }}>
                  Sub-Team Responsibilities
                </h3>
              </div>

              <div className="space-y-6">
                <div
                  className="p-4 rounded-lg shadow-md bg-white"
                  style={{
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "var(--rich-blue)",
                  }}
                >
                  <h4 className="text-black mb-2">Technical Team</h4>
                  <p className="text-black">
                    SAP functional delivery across modules: incidents, service requests, and changes with strict SLA adherence.
                  </p>
                </div>

                <div
                  className="p-4 rounded-lg shadow-md bg-white"
                  style={{
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "var(--rich-green)",
                  }}
                >
                  <h4 className="text-black mb-2">Operations Team</h4>
                  <p className="text-black">
                    BASIS/platform reliability: DB & memory tuning, EWM queues, system performance, and proactive monitoring.
                  </p>
                </div>

                <div
                  className="p-4 rounded-lg shadow-md bg-white"
                  style={{
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "var(--vibrant-yellow)",
                  }}
                >
                  <h4 className="text-black mb-2">Support Team</h4>
                  <p className="text-black">
                    Governance & analytics: daily KPI packs, LRT/IRT tracking, audit readiness, and continuous-improvement insights.
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Framework */}
          <TabsContent value="framework">
            <Card
              className="p-8 rounded-2xl shadow-lg bg-white"
              style={{
                borderWidth: 4,
                borderStyle: "solid",
                borderColor: "var(--rich-green)",
                color: "black",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(0, 0, 0, 0.06)" }}>
                  <Scale className="w-6 h-6" style={{ color: "var(--rich-green)" }} />
                </div>
                <h3 className="text-xl font-semibold" style={{ color: "var(--rich-green)" }}>Framework</h3>
              </div>

              <div className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div
                    className="p-4 rounded-lg shadow-md bg-white"
                    style={{
                      borderWidth: 2,
                      borderStyle: "solid",
                      borderColor: "var(--rich-green)",
                    }}
                  >
                    <h4 className="text-black mb-2">Service Management</h4>
                    <p className="text-black">
                      ITIL-aligned Incident, Request, Change & Problem processes with clear SLAs and escalation paths.
                    </p>
                  </div>

                  <div
                    className="p-4 rounded-lg shadow-md bg-white"
                    style={{
                      borderWidth: 2,
                      borderStyle: "solid",
                      borderColor: "var(--rich-blue)",
                    }}
                  >
                    <h4 className="text-black mb-2">Cadence & Governance</h4>
                    <p className="text-black">
                      Daily KPIs & IRT, weekly LRT/leadership reviews, and quarterly stabilization audits.
                    </p>
                  </div>

                  <div
                    className="p-4 rounded-lg shadow-md bg-white"
                    style={{
                      borderWidth: 2,
                      borderStyle: "solid",
                      borderColor: "var(--rich-purple)",
                    }}
                  >
                    <h4 className="text-black mb-2">Collaboration Model</h4>
                    <p className="text-black">
                      Close partnership with COE, SAP TQM, and business (APAC/EMEA/NASA)
                      to reduce dependencies and drive closure.
                    </p>
                  </div>

                  <div
                    className="p-4 rounded-lg shadow-md bg-white"
                    style={{
                      borderWidth: 2,
                      borderStyle: "solid",
                      borderColor: "var(--vibrant-yellow)",
                    }}
                  >
                    <h4 className="text-black mb-2">Risk & Compliance</h4>
                    <p className="text-black">
                      Audit readiness, RCA/defect prevention, capacity planning, and MOD/LRT risk mitigation.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* KPIs */}
          <TabsContent value="kpis">
            <Card
              className="p-8 rounded-2xl shadow-lg bg-white"
              style={{
                borderWidth: 4,
                borderStyle: "solid",
                borderColor: "var(--vibrant-yellow)",
                color: "black",
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-lg" style={{ backgroundColor: "rgba(0, 0, 0, 0.06)" }}>
                  <BarChart3 className="w-6 h-6" style={{ color: "var(--rich-red)" }} />
                </div>
                <h3 className="text-xl font-semibold" style={{ color: "var(--rich-red)" }}>KPIs</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div
                  className="p-4 rounded-lg shadow-md bg-white"
                  style={{
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "var(--vibrant-yellow)",
                  }}
                >
                  <h4 className="text-black mb-2">3-Day Closure Rate</h4>
                  <p className="text-black">Target &gt; 85% of tickets closed within 3 business days.</p>
                </div>

                <div
                  className="p-4 rounded-lg shadow-md bg-white"
                  style={{
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "var(--vibrant-magenta)",
                  }}
                >
                  <h4 className="text-black mb-2">Reopen Rate</h4>
                  <p className="text-black">Target &lt; 2% reopens with strong RCA & prevention.</p>
                </div>

                <div
                  className="p-4 rounded-lg shadow-md bg-white"
                  style={{
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "var(--rich-green)",
                  }}
                >
                  <h4 className="text-black mb-2">LRT Backlog</h4>
                  <p className="text-black">Weekly closures; manage volume near ~65 tickets.</p>
                </div>

                <div
                  className="p-4 rounded-lg shadow-md bg-white"
                  style={{
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "var(--rich-blue)",
                  }}
                >
                  <h4 className="text-black mb-2">SLA Compliance</h4>
                  <p className="text-black">High adherence across Incidents, SRs, and CRs.</p>
                </div>

                <div
                  className="p-4 rounded-lg shadow-md md:col-span-2 bg-white"
                  style={{
                    borderWidth: 2,
                    borderStyle: "solid",
                    borderColor: "var(--rich-purple)",
                  }}
                >
                  <h4 className="text-black mb-2">Stabilization & MOD</h4>
                  <p className="text-black">
                    Reduce MOD & recurring issues via standardization and permanent fixes.
                  </p>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
