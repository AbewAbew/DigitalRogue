
import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Hand, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Contribute: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center"
    >
      <div className="max-w-4xl mx-auto text-center">
         <div className="mb-12">
            <div className="inline-block p-4 rounded-full bg-blue-600/20 mb-6">
                <Zap className="w-12 h-12 text-blue-400" />
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold mb-6 text-white">Contribute to the <br/><span className="text-blue-500">Experiment</span></h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                Join us in shaping the future of civic technology in Ethiopia. Your support fuels our research, development, and advocacy efforts.
            </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-colors text-left">
                <Heart className="w-10 h-10 text-red-500 mb-6" />
                <h3 className="font-display text-2xl font-bold text-white mb-2">Donate</h3>
                <p className="text-slate-400 mb-6">Support our open-source tools and educational programs financially.</p>
                <button className="px-6 py-3 bg-white text-black font-bold rounded-lg hover:bg-slate-200 transition-colors w-full">
                    Make a Donation
                </button>
            </div>

            <div className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-colors text-left">
                <Hand className="w-10 h-10 text-emerald-500 mb-6" />
                <h3 className="font-display text-2xl font-bold text-white mb-2">Volunteer</h3>
                <p className="text-slate-400 mb-6">Lend your skills in coding, design, or advocacy to our projects.</p>
                <Link to="/contact" className="block text-center px-6 py-3 bg-white/10 text-white font-bold rounded-lg hover:bg-white/20 transition-colors w-full">
                    Join the Team
                </Link>
            </div>
         </div>
      </div>
    </motion.div>
  );
};

export default Contribute;
