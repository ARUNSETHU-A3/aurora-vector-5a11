import { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function AnalysisResults({ results }) {
  const [downloading, setDownloading] = useState({});

  const handleDownload = async (voiceId) => {
    setDownloading({ ...downloading, [voiceId]: true });
    // TODO: connect API endpoint using src/config/api.js
    setTimeout(() => {
      setDownloading({ ...downloading, [voiceId]: false });
    }, 2000);
  };

  if (!results) return null;

  return (
    <div className="bg-[#1A1B23] rounded-2xl border border-white/10 p-6 md:p-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Icon name="Users" className="w-6 h-6 text-indigo-400" />
        Voice Separation Results
      </h2>

      <div className="grid gap-4">
        {results.voices.map((voice, index) => (
          <div key={voice.id} className="bg-white/5 rounded-lg border border-white/10 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                  <span className="text-white font-bold">{index + 1}</span>
                </div>
                <div>
                  <p className="text-white font-medium">Voice {index + 1}</p>
                  <p className="text-white/60 text-sm">
                    Duration: {voice.duration}s • Confidence: {(voice.confidence * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleDownload(voice.id)}
                disabled={downloading[voice.id]}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg transition-all duration-300 disabled:opacity-50"
              >
                {downloading[voice.id] ? (
                  <Icon name="Loader2" className="w-4 h-4 animate-spin" />
                ) : (
                  <Icon name="Download" className="w-4 h-4" />
                )}
                Download
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}