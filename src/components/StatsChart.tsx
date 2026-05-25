import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import type { StatsData } from '../../shared/types';

interface StatsChartProps {
  title: string;
  data: StatsData[];
}

const StatsChart = ({ title, data }: StatsChartProps) => {
  const totalMinutes = data.reduce((sum, item) => sum + item.value, 0);

  if (data.length === 0) {
    return (
      <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
        <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
        <div className="text-center py-12">
          <p className="text-gray-400">暂无数据</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-700 rounded-xl p-6 border border-slate-600">
      <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
      <div className="text-center mb-4">
        <span className="text-3xl font-bold text-red-400">{totalMinutes}</span>
        <span className="text-gray-400 ml-2">总专注分钟</span>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: '#1e293b',
                border: '1px solid #475569',
                borderRadius: '8px',
                color: '#fff',
              }}
              formatter={(value: number) => [`${value} 分钟`, '专注时长']}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => <span className="text-gray-300">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatsChart;
