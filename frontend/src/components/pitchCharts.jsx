import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function PitchCharts({ voices }) {
  if (!voices || voices.length === 0) return null;

  return (
    <div className="bg-[#1A1B23] rounded-2xl border border-white/10 p-6 md:p-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Icon name="TrendingUp" className="w-6 h-6 text-indigo-400" />
        Pitch Analysis Charts
      </h2>

      <div className="grid gap-6">
        {voices.map((voice, index) => (
          <div key={voice.id} className="bg-white/5 rounded-lg border border-white/10 p-4">
            <h3 className="text-lg font-semibold text-white mb-4">Voice {index + 1}</h3>
            <div className="h-48 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-lg relative overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 400 200">
                <defs>
                  <linearGradient id={`gradient${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#5E6AD2" stopOpacity="0.2" />
                  </linearGradient>
                </defs>
                <path
                  d={`M 0 100 Q 50 ${100 - voice.pitchData[0]} 100 100 T 200 100 T 300 100 T 400 100`}
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                />
                <path
                  d={`M 0 100 Q 50 ${100 - voice.pitchData[0]} 100 100 T 200 100 T 300 100 T 400 100 L 400 200 L 0 200 Z`}
                  fill={`url(#gradient${index})`}
                />
              </svg>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-white/60 text-sm">Min Pitch</p>
                <p className="text-white font-semibold">{voice.minPitch} Hz</p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Avg Pitch</p>
                <p className="text-white font-semibold">{voice.avgPitch} Hz</p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Max Pitch</p>
                <p className="text-white font-semibold">{voice.maxPitch} Hz</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}