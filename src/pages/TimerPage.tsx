import Timer from '../components/Timer';

const TimerPage = () => {
  return (
    <div className="min-h-screen bg-slate-900 pt-12 pb-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">专注计时</h1>
          <p className="text-gray-400">25分钟专注，高效完成任务</p>
        </div>
        <Timer />
      </div>
    </div>
  );
};

export default TimerPage;
