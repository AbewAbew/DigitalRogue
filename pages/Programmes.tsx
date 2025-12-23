
import React from 'react';
import { motion } from 'framer-motion';
import { ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, Cell } from 'recharts';
import { Instagram, Twitter, Facebook, Linkedin, Video } from 'lucide-react';

const impactData = [
  { name: 'Empowerment', value: 85 },
  { name: 'Accountability', value: 65 },
  { name: 'Advocacy', value: 90 },
  { name: 'Inclusion', value: 75 },
];

const projects = [
    {
        title: "Digital Rights Advocacy",
        desc: "A nationwide campaign raising awareness about digital rights, privacy, and data protection among the youth.",
        tags: ["Advocacy", "Human Rights"]
    },
    {
        title: "Election Monitoring Suite",
        desc: "Deploying digital tools to monitor social media for hate speech and misinformation during election periods.",
        tags: ["Elections", "Tech"]
    },
    {
        title: "Civic Tech Hackathon",
        desc: "Annual event bringing together developers and activists to solve pressing civic challenges through code.",
        tags: ["Innovation", "Community"]
    }
];

const Programmes: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-32 pb-20 px-6"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
             <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">Our Programmes</h1>
             <p className="text-slate-400 max-w-2xl mx-auto">
                Executing impactful initiatives that bridge the gap between technology and civic responsibility.
             </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
            {projects.map((proj, i) => (
                <div key={i} className="glass-panel p-8 rounded-2xl border border-white/10 hover:border-blue-500/50 transition-colors group">
                    <div className="h-40 bg-white/5 rounded-xl mb-6 flex items-center justify-center overflow-hidden">
                        {/* Placeholder for project image */}
                        <div className="text-slate-600 font-display font-bold text-2xl group-hover:scale-110 transition-transform duration-500">PROJECT IMG</div>
                    </div>
                    <div className="flex gap-2 mb-4">
                        {proj.tags.map((tag, t) => (
                            <span key={t} className="text-[10px] uppercase font-bold tracking-widest bg-blue-600/20 text-blue-400 px-2 py-1 rounded">{tag}</span>
                        ))}
                    </div>
                    <h3 className="font-display text-xl font-bold text-white mb-2">{proj.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{proj.desc}</p>
                </div>
            ))}
        </div>

        {/* Impact Stats (Moved from About) */}
        <div className="glass-panel p-8 md:p-12 rounded-3xl mb-32 border border-white/10">
            <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="w-full md:w-1/3">
                    <h3 className="font-display text-3xl font-bold mb-4 text-white">Impact Data</h3>
                    <p className="text-slate-300 mb-8">Measuring our reach across digital literacy, advocacy, and inclusion.</p>
                </div>
                <div className="w-full md:w-2/3 h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={impactData}>
                            <XAxis dataKey="name" stroke="#94a3b8" tick={{fill: '#94a3b8', fontSize: 12}} axisLine={false} tickLine={false} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '8px', color: '#fff' }}
                                cursor={{fill: 'rgba(255,255,255,0.05)'}}
                            />
                            <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                                {impactData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#3b82f6' : '#6366f1'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>

        {/* Connect Section */}
        <div className="text-center">
            <h2 className="font-display text-2xl font-bold mb-8 text-white">Follow Our Journey</h2>
            <div className="flex justify-center gap-6">
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[#E1306C] transition-colors"><Instagram size={20} /></a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[#1DA1F2] transition-colors"><Twitter size={20} /></a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[#4267B2] transition-colors"><Facebook size={20} /></a>
                <a href="#" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-[#0077b5] transition-colors"><Linkedin size={20} /></a>
            </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Programmes;
