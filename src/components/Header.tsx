import { motion } from 'motion/react';
import { Flame, Gamepad2, ExternalLink, Eye } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onlinePlayers: number;
}

export default function Header({ activeTab, setActiveTab, onlinePlayers }: HeaderProps) {
  return (
    <header className="relative overflow-hidden border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-md sticky top-0 z-50">
      {/* Decorative fire glow background line */}
      <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-red-600 to-amber-500 opacity-90" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Right section: Logo & Server Name */}
          <div className="flex items-center gap-3">
            <motion.div 
              initial={{ rotate: -15, scale: 0.8 }}
              animate={{ rotate: [0, 10, -10, 0], scale: 1 }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-amber-500 shadow-lg glow-fire"
            >
              <Flame className="w-7 h-7 text-white fill-amber-300" />
            </motion.div>
            
            <div className="flex flex-col">
              <span className="font-display text-2xl font-black bg-gradient-to-r from-red-500 via-orange-400 to-amber-300 bg-clip-text text-transparent tracking-wider">
                BLAZE TOWN
              </span>
              <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-widest leading-none">
                Roleplay Server • BTRP
              </span>
            </div>
          </div>

          {/* Middle section: Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {[
              { id: 'home', label: 'الرئيسية' },
              { id: 'rules', label: 'القوانين والضوابط' },
              { id: 'staff', label: 'طاقم الإدارة' },
              { id: 'quiz', label: 'اختبار القوانين' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                  activeTab === tab.id 
                    ? 'text-white' 
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/40'
                }`}
              >
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="active-tab-indicator"
                    className="absolute inset-0 rounded-lg bg-zinc-900 border border-red-900/30 -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  >
                    <div className="absolute bottom-0 left-1/4 right-1/4 h-[2px] bg-red-500" />
                  </motion.div>
                )}
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Left section: Connect Button */}
          <div className="flex items-center gap-4">
            {/* CTA Join Discord */}
            <a 
              href="https://discord.gg/2bt" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-medium text-sm px-4 py-2 rounded-xl transition-all duration-300 shadow-md hover:scale-105 active:scale-95"
            >
              <span>ديسكورد المدينة (2bt)</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

        </div>
      </div>
    </header>
  );
}
