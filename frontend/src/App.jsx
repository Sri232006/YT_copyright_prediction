import { useState } from 'react';
import LandingPage from './components/LandingPage';
import UploadSection from './components/UploadSection';
import AnalysisDashboard from './components/AnalysisDashboard';
import { Play, ShieldAlert, Sparkles } from 'lucide-react';

function App() {
  const [started, setStarted] = useState(false);
  const [activeTab, setActiveTab] = useState('pre-editing'); // 'pre-editing' | 'post-editing'
  const [analysisResult, setAnalysisResult] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Switch to application when user clicks "Analyze Video"
  if (!started) {
    return <LandingPage onStart={() => setStarted(true)} />;
  }

  return (
    <div className="min-h-screen bg-[var(--color-youtube-dark)] text-white font-sans flex flex-col">
      {/* Navbar */}
      <header className="glass-header sticky top-0 z-50 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Play className="text-[var(--color-youtube-red)] w-8 h-8" />
          <h1 className="text-xl font-bold tracking-tight">Copyright Risk AI</h1>
        </div>
        <div className="flex items-center gap-2 text-sm text-[var(--color-youtube-lightgray)]">
          <ShieldAlert className="w-4 h-4" />
          <span>Protection Active</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-8 flex flex-col gap-6">

        {/* Tabs */}
        <div className="flex bg-[var(--color-youtube-darkgray)] p-1 rounded-lg w-fit">
          <button
            className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'pre-editing' ? 'bg-[var(--color-youtube-dark)] text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('pre-editing')}
          >
            Pre Editing (Raw Audio)
          </button>
          <button
            className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'post-editing' ? 'bg-[var(--color-youtube-dark)] text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
            onClick={() => setActiveTab('post-editing')}
          >
            Post Editing (Final Cut)
          </button>
        </div>

        {/* Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-1 flex flex-col gap-6">
            <UploadSection
              activeTab={activeTab}
              onAnalysisComplete={(data) => {
                setAnalysisResult(data);
                setIsAnalyzing(false);
              }}
              onAnalysisStart={() => {
                setIsAnalyzing(true);
                setAnalysisResult(null);
              }}
            />
          </div>

          <div className="lg:col-span-2">
            <div className="glass-card p-6 min-h-[500px] flex flex-col">
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white/10">
                <Sparkles className="w-5 h-5 text-[var(--color-youtube-red)]" />
                <h2 className="text-lg font-semibold">AI Analysis Results</h2>
              </div>

              <AnalysisDashboard
                isAnalyzing={isAnalyzing}
                result={analysisResult}
              />
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;
