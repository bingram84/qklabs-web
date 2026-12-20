import React from 'react';
import { 
  LayoutDashboard, 
  Beef, 
  Compass,
  Mic,
  Menu
} from 'lucide-react';
import { ActiveTab } from './Navigation';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenVoice: () => void;
  onOpenQuickMenu: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
  onOpenVoice,
  onOpenQuickMenu
}) => {
  return (
    <nav 
      aria-label="Mobile Navigation Dock"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#090b0e]/98 backdrop-blur-md border-t-2 border-stone-800 shadow-[0_-8px_25px_rgba(0,0,0,0.6)]"
    >
      <div className="flex items-center justify-around h-14 px-2">
        
        {/* Tab 1: Overview */}
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-colors min-h-[44px] ${
            activeTab === 'dashboard'
              ? 'text-emerald-400 font-bold'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <LayoutDashboard className={`w-5 h-5 ${activeTab === 'dashboard' ? 'stroke-[2.5] text-emerald-400' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 tracking-tight">Daily</span>
        </button>

        {/* Tab 2: Livestock */}
        <button
          onClick={() => setActiveTab('livestock')}
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-colors min-h-[44px] ${
            activeTab === 'livestock'
              ? 'text-emerald-400 font-bold'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Beef className={`w-5 h-5 ${activeTab === 'livestock' ? 'stroke-[2.5] text-emerald-400' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 tracking-tight">Livestock</span>
        </button>

        {/* Center: Quick Voice Mic Button */}
        <div className="relative -top-3 px-1">
          <button
            onClick={onOpenVoice}
            className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#0d1219] to-[#16202c] text-white shadow-xl flex items-center justify-center active:scale-95 transition-transform ring-2 ring-emerald-400 border border-emerald-500/50 relative group"
            title="Hey Google & Gemini Voice Entry"
          >
            <Mic className="w-5 h-5 text-emerald-300" />
            <div className="absolute -bottom-1 flex items-center gap-0.5 bg-[#090b0e] px-1 py-0.5 rounded-full shadow-2xs border border-emerald-500/40">
              <span className="w-1 h-1 rounded-full bg-[#4285F4]" />
              <span className="w-1 h-1 rounded-full bg-[#EA4335]" />
              <span className="w-1 h-1 rounded-full bg-[#FBBC05]" />
              <span className="w-1 h-1 rounded-full bg-[#34A853]" />
            </div>
          </button>
        </div>

        {/* Tab 3: Grazing Rotation */}
        <button
          onClick={() => setActiveTab('grazing')}
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-colors min-h-[44px] ${
            activeTab === 'grazing'
              ? 'text-emerald-400 font-bold'
              : 'text-stone-400 hover:text-stone-200'
          }`}
        >
          <Compass className={`w-5 h-5 ${activeTab === 'grazing' ? 'stroke-[2.5] text-emerald-400' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 tracking-tight">Grazing</span>
        </button>

        {/* Tab 4: Quick Action Sheet / More */}
        <button
          onClick={onOpenQuickMenu}
          className="flex-1 flex flex-col items-center justify-center py-1 transition-colors min-h-[44px] text-stone-400 hover:text-stone-200"
          title="Field Actions & Other Tabs"
        >
          <Menu className="w-5 h-5 stroke-[1.8]" />
          <span className="text-[10px] mt-0.5 tracking-tight">Actions</span>
        </button>

      </div>

      {/* Mobile Bottom Safe-Area Border (Buffers phone system buttons & gesture pill) */}
      <div className="w-full bg-[#050608] border-t border-stone-800/90 pt-1.5 pb-[max(env(safe-area-inset-bottom,0px),14px)] px-4 flex items-center justify-center">
        {/* Physical visual home indicator / safety buffer bar */}
        <div className="w-28 h-1 bg-stone-700/70 rounded-full" title="Phone navigation buttons buffer"></div>
      </div>
    </nav>
  );
};
