import { motion } from 'framer-motion';
import { Lightbulb, Info, AlertOctagon } from 'lucide-react';

export default function Suggestions({ list, riskLevel }) {
  
  const getIcon = () => {
    if (riskLevel === 'Low') return <Info className="w-5 h-5 text-green-400 mt-0.5" />;
    if (riskLevel === 'Medium') return <Lightbulb className="w-5 h-5 text-yellow-500 mt-0.5" />;
    return <AlertOctagon className="w-5 h-5 text-[var(--color-youtube-red)] mt-0.5" />;
  };

  return (
    <div className="glass-card p-6 flex flex-col h-full">
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">AI Suggestions</h3>
      
      <div className="flex flex-col gap-3 flex-1 overflow-y-auto">
        {list.map((suggestion, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.15 + 0.5 }}
            className={`flex items-start gap-3 p-3 rounded-lg border ${
              riskLevel === 'Low' ? 'bg-green-500/10 border-green-500/20' :
              riskLevel === 'High' ? 'bg-red-500/10 border-red-500/20' :
              'bg-yellow-500/10 border-yellow-500/20'
            }`}
          >
            {getIcon()}
            <p className="text-sm text-gray-200 leading-snug">{suggestion}</p>
          </motion.div>
        ))}
        
        {list.length === 0 && (
          <p className="text-sm text-gray-500 text-center mt-6">No specific suggestions available.</p>
        )}
      </div>
    </div>
  );
}
