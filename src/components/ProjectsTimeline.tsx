import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Calendar, Users, CheckCircle2 } from 'lucide-react';

export function ProjectsTimeline() {
  const projects = [
    {
      title: 'Cloud Migration Initiative',
      status: 'Completed',
      date: 'Q4 2024',
      team: '8 members',
      description: 'Successfully migrated legacy systems to cloud infrastructure, improving scalability by 300%.',
      statusColor: 'bg-green-100 text-green-700',
    },
    {
      title: 'Customer Portal Redesign',
      status: 'In Progress',
      date: 'Q1 2025',
      team: '5 members',
      description: 'Modernizing customer-facing portal with enhanced UX and real-time analytics.',
      statusColor: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'AI-Powered Analytics Platform',
      status: 'In Progress',
      date: 'Q1-Q2 2025',
      team: '6 members',
      description: 'Building machine learning pipeline for predictive business intelligence.',
      statusColor: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'Mobile App Launch',
      status: 'Planning',
      date: 'Q2 2025',
      team: '4 members',
      description: 'Native mobile applications for iOS and Android with offline capabilities.',
      statusColor: 'bg-amber-100 text-amber-700',
    },
  ];

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-gray-900 mb-2">Key Projects & Milestones</h2>
        <p className="text-gray-600">Recent achievements and ongoing initiatives</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card key={project.title} className="p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-gray-900 flex-1">{project.title}</h3>
              <Badge className={`${project.statusColor} ml-2`}>
                {project.status}
              </Badge>
            </div>
            
            <p className="text-gray-600 mb-4">{project.description}</p>
            
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{project.date}</span>
              </div>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                <span>{project.team}</span>
              </div>
              {project.status === 'Completed' && (
                <div className="flex items-center gap-1 text-green-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
