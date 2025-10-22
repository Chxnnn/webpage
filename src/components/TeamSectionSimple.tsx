import { Card } from "./ui/card";

type Member = { name: string; role: string };

export function TeamSectionSimple() {
  const members: Member[] = [
    { name: "Saravanakumar", role: "Head of LS ERP operations" },
    { name: "Surendra Babu", role: "Senior Specialist" },
    { name: "Jayanth M", role: "Architect" },
    { name: "Bala G", role: "Ass. Architect" },
    { name: "Sriram Prabhu", role: "Ass. Architect" },
    { name: "Dayanand", role: "Ass. Architect" },
  ];

  return (
    <section id="team" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-gray-900 mb-2 text-center">Meet the Team</h2>
        <p className="text-center text-gray-600 mb-10">
          A simple grid of our core members
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((m) => (
            <Card
              key={m.name}
              className="p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="text-center">
                <h3 className="text-gray-900 mb-1">{m.name}</h3>
                <p className="text-gray-600">{m.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
