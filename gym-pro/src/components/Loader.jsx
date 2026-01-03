import { motion } from 'framer-motion';
import { Dumbbell } from 'lucide-react';

const Loader = () => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-zinc-950"
    >
      {/* Animated Logo */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0] 
        }}
        transition={{ 
          duration: 1.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="text-orange-500"
      >
        <Dumbbell size={80} strokeWidth={1.5} />
      </motion.div>

      {/* Text Branding */}
      <motion.h1 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-2xl font-black italic tracking-tighter text-white"
      >
        TITAN <span className="text-orange-500">GYM</span>
      </motion.h1>

      {/* Progress Bar */}
      <div className="mt-8 w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 2, ease: "easeInOut" }}
          className="h-full bg-orange-500"
        />
      </div>
    </motion.div>
  );
};

export default Loader;