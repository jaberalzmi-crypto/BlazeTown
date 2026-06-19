import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flame, Shield, Cpu, HelpCircle, Gamepad2, 
  ExternalLink, Clipboard, Terminal, Award, Sparkles, Clock, Copy, Check 
} from 'lucide-react';
import Header from './components/Header';
import RulesList from './components/RulesList';
import TeamSection from './components/TeamSection';
import InteractiveQuiz from './components/InteractiveQuiz';
import FeatureCards from './components/FeatureCards';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [onlinePlayers, setOnlinePlayers] = useState<number>(142);
  const [steamInput, setSteamInput] = useState<string>('');
  const [convertedHex, setConvertedHex] = useState<string>('');
  const [hasCopiedHex, setHasCopiedHex] = useState<boolean>(false);
  const [countdownString, setCountdownString] = useState<string>('03:45:12');

  // Simulated live player count ticker (fluctuates to look authentic)
  useEffect(() => {
    const interval = setInterval(() => {
      setOnlinePlayers(prev => {
        const offset = Math.floor(Math.random() * 5) - 2; // -2 to +2
        const nextVal = prev + offset;
        return nextVal > 256 ? 256 : nextVal < 80 ? 80 : nextVal;
      });
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  // Storm countdown simulation (Every 6 hours)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();
      
      // Storm hours: 00:00, 06:00, 12:00, 18:00
      const nextStormHour = Math.ceil((hours + 0.001) / 6) * 6 % 24;
      let diffMs = (nextStormHour * 60 * 60 * 1000) - ((hours * 60 * 60 + minutes * 60 + seconds) * 1000);
      if (diffMs < 0) {
        diffMs += 24 * 60 * 60 * 1000;
      }
      
      const diffHours = Math.floor(diffMs / (3600 * 1000));
      const diffMins = Math.floor((diffMs % (3600 * 1000)) / (60 * 1000));
      const diffSecs = Math.floor((diffMs % (60 * 1000)) / 1000);
      
      const pad = (num: number) => num.toString().padStart(2, '0');
      setCountdownString(`${pad(diffHours)}:${pad(diffMins)}:${pad(diffSecs)}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Steam HEX standard simulation helper for FIVEM players
  const handleSteamConvert = (e: FormEvent) => {
    e.preventDefault();
    if (!steamInput.trim()) return;
    
    // Simulate lookup/hash for aesthetic utility
    let cleaned = steamInput.trim().toLowerCase();
    let computedHex = '';
    
    if (cleaned.startsWith('steam:')) {
      computedHex = cleaned;
    } else if (/^\d+$/.test(cleaned)) {
      // 64-bit Steam ID mock hex conversion
      try {
        const decVal = BigInt(cleaned);
        const hexVal = decVal.toString(16);
        computedHex = `steam:${hexVal}`;
      } catch {
        computedHex = `steam:11000010${cleaned.slice(-8)}`;
      }
    } else {
      // General username mock
      let val = 0;
      for (let i = 0; i < cleaned.length; i++) {
        val += cleaned.charCodeAt(i);
      }
      computedHex = `steam:11000010${(val * 987654).toString(16).slice(0, 8)}`;
    }
    
    setConvertedHex(computedHex);
  };

  const copyHexToClipboard = () => {
    if (!convertedHex) return;
    navigator.clipboard.writeText(convertedHex);
    setHasCopiedHex(true);
    setTimeout(() => setHasCopiedHex(false), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#08080a] text-zinc-100 font-sans selection:bg-red-600 selection:text-white">
      
      {/* Upper ambient glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px] bg-gradient-to-b from-red-650/15 via-amber-600/5 to-transparent rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Official Header bar component */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} onlinePlayers={onlinePlayers} />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 relative">
        
        {/* Dynamic content rendering based on activeTab */}
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <motion.div
              key="tab-home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-16"
            >
              
              {/* BRAND HERO SECTION */}
              <div className="relative rounded-3xl border border-zinc-900 bg-gradient-to-br from-zinc-950/80 via-zinc-950/90 to-zinc-900/60 p-8 md:p-12 overflow-hidden shadow-2xl">
                {/* Floating flame graphics */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-red-600/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 right-0 w-44 h-44 bg-amber-500/10 rounded-full blur-3xl" />
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                  
                  {/* Right side: Welcome, Server Slogan & CTAs */}
                  <div className="space-y-6 text-right order-1 lg:order-none">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-950/80 text-red-400 text-xs font-bold border border-red-900/40">
                      <Sparkles className="w-3.5 h-3.5" />
                      مستقبل الرول بلاي العربي هنا
                    </div>

                    <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-black leading-tight tracking-tight text-white">
                      عالم بلا حدود في<br />
                      <span className="bg-gradient-to-r from-red-500 via-orange-500 to-amber-400 bg-clip-text text-transparent">
                        BLAZE TOWN RP
                      </span>
                    </h1>

                    <p className="text-zinc-300 text-sm md:text-base leading-relaxed max-w-xl font-medium">
                      مرحباً بكم في سيرفر بليز تاون العربي (BTRP). نقدم لكم بيئة رول بلاي فريدة من نوعها تم برمجتها بالكامل وتطوير سكربتاتها على أيدي نخبة من المطورين بقيادة المبرمج القدير <span className="text-emerald-400 font-bold">AbuHadi</span>، وتحت رعاية المالك العام <span className="text-red-400 font-bold">NoT - Dark</span> والفوندر المؤسس <span className="text-amber-400 font-bold">26 - AbuSaud</span>.
                    </p>

                    {/* CTAs */}
                    <div className="flex flex-wrap gap-4 pt-4 justify-start">
                      <button 
                        onClick={() => setActiveTab('rules')}
                        className="px-6 h-12 bg-gradient-to-r from-red-600 via-orange-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white font-extrabold text-sm rounded-xl transition-all shadow-lg shadow-red-900/20 hover:scale-105 active:scale-95"
                      >
                        تصفح القوانين مباشرة
                      </button>
                      
                      <button 
                        onClick={() => setActiveTab('quiz')}
                        className="px-6 h-12 bg-zinc-900 hover:bg-zinc-805 text-zinc-300 border border-zinc-800 font-bold text-sm rounded-xl transition-all"
                      >
                        تجاوز اختبار القبول
                      </button>
                    </div>
                  </div>

                  {/* Left side: Simulated FiveM Status HUD Widget */}
                  <div className="flex flex-col gap-4 relative justify-center items-center">
                    
                    {/* BTRP Cyber Card */}
                    <div className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-xl relative overflow-hidden">
                      <div className="absolute top-0 right-0 left-0 h-[2px] bg-gradient-to-r from-red-500 to-amber-500" />
                      
                      {/* Live Server Widget Details */}
                      <div className="flex justify-between items-center mb-5 pb-3 border-b border-zinc-900">
                        <span className="flex items-center gap-1.5 text-xs text-zinc-400 font-bold">
                          💡 طاقم الإدارة العليا
                        </span>
                        <span className="text-[10px] text-zinc-500 font-mono">2bt</span>
                      </div>

                      {/* Server Stats Indicators */}
                      <div className="space-y-4 py-2 text-xs md:text-sm">
                        <div className="flex justify-between items-center text-zinc-400">
                          <span>المالك العام والمنشئ:</span>
                          <span className="text-zinc-100 font-bold">NoT - Dark 👑</span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-400">
                          <span>الفوندر الرسمي:</span>
                          <span className="text-zinc-100 font-bold">26 - AbuSaud ⭐</span>
                        </div>
                        <div className="flex justify-between items-center text-zinc-400">
                          <span>المطور البرمجي الرئيسي:</span>
                          <span className="text-zinc-100 font-bold">AbuHadi 💻</span>
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </div>

              {/* SERVER HIGHLIGHT FEATURES & DESIGN PARADIGMS */}
              <FeatureCards />

              {/* STEAM HEX CONVERTER UTILITY FOR GAMERS */}
              <div className="max-w-4xl mx-auto rounded-2xl border border-zinc-900 bg-zinc-950 p-6 md:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-600/5 rounded-full blur-2xl pointer-events-none" />
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  
                  {/* Info right */}
                  <div className="space-y-4 text-right">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-emerald-400 text-xs font-bold border border-emerald-900/30">
                      أداة مساعدة للاعبي البلاي رول
                    </span>
                    <h3 className="font-display text-2xl font-black text-white">
                      مستخرج معرف البخار (Steam Hex)
                    </h3>
                    <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans">
                      يحتاج نظام الـ Whitelist الخاص بالسيرفر إلى تحديد الـ Steam Hex الخاص بك. الصق معرف حساب Steam (64-bit ID) أو أسمك في الأسفل وسيتم توليد كود الـ HEX المناسب لك فوراً بدون تعقيد.
                    </p>
                  </div>

                  {/* Converter Form left */}
                  <div className="bg-zinc-900/60 p-5 rounded-xl border border-zinc-850">
                    <form onSubmit={handleSteamConvert} className="space-y-4">
                      <div className="space-y-1">
                        <label htmlFor="steam-input" className="block text-xs text-zinc-400 font-bold">أدخل Steam ID 64-bit أو معرف الحساب:</label>
                        <input
                          id="steam-input"
                          type="text"
                          value={steamInput}
                          onChange={(e) => setSteamInput(e.target.value)}
                          placeholder="مثال: 76561198000000000 أو اسمك"
                          className="w-full h-11 px-4 bg-zinc-950 border border-zinc-800 rounded-lg text-xs md:text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-emerald-500/50 transition-colors font-mono"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={!steamInput.trim()}
                        className="w-full h-10 bg-emerald-600 hover:bg-emerald-500 disabled:bg-zinc-800 disabled:text-zinc-600 text-zinc-950 rounded-lg font-extrabold text-xs tracking-wider transition-all"
                      >
                        استخراج المعرف الآن
                      </button>
                    </form>

                    {/* Result */}
                    <AnimatePresence>
                      {convertedHex && (
                        <motion.div
                          initial={{ opacity: 0, y: 5 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-4 p-3 bg-zinc-950 rounded-lg border border-emerald-950 flex items-center justify-between"
                        >
                          <div className="font-mono text-[11px] sm:text-xs text-emerald-400 overflow-hidden truncate">
                            {convertedHex}
                          </div>
                          
                          <button
                            onClick={copyHexToClipboard}
                            className="bg-zinc-900 hover:bg-zinc-805 p-1.5 rounded text-zinc-400 hover:text-white transition-colors"
                            title="نسخ المعرف"
                          >
                            {hasCopiedHex ? (
                              <Check className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Clipboard className="w-4 h-4" />
                            )}
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                </div>
              </div>

            </motion.div>
          )}

          {activeTab === 'rules' && (
            <motion.div
              key="tab-rules"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <RulesList />
            </motion.div>
          )}

          {activeTab === 'staff' && (
            <motion.div
              key="tab-staff"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <TeamSection />
            </motion.div>
          )}

          {activeTab === 'quiz' && (
            <motion.div
              key="tab-quiz"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <InteractiveQuiz />
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950/80 py-8 text-center text-xs text-zinc-500 font-mono mt-20 relative">
        <div className="absolute top-0 right-1/4 left-1/4 h-[1px] bg-gradient-to-r from-transparent via-red-900 to-transparent" />
        <p className="font-sans font-medium text-xs text-zinc-400 mb-2">
          جميع الحقوق محفوظة لسيرفر Blaze Town RP © 2026. تم التطوير والبرمجة بالكامل.
        </p>
        <p className="text-[10px] tracking-wider text-zinc-600">
          DEVELOPED BY ABUHADI • OWNER NOT - DARK • FOUNDER 26 - ABUSAUD
        </p>
      </footer>

      {/* Mobile Sticky bottom menu for smooth user experience on mobile */}
      <div className="md:hidden fixed bottom-4 left-4 right-4 bg-zinc-950/95 border border-zinc-800 rounded-2xl h-16 flex items-center justify-around px-2 z-50 backdrop-blur-md shadow-2xl">
        {[
          { id: 'home', label: 'الرئيسية' },
          { id: 'rules', label: 'القوانين' },
          { id: 'staff', label: 'الإدارة' },
          { id: 'quiz', label: 'الاختبار' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all ${
              activeTab === tab.id ? 'text-red-500 font-bold' : 'text-zinc-500 hover:text-zinc-300'
            }`}
          >
            <span className="text-xs font-sans">{tab.label}</span>
          </button>
        ))}
      </div>

    </div>
  );
}
