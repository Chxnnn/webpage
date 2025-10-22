import { Card } from "./ui/card";
import { Avatar, AvatarFallback } from "./ui/avatar";

export function TeamMembers() {
  const members = [
    { name: "Saravanakumar", role: "Head of LS ERP operations" },
    { name: "Surendra Babu", role: "Senior Specialist" },
    { name: "Jayanth M", role: "Architect" },
    { name: "Bala G", role: "Ass. Architect" },
    { name: "Sriram Prabhu", role: "Ass. Architect" },
    { name: "Dayanand", role: "Ass. Architect" },
  ];

  return (
    <section className="mb-8">
      <div className="mb-6">
        <h2 className="text-gray-900 mb-2 text-xl font-semibold">Our Team</h2>
        <p className="text-gray-600">Meet the talented individuals driving our success</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {members.map((member) => {
          const initials = member.name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase();

          return (
            <Card
              key={member.name}
              className="p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col items-center text-center">
                <Avatar className="w-16 h-16 mb-4">
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
                <h3 className="text-gray-900 font-medium mb-1">{member.name}</h3>
                <p className="text-gray-600 text-sm">{member.role}</p>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
