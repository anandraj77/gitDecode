
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function TimelineLineChart({ data }) {
  // Aggregate repositories created over chronological sequence windows
  const timelineData = data.reduce((acc, current) => {
    const year = current.date.substring(0, 4);
    const existing = acc.find(item => item.year === year);
    if (existing) {
      existing.Repositories += 1;
    } else {
      acc.push({ year, Repositories: 1 });
    }
    return acc;
  }, []).sort((a,b) => parseInt(a.year) - parseInt(b.year));

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" h="100%">
        <LineChart data={timelineData} margin={{ top: 15, right: 20, left: -25, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
          <XAxis dataKey="year" stroke="#71717a" fontSize={11} tickLine={false} />
          <YAxis stroke="#71717a" fontSize={11} tickLine={false} allowDecimals={false} />
          <Tooltip 
            contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '6px', color: '#f4f4f5' }}
          />
          <Line type="monotone" dataKey="Repositories" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} activeDot={{ r: 6 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}