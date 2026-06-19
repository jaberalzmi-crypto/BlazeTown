import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, AlertTriangle, ShieldCheck, HelpCircle, Copy, Check } from 'lucide-react';
import { Rule } from '../types';
import { serverRules } from '../data';

export default function RulesList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Search and filter logic
  const filteredRules = serverRules.filter((rule) => {
    const matchesSearch = rule.text.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          rule.id.toString().includes(searchTerm);
    if (activeCategory === 'all') return matchesSearch;
    return rule.category === activeCategory && matchesSearch;
  });

  const categoryLabels = [
    { id: 'all', label: 'كافة القوانين (29)' },
    { id: 'general', label: 'قوانين عامة' },
    { id: 'rp-basics', label: 'أساسيات الرول بلاي' },
    { id: 'combat', label: 'القتال والاشتباك' },
    { id: 'forbidden', label: 'المحظورات والنظام' }
  ];

  const handleCopy = (id: number, text: string) => {
    navigator.clipboard.writeText(`قانون رقم ${id}: ${text}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const getSeverityBadge = (severity: 'critical' | 'high' | 'medium') => {
    switch (severity) {
      case 'critical':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-950/80 border border-red-500/30 px-2.5 py-0.5 text-xs font-semibold text-red-400">
            <AlertTriangle className="w-3 h-3 text-red-500 animate-pulse" />
            قانون أساسي ركيز
          </span>
        );
      case 'high':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-950/80 border border-orange-500/30 px-2.5 py-0.5 text-xs font-semibold text-orange-400">
            <AlertTriangle className="w-3 h-3 text-orange-500" />
            هام جداً
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-zinc-900 border border-zinc-700 px-2.5 py-0.5 text-xs font-semibold text-zinc-400">
            <ShieldCheck className="w-3 h-3 text-zinc-400" />
            توجيه تنظيمي عام
          </span>
        );
    }
  };

  return (
    <div className="w-full">
      {/* Intro section */}
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl md:text-4xl font-black bg-gradient-to-r from-red-500 to-amber-500 bg-clip-text text-transparent">
          قوانين سيرفر Blaze Town
        </h2>
        <p className="mt-2 text-zinc-400 text-sm md:text-base max-w-2xl mx-auto">
          المرفق الرسمي لجميع مواطني مدينة بليز تاون (BTRP). يرجى قراءة القوانين والالتزام التام بآليات تقمص الأدوار لضمان بيئة لعب محاكية واحترافية للجميع.
        </p>
      </div>

      {/* Control Panel: Search & Filter Tabs */}
      <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-4 bg-zinc-950 p-4 rounded-2xl border border-zinc-800/80">
        
        {/* Search Input */}
        <div className="lg:col-span-1 relative">
          <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-zinc-500">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            id="rule-search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="البحث عن قانون معين..."
            className="w-full h-11 pr-10 pl-4 bg-zinc-900 border border-zinc-800 focus:border-red-500/50 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-red-500/50 transition-all font-sans text-white placeholder:text-zinc-500"
          />
        </div>

        {/* Filter Tabs */}
        <div className="lg:col-span-3 flex overflow-x-auto gap-2 scrollbar-none pb-1 lg:pb-0">
          {categoryLabels.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`whitespace-nowrap px-4 h-11 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-red-600 text-white shadow-lg glow-fire'
                  : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800/80 hover:text-white border border-zinc-800/40'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Rules Result Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredRules.length > 0 ? (
            filteredRules.map((rule, idx) => (
              <motion.div
                key={rule.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={`flex flex-col justify-between p-5 bg-gradient-to-b from-zinc-900 to-zinc-950 border rounded-2xl transition-all duration-300 relative group overflow-hidden ${
                  rule.severity === 'critical'
                    ? 'border-red-900/30 hover:border-red-500/50'
                    : rule.severity === 'high'
                    ? 'border-orange-950/40 hover:border-orange-500/50'
                    : 'border-zinc-800/60 hover:border-zinc-700'
                }`}
              >
                {/* Visual Glow Header for Prohibited Rules */}
                {rule.severity === 'critical' && (
                  <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-40 group-hover:opacity-100 transition-opacity" />
                )}

                {/* Card Top */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    {/* Rule Number */}
                    <div className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-zinc-800/80 text-zinc-300 font-mono text-xs font-bold border border-zinc-700/40 group-hover:border-red-500/30 transition-colors">
                        {rule.id}
                      </span>
                      <span className="text-[10px] text-zinc-500 font-medium tracking-wide">BTRP-RULE</span>
                    </div>

                    {/* Copy Button */}
                    <button
                      onClick={() => handleCopy(rule.id, rule.text)}
                      className="p-1.5 rounded-lg bg-zinc-950/60 hover:bg-zinc-800 border border-zinc-800/50 text-zinc-500 hover:text-zinc-300 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                      title="نسخ القانون"
                    >
                      {copiedId === rule.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  {/* Rule Text */}
                  <p className="text-zinc-300 text-sm leading-relaxed antialiased font-medium mb-4 min-h-[50px]">
                    {rule.text}
                  </p>
                </div>

                {/* Card Footer: Metadata */}
                <div className="mt-auto pt-3 border-t border-zinc-900 flex justify-between items-center text-xs">
                  {getSeverityBadge(rule.severity)}
                  
                  <span className="text-zinc-600 font-mono text-[10px]">
                    {rule.category === 'rp-basics' && 'أساسيات'}
                    {rule.category === 'general' && 'قوانين عامة'}
                    {rule.category === 'combat' && 'فايت وقفش'}
                    {rule.category === 'forbidden' && 'ممنوعات'}
                  </span>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center bg-zinc-950/40 border border-zinc-900 rounded-2xl">
              <HelpCircle className="w-12 h-12 text-zinc-600 mx-auto mb-3" />
              <h3 className="text-zinc-300 font-semibold mb-1">لم يتم العثور على أي قانون متطابق</h3>
              <p className="text-zinc-500 text-sm">جرب البحث بكلمات أبسط أو استخدام تصنيف آخر.</p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
