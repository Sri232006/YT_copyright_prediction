import { motion } from 'framer-motion';
import { Loader2, Music, Copy, Activity, ShieldAlert, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import RiskMeter from './RiskMeter';
import Suggestions from './Suggestions';

export default function AnalysisDashboard({ isAnalyzing, result }) {
  if (isAnalyzing) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 py-12">
        <Loader2 className="w-16 h-16 text-[var(--color-youtube-red)] animate-spin mb-6" />
        <h3 className="text-xl font-medium animate-pulse">AI Agent is scanning file...</h3>
        <p className="text-sm text-gray-400 mt-2 text-center max-w-sm">
          Extracting audio signatures, isolating background tracks, and comparing against the Content ID reference database.
        </p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center flex-1 py-12 text-gray-500">
        <Activity className="w-16 h-16 mb-4 opacity-50" />
        <p>No analysis data yet. Upload a media file to begin.</p>
      </div>
    );
  }

  const { prediction_result, suggestions } = result;
  const { risk_level, risk_score, features } = prediction_result;

  return (
    <div className="flex flex-col gap-6">
      
      {/* Top Row: Risk Meter + Suggestions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RiskMeter score={risk_score} level={risk_level} />
        <Suggestions list={suggestions} riskLevel={risk_level} />
      </div>
      
      {/* Bottom Row: AI Insights Cards */}
      <div className="mt-4">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4 border-b border-white/10 pb-2">Diagnostic Factors</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-start shadow-sm">
            <div className="flex items-center gap-2 mb-3 w-full">
              <div className="p-2 bg-[var(--color-youtube-darkgray)] rounded-md"><Music className="w-5 h-5 text-purple-400" /></div>
              <h4 className="text-sm font-semibold">Background Music</h4>
            </div>
            
            <div className="flex items-center gap-2 mt-auto">
              {features.background_music_detected ? (
                <><XCircle className="w-5 h-5 text-red-400" /> <span className="text-white font-medium">Detected</span></>
              ) : (
                <><CheckCircle2 className="w-5 h-5 text-green-400" /> <span className="text-white font-medium">Clean</span></>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-start shadow-sm">
            <div className="flex items-center gap-2 mb-3 w-full">
              <div className="p-2 bg-[var(--color-youtube-darkgray)] rounded-md"><Copy className="w-5 h-5 text-blue-400" /></div>
              <h4 className="text-sm font-semibold">Clip Reuse</h4>
            </div>
            
            <div className="flex items-center gap-2 mt-auto">
              {features.clip_reuse_percentage > 20 ? (
                <><AlertTriangle className="w-5 h-5 text-yellow-400" /> <span className="text-white font-medium">{features.clip_reuse_percentage.toFixed(1)}% Match</span></>
              ) : (
                <><CheckCircle2 className="w-5 h-5 text-green-400" /> <span className="text-white font-medium">{features.clip_reuse_percentage.toFixed(1)}% (Low)</span></>
              )}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col items-start shadow-sm">
            <div className="flex items-center gap-2 mb-3 w-full">
              <div className="p-2 bg-[var(--color-youtube-darkgray)] rounded-md"><Activity className="w-5 h-5 text-green-400" /></div>
              <h4 className="text-sm font-semibold">Voice/Music Ratio</h4>
            </div>
            
            <div className="flex items-center gap-2 mt-auto">
              {features.voice_to_music_ratio < 1.0 ? (
                <><AlertTriangle className="w-5 h-5 text-yellow-400" /> <span className="text-white font-medium">{features.voice_to_music_ratio.toFixed(2)} (Music heavy)</span></>
              ) : (
                <><CheckCircle2 className="w-5 h-5 text-green-400" /> <span className="text-white font-medium">{features.voice_to_music_ratio.toFixed(2)} (Voice clear)</span></>
              )}
            </div>
          </motion.div>
          
        </div>
      </div>
      
    </div>
  );
}
