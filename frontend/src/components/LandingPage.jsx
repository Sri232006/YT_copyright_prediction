import { motion } from 'framer-motion';
import { PlayCircle, ShieldCheck, Zap, Activity } from 'lucide-react';

export default function LandingPage({ onStart }) {
  return (
    <div className="min-h-screen bg-[var(--color-youtube-dark)] text-white flex flex-col items-center justify-center p-6 overflow-hidden relative">
      
      {/* Background decoration */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--color-youtube-red)]/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl w-full text-center z-10 flex flex-col items-center"
      >
        <div className="mb-6 inline-flex items-center justify-center p-4 bg-[var(--color-youtube-darkgray)]/50 rounded-full border border-white/10 shadow-glass backdrop-blur-md">
          <PlayCircle className="w-12 h-12 text-[var(--color-youtube-red)]" />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-[var(--color-youtube-lightgray)]">
          YouTube Copyright <br />
          <span className="text-[var(--color-youtube-red)]">Risk Prediction</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl">
          AI-powered tool to detect copyright risk and analyze audio/video signatures before uploading to YouTube.
        </p>
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onStart}
          className="bg-[var(--color-youtube-red)] hover:bg-red-700 text-white font-semibold py-4 px-10 rounded-full shadow-[0_0_20px_rgba(255,0,0,0.5)] transition-all flex items-center gap-3 text-lg"
        >
          <Activity className="w-6 h-6" />
          Analyze Video
        </motion.button>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full z-10"
      >
        {[
          { icon: <ShieldCheck className="w-8 h-8 text-green-400" />, title: "Pre-empt Strikes", desc: "Detect background music and clip reuse before YouTube's Content ID flags it." },
          { icon: <Zap className="w-8 h-8 text-yellow-400" />, title: "Fast AI Analysis", desc: "Powered by a robust Random Forest model checking multi-factor risk profiles." },
          { icon: <Activity className="w-8 h-8 text-blue-400" />, title: "Actionable Insights", desc: "Get real-time suggestions like shortening clips or replacing audio tracks." }
        ].map((feature, i) => (
          <div key={i} className="glass-card p-6 flex flex-col items-center text-center hover:bg-white/5 transition-colors">
            <div className="mb-4 p-3 bg-white/5 rounded-full">{feature.icon}</div>
            <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.desc}</p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
