import { useState, useRef } from 'react';
import { UploadCloud, FileVideo, FileAudio, FileImage, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function UploadSection({ activeTab, onAnalysisComplete, onAnalysisStart }) {
  const [dragActive, setDragActive] = useState(false);
  const [file, setFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile) => {
    setFile(selectedFile);
    setUploadProgress(0);
  };

  const removeFile = () => {
    setFile(null);
    setUploadProgress(0);
  };

  const getFileIcon = () => {
    if (!file) return <UploadCloud className="w-12 h-12 text-gray-400 mb-4" />;
    if (file.type.startsWith('video/')) return <FileVideo className="w-12 h-12 text-[var(--color-youtube-red)] mb-4" />;
    if (file.type.startsWith('audio/')) return <FileAudio className="w-12 h-12 text-blue-400 mb-4" />;
    if (file.type.startsWith('image/')) return <FileImage className="w-12 h-12 text-green-400 mb-4" />;
    return <UploadCloud className="w-12 h-12 text-gray-400 mb-4" />;
  };

  const startAnalysis = async () => {
    if (!file) return;
    
    onAnalysisStart();
    setUploadProgress(10);
    
    const formData = new FormData();
    formData.append('file', file);
    formData.append('tab', activeTab);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 90) {
          clearInterval(interval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      const response = await axios.post('http://localhost:8000/api/analyze', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      clearInterval(interval);
      setUploadProgress(100);
      
      // Allow progress bar to hit 100 before hiding
      setTimeout(() => {
        onAnalysisComplete(response.data);
        setUploadProgress(0);
      }, 500);
      
    } catch (error) {
      console.error("Analysis failed", error);
      clearInterval(interval);
      alert("Failed to analyze video. Backend may be offline.");
      onAnalysisComplete(null);
    }
  };

  return (
    <div className="glass-card p-6 h-full flex flex-col">
      <h3 className="text-lg font-semibold mb-4">Upload Media</h3>
      <p className="text-sm text-gray-400 mb-6">
        {activeTab === 'pre-editing' 
          ? "Upload raw audio or video clips to check for potential strikes before investing editing time."
          : "Upload your final cut to get a comprehensive risk score and timestamped warnings."}
      </p>

      {!file ? (
        <div 
          className={`flex-1 border-2 border-dashed rounded-xl flex flex-col items-center justify-center p-6 text-center transition-all cursor-pointer ${dragActive ? 'border-[var(--color-youtube-red)] bg-red-900/10' : 'border-gray-600 hover:border-gray-400 hover:bg-white/5'}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <input 
            ref={fileInputRef}
            type="file" 
            className="hidden" 
            accept="video/*,audio/*,image/*" 
            onChange={handleChange} 
          />
          {getFileIcon()}
          <p className="font-medium text-white mb-1">Drag and drop file here</p>
          <p className="text-sm text-gray-400">or click to browse</p>
          <p className="text-xs text-gray-500 mt-4">Supports MP4, MP3, WAV, JPG</p>
        </div>
      ) : (
        <div className="flex-1 border border-white/10 bg-[var(--color-youtube-dark)] rounded-xl flex flex-col p-6 items-center justify-center">
           {getFileIcon()}
           <p className="font-medium text-white truncate w-full flex justify-center text-center mb-2">{file.name}</p>
           <p className="text-sm text-gray-400 mb-6">{(file.size / (1024 * 1024)).toFixed(2)} MB</p>
           
           {uploadProgress > 0 ? (
              <div className="w-full mb-4">
                <div className="flex justify-between text-xs mb-1">
                  <span>Analyzing...</span>
                  <span>{uploadProgress}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div className="bg-[var(--color-youtube-red)] h-2 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }}></div>
                </div>
              </div>
           ) : (
              <div className="flex gap-3 w-full">
                <button 
                  onClick={removeFile}
                  className="flex-1 py-2 px-4 rounded-md border border-gray-600 text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={startAnalysis}
                  className="flex-1 py-2 px-4 rounded-md bg-[var(--color-youtube-red)] hover:bg-red-700 text-sm font-medium transition-colors flex justify-center items-center gap-2 text-white"
                >
                  <UploadCloud className="w-4 h-4" /> Start Analysis
                </button>
              </div>
           )}
        </div>
      )}
    </div>
  );
}
