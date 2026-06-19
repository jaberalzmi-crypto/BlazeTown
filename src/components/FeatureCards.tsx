import { Cpu, Coins, ShieldAlert, Users, ShieldCheck, Car } from 'lucide-react';
import { serverFeatures } from '../data';

const iconMap: Record<string, any> = {
  Cpu: Cpu,
  Coins: Coins,
  ShieldAlert: ShieldAlert,
  Users: Users,
  ShieldCheck: ShieldCheck,
  Car: Car
};

export default function FeatureCards() {
  return (
    <div className="w-full">
      {/* Feature Header */}
      <div className="text-center mb-10">
        <h2 className="font-display text-3xl md:text-4xl font-black bg-gradient-to-r from-red-500 through-orange-500 to-amber-500 bg-clip-text text-transparent">
          ميزات ومقومات Blaze Town الحصرية
        </h2>
        <p className="mt-2 text-zinc-400 text-sm md:text-base max-w-2xl mx-auto">
          لماذا تختار سيرفر بليز تاون؟ إليك باقة من أقوى الأنظمة البرمجية والمقومات الفنية التي تم إعدادها بكفاءة عالية.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {serverFeatures.map((feature, idx) => {
          const IconComponent = iconMap[feature.icon] || Cpu;
          return (
            <div
              key={idx}
              className="p-6 bg-zinc-950/80 rounded-2xl border border-zinc-900 hover:border-red-950/80 transition-all duration-300 relative group overflow-hidden flex gap-4"
            >
              {/* Corner Ambient Glow */}
              <div className="absolute right-0 bottom-0 w-24 h-24 bg-red-600/5 rounded-full blur-2xl group-hover:bg-red-600/10 transition-colors" />

              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center shrink-0 text-red-500 group-hover:text-amber-400 group-hover:scale-105 transition-all">
                <IconComponent className="w-6 h-6" />
              </div>

              {/* Text */}
              <div>
                <h4 className="font-display font-extrabold text-base text-zinc-100 mb-1 group-hover:text-red-400 transition-colors">
                  {feature.title}
                </h4>
                <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-sans font-medium">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
