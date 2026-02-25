import { useState, useEffect } from 'react';
import Header from '../components/header';
import Footer from '../components/footer';
import HeroCard from '../components/heroCard';
import UploadSection from '../components/uploadSection';
import AnalysisResults from '../components/analysisResults';
import ProgressBar from '../components/progressBar';
import PitchCharts from '../components/pitchCharts';
import { API_BASE_URL, API_ENDPOINTS } from '../config/api';

export default function Analyzer() {
  const [file, setFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState(null);
  const [modelStatus, setModelStatus] = useState('idle');
  const [waveform, setWaveform] = useState(null);
  const [batchQueue, setBatchQueue] = useState([]);
  const [batchProgress, setBatchProgress] = useState({});

  const mockResults = {
    voices: [
      {
        id: 'voice-1',
        duration: 45.2,
        confidence: 0.92,
        minPitch: 85,
        avgPitch: 125,
        maxPitch: 180,
        pitchData: [20, 35, -15, 25, -10, 30, -20],
        downloadUrl: 'https://example.com/download/voice-1.wav',
        frequencyRange: '85-180 Hz'
      },
      {
        id: 'voice-2',
        duration: 38.7,
        confidence: 0.88,
        minPitch: 165,
        avgPitch: 220,
        maxPitch: 280,
        pitchData: [-10, 20, -25, 15, -30, 25, -15],
        downloadUrl: 'https://example.com/download/voice-2.wav',
        frequencyRange: '165-280 Hz'
      },
      {
        id: 'voice-3',
        duration: 52.1,
        confidence: 0.85,
        minPitch: 95,
        avgPitch: 140,
        maxPitch: 195,
        pitchData: [15, -20, 30, -15, 20, -25, 10],
        downloadUrl: 'https://example.com/download/voice-3.wav',
        frequencyRange: '95-195 Hz'
      }
    ]
  };

  const handleUpload = (uploadedFile) => {
    setFile(uploadedFile);
    setResults(null);
    setWaveform(null);
    
    // Add to batch queue
    const newItem = {
      id: Date.now().toString(),
      file: uploadedFile,
      status: 'pending',
      progress: 0
    };
    setBatchQueue(prev => [...prev, newItem]);
  };

  const handleAnalyze = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    setProgress(0);
    setModelStatus('loading');

    // TODO: connect API endpoint using src/config/api.js
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsAnalyzing(false);
          setResults(mockResults);
          setModelStatus('complete');
          
          // Update batch queue
          setBatchQueue(prev => prev.map(item => 
            item.file === file 
              ? { ...item, status: 'complete', progress: 100 }
              : item
          ));
          
          // Generate mock waveform data
          const mockWaveform = Array.from({ length: 200 }, () => 
            Math.random() * 0.8 + 0.1
          );
          setWaveform(mockWaveform);
          
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  useEffect(() => {
    if (file && !isAnalyzing && !results) {
      handleAnalyze();
    }
  }, [file]);

  return (
    <div className="min-h-screen bg-[#050506] text-white">
      <Header />
      
      <main className="container mx-auto px-4 md:px-6 py-12 md:py-24">
        <div className="space-y-12">
          <HeroCard />
          
          <div className="grid gap-8">
            <UploadSection onUpload={handleUpload} />
            
            {batchQueue.length > 0 && (
              <div className="bg-gradient-to-r from-[#1A1B23] to-[#1A1B23]/50 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl shadow-indigo-500/10">
                <h3 className="text-2xl font-bold mb-6">Batch Processing Queue</h3>
                <div className="space-y-4">
                  {batchQueue.map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                      <div className="flex-1">
                        <h4 className="font-semibold mb-1">{item.file.name}</h4>
                        <div className="w-full bg-white/10 rounded-full h-2">
                          <div 
                            className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        item.status === 'complete' ? 'bg-green-500/20 text-green-400' :
                        item.status === 'processing' ? 'bg-yellow-500/20 text-yellow-400' :
                        'bg-white/10 text-white/60'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {isAnalyzing && (
              <>
                <ProgressBar 
                  progress={progress} 
                  status={modelStatus === 'loading' ? "Loading AI models..." : "Analyzing audio and separating voices..."} 
                />
                
                {modelStatus === 'loading' && (
                  <div className="bg-gradient-to-r from-[#1A1B23] to-[#1A1B23]/50 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl shadow-indigo-500/10">
                    <div className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse"></div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">Model Loading</h3>
                        <p className="text-white/60">Initializing voice separation models...</p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
            
            {results && (
              <>
                <AnalysisResults results={results} />
                
                {results.voices && (
                  <div className="bg-gradient-to-r from-[#1A1B23] to-[#1A1B23]/50 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl shadow-indigo-500/10">
                    <h3 className="text-2xl font-bold mb-6">Separated Voice Tracks</h3>
                    <div className="grid gap-4">
                      {results.voices.map((voice) => (
                        <div key={voice.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10">
                          <div className="flex-1">
                            <h4 className="font-semibold mb-1">Voice {voice.id.split('-')[1]}</h4>
                            <p className="text-sm text-white/60">
                              Duration: {voice.duration}s • Confidence: {(voice.confidence * 100).toFixed(1)}% • Range: {voice.frequencyRange}
                            </p>
                          </div>
                          <button
                            onClick={() => window.open(voice.downloadUrl, '_blank')}
                            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors duration-300 text-sm font-medium"
                          >
                            Download
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {waveform && (
                  <div className="bg-gradient-to-r from-[#1A1B23] to-[#1A1B23]/50 backdrop-blur-xl rounded-2xl p-8 border border-white/10 shadow-2xl shadow-indigo-500/10">
                    <h3 className="text-2xl font-bold mb-6">Waveform Visualization</h3>
                    <div className="h-32 flex items-end justify-center space-x-1">
                      {waveform.map((height, index) => (
                        <div
                          key={index}
                          className="bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t"
                          style={{
                            height: `${height * 100}%`,
                            width: '4px',
                            animationDelay: `${index * 10}ms`
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
                
                <PitchCharts voices={results.voices} />
              </>
            )}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}