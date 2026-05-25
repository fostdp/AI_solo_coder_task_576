import { useEffect } from 'react';
import { useStore } from '../store/useStore';
import { statsApi } from '../utils/api';
import StatsChart from '../components/StatsChart';

const StatsPage = () => {
  const { dailyStats, weeklyStats, setDailyStats, setWeeklyStats } = useStore();

  useEffect(() => {
    const fetchStats = async () => {
      const dailyRes = await statsApi.getDaily();
      if (dailyRes.success && dailyRes.data) {
        setDailyStats(dailyRes.data);
      }

      const weeklyRes = await statsApi.getWeekly();
      if (weeklyRes.success && weeklyRes.data) {
        setWeeklyStats(weeklyRes.data);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 pt-12 pb-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">数据统计</h1>
          <p className="text-gray-400">查看你的专注时长分布和效率分析</p>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          <StatsChart title="今日专注分布" data={dailyStats} />
          <StatsChart title="本周专注分布" data={weeklyStats} />
        </div>
      </div>
    </div>
  );
};

export default StatsPage;
