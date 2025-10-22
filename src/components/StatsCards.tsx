import { Card } from './ui/card';
import { TrendingUp, CheckCircle2, Award } from 'lucide-react';

export function StatsCards() {
  const stats = [
    {
      title: 'Performance KPIs',
      value: '94.5%',
      change: '+5.2%',
      description: 'Overall team efficiency',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      title: 'Ticket Closures',
      value: '1,247',
      change: '+12.3%',
      description: 'Resolved this quarter',
      icon: CheckCircle2,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      title: 'Awards & Recognition',
      value: '8',
      change: '+2',
      description: 'Team achievements',
      icon: Award,
      color: 'text-amber-600',
      bgColor: 'bg-amber-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title} className="p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <span className={`text-sm ${stat.color}`}>{stat.change}</span>
            </div>
            
            <div className="text-gray-600 text-sm mb-1">{stat.title}</div>
            <div className="text-3xl mb-1">{stat.value}</div>
            <div className="text-gray-500 text-sm">{stat.description}</div>
          </Card>
        );
      })}
    </div>
  );
}
