import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function HeroCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1B23] to-[#050506] border border-white/10 p-8 md:p-12">
      <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full filter blur-3xl animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-purple-500/10 rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-fadeIn">
            Forensic Voice
            <span className="block text-indigo-400">Analyzer</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            Upload audio files to separate and analyze individual voices with advanced AI technology.
          </p>
        </div>
        <div className="flex-shrink-0">
          <div className="relative w-64 h-64 rounded-2xl overflow-hidden border border-white/20">
            <img
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=800&fit=crop&auto=format"
              alt="Voice Analysis Technology"
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/800x800/1a1a2e/eaeaea?text=Tech';
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}