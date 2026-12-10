import { motion } from 'framer-motion';

export default function RiskMeter({ score, level }) {
  
  // Choose color based on level
  let ringColor = 'text-green-500';
  let shadowColor = 'shadow-[0_0_15px_rgba(34,197,94,0.3)]';
  let barColor = 'bg-green-500';
  
  if (level === 'Medium') {
    ringColor = 'text-yellow-400';
    shadowColor = 'shadow-[0_0_15px_rgba(250,204,21,0.3)]';
    barColor = 'bg-yellow-400';
  } else if (level === 'High') {
    ringColor = 'text-[var(--color-youtube-red)]';
    shadowColor = 'shadow-[0_0_15px_rgba(255,0,0,0.3)]';
    barColor = 'bg-[var(--color-youtube-red)]';
  }

  // Calculate SVG stroke dashes for the semi-circle
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  // It's a semi-circle, so we divide by 2, but we'll use a 3/4 circle for the gauge effect
  const gaugePercent = score / 100;
  // Total stroke length for 180 degrees is PI * r
  const arcLength = Math.PI * radius;
  const strokeDashoffset = arcLength - (gaugePercent * arcLength);

  return (
    <div className={`glass-card p-6 flex flex-col items-center justify-center ${shadowColor} transition-shadow duration-500`}>
      <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-2 self-start">Overall Risk Score</h3>
      
      <div className="relative w-40 h-32 flex items-end justify-center mt-2">
        {/* SVG Gauge Background */}
        <svg className="absolute top-0 w-full h-full pb-0" viewBox="0 0 160 100">
          <path 
            className="text-gray-700 stroke-current"
            strokeWidth="12"
            strokeLinecap="round"
            fill="transparent"
            d="M 20 80 A 60 60 0 0 1 140 80" 
          />
          {/* SVG Gauge Foreground (Animated) */}
          <motion.path 
            className={`${ringColor} stroke-current drop-shadow-lg`}
            strokeWidth="12"
            strokeLinecap="round"
            fill="transparent"
            strokeDasharray={arcLength}
            initial={{ strokeDashoffset: arcLength }}
            animate={{ strokeDashoffset: strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            d="M 20 80 A 60 60 0 0 1 140 80" 
          />
        </svg>

        {/* Needle/Text Center */}
        <div className="absolute top-[45px] flex flex-col items-center z-10">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            className={`text-4xl font-bold ${ringColor.replace('text-', 'text-')}`}
          >
            {Math.round(score)}
          </motion.div>
          <span className="text-xs text-gray-400 mt-1 uppercase font-bold tracking-widest">{level} RISK</span>
        </div>
      </div>
      
      <div className="w-full flex justify-between px-6 text-xs text-gray-500 font-medium">
        <span>0</span>
        <span>50</span>
        <span>100</span>
      </div>
    </div>
  );
}
