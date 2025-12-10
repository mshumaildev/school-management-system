// components/DashboardCard.tsx
interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: string;
  color: string;
}

export default function DashboardCard({ title, value, icon, color }: DashboardCardProps) {
  return (
    <div className={`bg-white rounded-lg shadow p-6 border-l-4 ${color}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-800 mt-2">{value}</p>
        </div>
        <div className="text-4xl">{icon}</div>
      </div>
    </div>
  );
}
