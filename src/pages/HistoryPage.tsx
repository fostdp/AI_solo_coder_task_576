import SessionList from '../components/SessionList';

const HistoryPage = () => {
  return (
    <div className="min-h-screen bg-slate-900 pt-12 pb-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">历史记录</h1>
          <p className="text-gray-400">查看你的专注记录和完成情况</p>
        </div>
        <SessionList />
      </div>
    </div>
  );
};

export default HistoryPage;
