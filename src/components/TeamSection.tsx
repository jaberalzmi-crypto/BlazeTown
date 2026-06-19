import { motion } from 'motion/react';
import { Shield, Sparkles, Code, Cpu, MessageSquare } from 'lucide-react';
import { StaffMember } from '../types';
import { staffMembers } from '../data';

export default function TeamSection() {
  const getRoleIcon = (role: 'owner' | 'founder' | 'developer') => {
    switch (role) {
      case 'owner':
        return <Shield className="w-5 h-5 text-red-500 fill-red-500/20" />;
      case 'founder':
        return <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500/20" />;
      case 'developer':
        return <Code className="w-5 h-5 text-emerald-500" />;
    }
  };

  const getRoleBorderGlow = (role: 'owner' | 'founder' | 'developer') => {
    switch (role) {
      case 'owner':
        return 'border-red-900/40 hover:border-red-500/60 shadow-[0_0_15px_rgba(239,68,68,0.05)]';
      case 'founder':
        return 'border-amber-900/40 hover:border-amber-500/60 shadow-[0_0_15px_rgba(245,158,11,0.05)]';
      case 'developer':
        return 'border-emerald-900/40 hover:border-emerald-500/60 shadow-[0_0_15px_rgba(16,185,129,0.05)]';
    }
  };

  return (
    <div className="w-full">
      {/* Intro */}
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl md:text-4xl font-black bg-gradient-to-r from-red-500 via-orange-400 to-amber-500 bg-clip-text text-transparent">
          قادة ومطوري Blaze Town
        </h2>
        <p className="mt-2 text-zinc-400 text-sm md:text-base max-w-2xl mx-auto font-sans">
          تعرف على الطاقم الإداري والتقني الواقف خلف قصة نجاح واستقرار سيرفر Blaze Town Roleplay. نسهر لتوفير أفضل تجربة لعب خالية من الأخطاء.
        </p>
      </div>

      {/* Team Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {staffMembers.map((member, idx) => (
          <motion.div
            key={member.name}
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.15 }}
            className={`bg-zinc-950 p-6 rounded-2xl border ${getRoleBorderGlow(member.role)} flex flex-col justify-between transition-all duration-300 relative overflow-hidden group`}
          >
            {/* Background Accent Gradients */}
            <div className={`absolute -right-20 -top-20 w-40 h-40 rounded-full blur-3xl opacity-10 transition-opacity duration-300 group-hover:opacity-20 ${
              member.role === 'owner' ? 'bg-red-500' : member.role === 'founder' ? 'bg-amber-500' : 'bg-emerald-500'
            }`} />

            <div>
              {/* Badge & Avatar section */}
              <div className="flex items-center justify-between mb-5">
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold leading-none ${
                  member.role === 'owner' 
                    ? 'bg-red-950/80 text-red-400 border border-red-900/30' 
                    : member.role === 'founder'
                    ? 'bg-amber-950/80 text-amber-400 border border-amber-900/30'
                    : 'bg-emerald-950/80 text-emerald-400 border border-emerald-950'
                }`}>
                  {getRoleIcon(member.role)}
                  {member.roleArabic}
                </span>

                <span className="text-[10px] text-zinc-500 font-mono tracking-widest uppercase">ID: 0{idx+1}</span>
              </div>

              {/* Profile Avatar Header */}
              <div className="flex items-center gap-4 mb-5">
                <div className={`relative flex items-center justify-center w-14 h-14 rounded-xl font-bold text-xl text-white bg-zinc-900 border ${
                  member.role === 'owner' ? 'border-red-500/20' : member.role === 'founder' ? 'border-amber-500/20' : 'border-emerald-500/20'
                }`}>
                  {member.avatarPlaceholder}
                  
                  {/* Small Live indicator */}
                  <div className="absolute -bottom-1 -left-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 border-2 border-zinc-950"></span>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-display font-extrabold text-white tracking-wide group-hover:text-red-400 transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-zinc-500 text-xs">
                    مستشار • {member.specialty}
                  </p>
                </div>
              </div>

              {/* Bio and tasks */}
              <p className="text-zinc-300 text-sm leading-relaxed mb-6 font-medium">
                {member.description}
              </p>
            </div>

            {/* Bottom Actions card */}
            <div className="pt-4 border-t border-zinc-900/80 flex items-center justify-between text-xs font-mono text-zinc-500">
              <span className="flex items-center gap-1">
                <Cpu className="w-3.5 h-3.5 text-zinc-500" />
                <span>حالة العمل: متصل</span>
              </span>
              <span className="text-zinc-400 font-semibold text-xs px-2.5 py-1 bg-zinc-900/80 rounded-lg">
                بليز تاون
              </span>
            </div>

          </motion.div>
        ))}
      </div>
    </div>
  );
}
