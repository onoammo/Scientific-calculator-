
import React, { useRef, useEffect } from 'react';

interface HistoryProps {
  entries: string[];
}

const History: React.FC<HistoryProps> = ({ entries }) => {
  const endOfHistoryRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endOfHistoryRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [entries]);

  return (
    <div className="bg-slate-800 rounded-xl shadow-2xl p-4 h-full flex flex-col">
      <h2 className="text-xl font-bold text-slate-300 border-b border-slate-600 pb-2 mb-4 flex-shrink-0">
        History
      </h2>
      <div className="flex-grow overflow-y-auto pr-2">
        {entries.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-slate-500 text-center">No calculations yet.</p>
          </div>
        ) : (
          <ul className="text-slate-300 space-y-3">
            {entries.map((entry, index) => (
              <li key={index} className="text-right font-mono text-slate-400 text-sm break-words">
                {entry.split('=')[0]}=<br/><span className="text-slate-200 text-lg">{entry.split('=')[1]}</span>
              </li>
            ))}
            <div ref={endOfHistoryRef} />
          </ul>
        )}
      </div>
    </div>
  );
};

export default History;
