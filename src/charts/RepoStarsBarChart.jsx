
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function RepoStarsBarChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="text-sm text-zinc-500 py-8 text-center">No star metrics available.</div>;
  }

  // Map data safely for chart consumption
  const chartData = data.map(repo => ({
    name: repo.name.length > 12 ? `${repo.name.substring(0, 10)}...` : repo.name,
    Stars: repo.stars || 0
  }));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" h="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: -30, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis dataKey="name" stroke="#71717a" fontSize={10} tickLine={false} />
          <YAxis stroke="#71717a" fontSize={10} tickLine={false} allowDecimals={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '6px', color: '#f4f4f5' }}
            itemStyle={{ color: '#3b82f6' }}
          />
          <Bar dataKey="Stars" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={16} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}