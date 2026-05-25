import { Clock, Coffee } from 'lucide-react';
import { useStore } from '../store/useStore';
import { formatDate, formatDuration } from '../utils/format';

const SessionList = () => {
  const sessions = useStore((state) => state.sessions);

  if (sessions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400">暂无专注记录，开始你的第一个番茄钟吧！</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sessions.map((session) => (
        <div
          key={session._id}
          className="p-4 bg-slate-700 border border-slate-600 rounded-lg"
        >
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-white font-semibold text-lg">{session.taskName}</h3>
              <p className="text-gray-400 text-sm mt-1">
                {formatDate(session.startTime)}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-1 text-green-400">
                <Clock className="w-4 h-4" />
                <span className="font-semibold">{formatDuration(session.duration)}</span>
              </div>
              <div className="flex items-center space-x-1 text-amber-400 mt-1">
                <Coffee className="w-4 h-4" />
                <span className="text-sm">{session.interruptions} 次中断</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SessionList;
