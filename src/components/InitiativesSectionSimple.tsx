import { Card } from "./ui/card";
import { Badge } from "./ui/badge-simple";

export function InitiativesSection() {
  const currentProjects = [
    {
      name: "Customer Portal Redesign",
      status: "In Progress",
      progress: 65,
      deadline: "Aug 2025",
      color: "#0068B4",
      icon: "✓",
    },
    {
      name: "AI Chatbot Integration",
      status: "Planning",
      progress: 25,
      deadline: "Sep 2025",
      color: "#E91E8C",
      icon: "🕐",
    },
    {
      name: "Mobile App Launch",
      status: "In Progress",
      progress: 80,
      deadline: "Jul 2025",
      color: "#00885A",
      icon: "⚡",
    },
    {
      name: "Data Analytics Platform",
      status: "Research",
      progress: 15,
      deadline: "Oct 2025",
      color: "#FDB913",
      icon: "💡",
    },
  ];

  const strategicGoals = [
    "Increase customer engagement by 40% through improved platform features",
    "Reduce operational costs by 25% through automation and optimization",
    "Expand service offerings to include 3 new product lines by end of year",
    "Achieve industry certification for quality and excellence standards",
  ];

  const innovation = [
    { title: "AI & Machine Learning", description: "Implementing intelligent automation across workflows" },
    { title: "Cloud Migration", description: "Transitioning to scalable cloud infrastructure" },
    { title: "API Ecosystem", description: "Building robust integration capabilities" },
    { title: "User Experience", description: "Redesigning interfaces for optimal usability" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Progress":
        return "#00B8D4";
      case "Planning":
        return "#D4A8C8";
      case "Research":
        return "#F5D8B4";
      default:
        return "#C8D8B4";
    }
  };

  return (
    <section id="initiatives" className="py-20 px-8" style={{ background: 'linear-gradient(135deg, #FDB913 0%, #E41E3F 100%)' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-white mb-4 text-center">Priority Initiatives</h2>
        <p className="text-center text-white/90 mb-12">
          Our current projects and strategic focus areas
        </p>

        {/* Current Projects */}
        <div className="mb-12">
          <h3 className="text-white mb-6">Current Projects</h3>
          <div className="grid gap-6 md:grid-cols-2">
            {currentProjects.map((project, index) => (
              <Card
                key={index}
                className="p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
                style={{ backgroundColor: project.color, borderWidth: '4px', borderStyle: 'solid', borderColor: '#ffffff' }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-white">{project.name}</h4>
                  <Badge
                    className="text-black"
                    style={{ backgroundColor: getStatusColor(project.status) }}
                  >
                    {project.status}
                  </Badge>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-white/90 text-sm mb-2">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <div className="w-full bg-white/30 rounded-full h-3">
                      <div
                        className="bg-white h-3 rounded-full transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-white/90 text-sm">
                    <span>🗓️</span>
                    <span>Deadline: {project.deadline}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Strategic Goals */}
        <div className="mb-12">
          <h3 className="text-white mb-6">Strategic Goals</h3>
          <Card
            className="p-8 rounded-2xl shadow-lg"
            style={{ backgroundColor: '#5B3A99', borderWidth: '4px', borderStyle: 'solid', borderColor: '#ffffff' }}
          >
            <ul className="space-y-4">
              {strategicGoals.map((goal, index) => (
                <li key={index} className="flex gap-3 text-white">
                  <span className="text-xl flex-shrink-0">🎯</span>
                  <span className="flex-1">{goal}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        {/* Innovation Focus */}
        <div>
          <h3 className="text-white mb-6">Innovation Focus</h3>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {innovation.map((item, index) => (
              <Card
                key={index}
                className="p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
                style={{ backgroundColor: '#ffffff', borderWidth: '3px', borderStyle: 'solid', borderColor: '#5B3A99' }}
              >
                <h4 className="text-black mb-3">{item.title}</h4>
                <p className="text-black/70 text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
