export default function ProgressBar({ progress, status }) {
  return (
    <div className="bg-[#1A1B23] rounded-2xl border border-white/10 p-6 md:p-8">
      <h2 className="text-2xl font-bold text-white mb-6">Analysis Progress</h2>
      
      <div className="space-y-4">
        <div className="flex justify-between text-white/80">
          <span>{status}</span>
          <span>{progress}%</span>
        </div>
        
        <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
          <div
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}