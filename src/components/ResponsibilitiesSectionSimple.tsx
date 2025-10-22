import { Card } from "./ui/card";
import { useState } from "react";

export function ResponsibilitiesSection() {
  const [activeTab, setActiveTab] = useState("roles");

  const roles = [
    {
      icon: "👥",
      title: "Team Leadership",
      description: "Strategic direction, resource allocation, and team development",
    },
    {
      icon: "🎯",
      title: "Project Management",
      description: "Planning, execution, and delivery of key initiatives",
    },
    {
      icon: "⚖️",
      title: "Quality Assurance",
      description: "Maintaining high standards across all deliverables",
    },
    {
      icon: "🎧",
      title: "Customer Relations",
      description: "Managing stakeholder expectations and satisfaction",
    },
  ];

  const subteams = [
    { name: "Development Team", members: 12, focus: "Software engineering and technical implementation" },
    { name: "Operations Team", members: 8, focus: "Infrastructure, monitoring, and system reliability" },
    { name: "Support Team", members: 10, focus: "Customer assistance and issue resolution" },
    { name: "Strategy Team", members: 6, focus: "Planning, analysis, and business development" },
  ];

  const frameworks = [
    { name: "Agile Methodology", description: "Iterative development with regular sprints and reviews" },
    { name: "RACI Matrix", description: "Clear definition of roles and responsibilities" },
    { name: "OKR System", description: "Objective and Key Results for goal alignment" },
    { name: "Continuous Improvement", description: "Regular retrospectives and process optimization" },
  ];

  const kpis = [
    { metric: "Project Delivery Rate", target: "95%", current: "92%" },
    { metric: "Customer Satisfaction", target: "4.5/5", current: "4.3/5" },
    { metric: "Team Productivity", target: "85%", current: "88%" },
    { metric: "Quality Score", target: "90%", current: "91%" },
  ];

  const tabs = [
    { id: "roles", label: "Team Roles", color: "#0068B4" },
    { id: "subteam", label: "Sub-Teams", color: "#E91E8C" },
    { id: "framework", label: "Framework", color: "#00885A" },
    { id: "kpis", label: "KPIs", color: "#FDB913" },
  ];

  return (
    <section id="responsibilities" className="py-20 px-8" style={{ background: 'linear-gradient(135deg, #E41E3F 0%, #5B3A99 100%)' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white mb-4 text-center">Responsibilities</h2>
        <p className="text-center text-white/90 mb-12">
          Our organizational structure and accountability framework
        </p>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-8 p-2 rounded-xl shadow-md" style={{ backgroundColor: '#D4A8C8' }}>
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="py-3 px-4 rounded-lg transition-all"
              style={{
                backgroundColor: activeTab === tab.id ? tab.color : 'transparent',
                color: activeTab === tab.id ? 'white' : 'black',
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="min-h-[400px]">
          {activeTab === "roles" && (
            <div className="grid gap-6 md:grid-cols-2">
              {roles.map((role, index) => (
                <Card
                  key={index}
                  className="p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl"
                  style={{ backgroundColor: '#A3D4D4', borderWidth: '3px', borderStyle: 'solid', borderColor: '#0068B4' }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-3xl">{role.icon}</span>
                    <h3 className="text-black">{role.title}</h3>
                  </div>
                  <p className="text-black/80">{role.description}</p>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "subteam" && (
            <div className="grid gap-6 md:grid-cols-2">
              {subteams.map((team, index) => (
                <Card
                  key={index}
                  className="p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl"
                  style={{ backgroundColor: '#D4A8C8', borderWidth: '3px', borderStyle: 'solid', borderColor: '#E91E8C' }}
                >
                  <h3 className="text-black mb-2">{team.name}</h3>
                  <p className="text-black/70 mb-3">{team.members} members</p>
                  <p className="text-black/80">{team.focus}</p>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "framework" && (
            <div className="grid gap-6 md:grid-cols-2">
              {frameworks.map((framework, index) => (
                <Card
                  key={index}
                  className="p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl"
                  style={{ backgroundColor: '#C8D8B4', borderWidth: '3px', borderStyle: 'solid', borderColor: '#00885A' }}
                >
                  <h3 className="text-black mb-3">{framework.name}</h3>
                  <p className="text-black/80">{framework.description}</p>
                </Card>
              ))}
            </div>
          )}

          {activeTab === "kpis" && (
            <div className="grid gap-6 md:grid-cols-2">
              {kpis.map((kpi, index) => (
                <Card
                  key={index}
                  className="p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl"
                  style={{ backgroundColor: '#F5D8B4', borderWidth: '3px', borderStyle: 'solid', borderColor: '#FDB913' }}
                >
                  <h3 className="text-black mb-4">{kpi.metric}</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-black/70">Target:</span>
                      <span className="text-black">{kpi.target}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-black/70">Current:</span>
                      <span className="text-black">{kpi.current}</span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
