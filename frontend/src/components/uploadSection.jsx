import { useState } from 'react';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function UploadSection({ onUpload }) {
  const [isDragging, setIsDragging] = useState(false);
  const [file, setFile] = useState(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && droppedFile.type.startsWith('audio/')) {
      setFile(droppedFile);
      onUpload(droppedFile);
    }
  };

  const handleFileSelect = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && selectedFile.type.startsWith('audio/')) {
      setFile(selectedFile);
      onUpload(selectedFile);
    }
  };

  return (
    <div className="bg-[#1A1B23] rounded-2xl border border-white/10 p-6 md:p-8">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
        <Icon name="Upload" className="w-6 h-6 text-indigo-400" />
        Upload Audio File
      </h2>
      
      <div
        className={`border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 ${
          isDragging ? 'border-indigo-400 bg-indigo-500/10' : 'border-white/20 hover:border-white/40'
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <Icon name="Mic" className="w-12 h-12 text-white/60 mx-auto mb-4" />
        <p className="text-white/80 mb-2">Drag and drop your audio file here</p>
        <p className="text-white/60 text-sm mb-4">or</p>
        <label className="inline-block">
          <input
            type="file"
            accept="audio/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <span className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg cursor-pointer transition-colors duration-300">
            <Icon name="FileAudio" className="w-5 h-5" />
            Browse Files
          </span>
        </label>
      </div>

      {file && (
        <div className="mt-6 p-4 bg-white/5 rounded-lg border border-white/10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icon name="Music" className="w-5 h-5 text-indigo-400" />
              <div>
                <p className="text-white font-medium">{file.name}</p>
                <p className="text-white/60 text-sm">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
            </div>
            <Icon name="CheckCircle" className="w-5 h-5 text-green-400" />
          </div>
        </div>
      )}
    </div>
  );
}