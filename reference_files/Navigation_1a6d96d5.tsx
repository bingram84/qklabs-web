import React, { useState } from 'react';
import { GoogleAccountButton } from './GoogleAccountButton';
import { OfflineIndicator } from './OfflineIndicator';
import { useFarm } from '../context/FarmContext';
import { 
  Tractor, 
  LayoutDashboard, 
  Beef, 
  Wheat, 
  HeartPulse, 
  CalendarClock, 
  Download, 
  Plus, 
  RotateCcw,
  Scissors,
  Mic,
  Compass,
  Store,
  FileText,
  HardDrive,
  Calendar,
  ChevronDown,
  Smartphone,
  Edit2,
  X,
  Check,
  Crown,
  Menu,
  Trash2,
  Sparkles
} from 'lucide-react';
import { useSubscription } from '../context/SubscriptionContext';

import { ActiveTab } from '../types/farm';
import { FarmBadgeIcon } from './FarmBadgeIcon';
import { FarmIconData } from '../context/FarmContext';
export type { ActiveTab };

interface NavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenNewAnimal: () => void;
  onOpenNewHarvest: () => void;
  onOpenNewAnimalHarvest?: () => void;
  onOpenNewMedical: () => void;
  onOpenNewGrazing?: () => void;
  onOpenBackup: () => void;
  onResetDemo: () => void;
  onOpenClearData?: () => void;
  onOpenVoice?: () => void;
  onOpenAppStore?: () => void;
  onOpenGoogleDocsReport?: () => void;
  onOpenGoogleDrive?: () => void;
  onOpenGoogleCalendar?: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  onOpenNewAnimal,
  onOpenNewHarvest,
  onOpenNewAnimalHarvest,
  onOpenNewMedical,
  onOpenNewGrazing,
  onOpenBackup,
  onResetDemo,
  onOpenClearData,
  onOpenVoice,
  onOpenAppStore,
  onOpenGoogleDocsReport,
  onOpenGoogleDrive,
  onOpenGoogleCalendar
}) => {
  const { farmName, setFarmName, farmIcon, setFarmIcon } = useFarm();
  const { openSubscriptionModal, subscription, trialDaysLeft } = useSubscription();
  const [actionMenuOpen, setActionMenuOpen] = React.useState(false);
  const [navDropdownOpen, setNavDropdownOpen] = React.useState(false);
  const [isRenameModalOpen, setIsRenameModalOpen] = useState(false);
  const [tempFarmName, setTempFarmName] = useState(farmName);
  const [tempFarmIcon, setTempFarmIcon] = useState<FarmIconData>(farmIcon);

  const menuRef = React.useRef<HTMLDivElement>(null);
  const navDropdownRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setActionMenuOpen(false);
      }
      if (navDropdownRef.current && !navDropdownRef.current.contains(e.target as Node)) {
        setNavDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSaveFarmName = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempFarmName.trim()) {
      setFarmName(tempFarmName.trim());
      setFarmIcon(tempFarmIcon);
      setIsRenameModalOpen(false);
    }
  };

  const navItems = [
    { 
      id: 'dashboard' as ActiveTab, 
      label: 'Daily Overview', 
      icon: LayoutDashboard, 
      tag: 'Briefing',
      description: 'Sick animals, birthing watch, pasture days & calendar schedule' 
    },
    { 
      id: 'calendar' as ActiveTab, 
      label: 'Calendar & Schedule', 
      icon: Calendar, 
      tag: 'Schedule',
      description: 'Week & month view of rotations, birthing watch, vaccinations & harvests' 
    },
    { 
      id: 'livestock' as ActiveTab, 
      label: 'Livestock & Lineage', 
      icon: Beef, 
      tag: 'Registry',
      description: 'Animal registry, registration numbers, horn status & pedigrees' 
    },
    { 
      id: 'grazing' as ActiveTab, 
      label: 'Grazing & Pastures', 
      icon: Compass, 
      tag: 'Rotations',
      description: 'Paddocks, rotational grazing calendar & days in pasture' 
    },
    { 
      id: 'harvest' as ActiveTab, 
      label: 'Harvest Yields', 
      icon: Wheat, 
      tag: 'Yields & Wool',
      description: 'Field crops, tonnage, round bales & wool shearing harvests' 
    },
    { 
      id: 'medical' as ActiveTab, 
      label: 'Veterinary & Medical', 
      icon: HeartPulse, 
      tag: 'Health',
      description: 'Treatments, vaccinations, dosages & withdrawal hold periods' 
    },
    { 
      id: 'breeding' as ActiveTab, 
      label: 'Breeding & Gestation', 
      icon: CalendarClock, 
      tag: 'Gestation',
      description: 'Breeding pairings, confirmed pregnancies & due date countdowns' 
    },
    { 
      id: 'field-notes' as ActiveTab, 
      label: 'Field Notes', 
      icon: FileText, 
      tag: 'Intake',
      description: 'Voice transcript intake notes & quick offline field observations' 
    },
  ];

  const currentNavItem = navItems.find(item => item.id === activeTab) || navItems[0];
  const CurrentNavIcon = currentNavItem.icon;

  return (
    <header className="sticky top-0 z-40 bg-[#090b0e]/95 backdrop-blur-md border-b border-stone-800 w-full overflow-visible shadow-md">
      
      {/* Mobile Top Safe-Area Border (Buffers against mobile notification pull-down & status bar) */}
      <div className="w-full bg-[#060709] border-b border-stone-800/90 pt-[max(env(safe-area-inset-top,0px),10px)] pb-1 px-3 sm:px-6 flex items-center justify-between text-[10px] text-stone-500 select-none">
        <div className="flex items-center gap-1.5 font-mono text-[10px] text-stone-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="tracking-wider uppercase font-semibold text-emerald-400/90">QK Farm Management</span>
        </div>

        {/* Visual Pull-Down Gesture Clearance Indicator */}
        <div className="flex items-center gap-2">
          <div className="w-12 h-1 bg-stone-700/60 rounded-full" title="Pull-down shade clearance zone"></div>
        </div>

        <div className="text-[10px] font-mono text-stone-500 flex items-center gap-2">
          <span className="hidden sm:inline text-stone-500">Field Console</span>
          <span className="text-emerald-500/80 font-bold">ONLINE</span>
        </div>
      </div>

      {/* Row 1: Brand Header Bar (Farm Name + Action Tools) */}
      <div className="w-full max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-1.5 sm:gap-4 h-14 sm:h-16 w-full">
          
          {/* Left: Brand Logo & Customizable Farm Name (Priority position - never hidden or squished) */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-1 min-w-0">
            <button 
              onClick={() => {
                setTempFarmName(farmName);
                setIsRenameModalOpen(true);
              }}
              className="flex items-center gap-2 max-w-full group focus:outline-none p-1 rounded-xl hover:bg-stone-850 transition-colors text-left"
              title="Click to edit farm name"
            >
              <FarmBadgeIcon size="md" />
              <div className="text-left leading-none min-w-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-base sm:text-xl font-extrabold tracking-tight text-white group-hover:text-emerald-300 transition-colors truncate">
                    {farmName}
                  </span>
                  <span className="px-1.5 py-0.5 text-[10px] font-bold bg-stone-900 text-emerald-400 rounded-md border border-emerald-500/30 group-hover:bg-emerald-500 group-hover:text-stone-950 transition-colors flex items-center gap-0.5 shadow-2xs shrink-0">
                    <Edit2 className="w-2.5 h-2.5" />
                    <span className="hidden sm:inline">Edit Name</span>
                  </span>
                </div>
                <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider hidden sm:block mt-0.5 truncate font-mono">
                  QK Farm Management Platform
                </span>
              </div>
            </button>
          </div>

          {/* Right: Actions & Tools */}
          <div className="flex items-center gap-1 sm:gap-2.5 shrink-0" ref={menuRef}>
            {/* Pro Subscription Button */}
            <button
              onClick={openSubscriptionModal}
              title="Manage Pro Farm Subscription ($10/month)"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-black text-stone-950 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 border border-emerald-400 rounded-lg transition-all shadow-sm active:scale-95 shrink-0"
            >
              <Crown className="w-3.5 h-3.5 text-stone-950 fill-stone-950 shrink-0" />
              <span className="hidden sm:inline">
                {subscription.status === 'active' ? 'Pro Plan ($10/mo)' : `Pro ($10/mo)`}
              </span>
              <span className="sm:hidden">$10/mo</span>
            </button>

            {onOpenVoice && (
              <button
                onClick={onOpenVoice}
                title="Hey Google & Gemini Voice Command (Hands-free field operations)"
                className="hidden lg:inline-flex items-center gap-2 px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-stone-200 bg-[#12161f] hover:bg-[#1a202c] border border-stone-800 hover:border-emerald-500/30 rounded-lg transition-colors shadow-2xs group"
              >
                <div className="flex items-center gap-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#4285F4]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA4335]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FBBC05]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
                </div>
                <span className="hidden xl:inline font-medium">Hey Google</span>
                <Mic className="w-3.5 h-3.5 text-stone-400 group-hover:text-emerald-400" />
              </button>
            )}

            {onOpenGoogleCalendar && (
              <button
                onClick={onOpenGoogleCalendar}
                title="Sync Farm Schedule to Google Calendar"
                className="hidden lg:inline-flex p-2 text-stone-400 hover:text-emerald-400 hover:bg-stone-800/60 rounded-lg transition-colors"
              >
                <Calendar className="w-4 h-4" />
              </button>
            )}

            {onOpenGoogleDrive && (
              <button
                onClick={onOpenGoogleDrive}
                title="Google Drive Storage & Backups"
                className="hidden xl:inline-flex p-2 text-stone-400 hover:text-emerald-400 hover:bg-stone-800/60 rounded-lg transition-colors"
              >
                <HardDrive className="w-4 h-4" />
              </button>
            )}

            {onOpenGoogleDocsReport && (
              <button
                onClick={onOpenGoogleDocsReport}
                title="Create & Print Reports with Google Docs"
                className="hidden xl:inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs font-bold text-emerald-300 bg-[#12161f] hover:bg-stone-800 border border-emerald-500/30 rounded-lg transition-colors shadow-2xs"
              >
                <FileText className="w-3.5 h-3.5 text-emerald-400" />
                <span className="hidden 2xl:inline">Google Docs Report</span>
              </button>
            )}

            {onOpenBackup && (
              <button
                onClick={onOpenBackup}
                title="Export Data & Backup CSV"
                className="hidden sm:inline-flex p-1.5 sm:p-2 text-stone-400 hover:text-white hover:bg-stone-800 rounded-lg transition-colors"
              >
                <Download className="w-4 h-4" />
              </button>
            )}
            
            {/* Primary Action Button */}
            <div className="relative">
              <button
                onClick={() => setActionMenuOpen(prev => !prev)}
                className="inline-flex items-center gap-1 px-2.5 sm:px-3.5 py-1.5 sm:py-2 text-xs font-black text-stone-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 border border-emerald-400 rounded-lg transition-colors shadow-sm whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5 text-stone-950 stroke-[3]" />
                <span className="hidden sm:inline">Record Entry</span>
                <span className="sm:hidden">Entry</span>
              </button>

              {actionMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-[#0d0f12] rounded-xl shadow-2xl border border-stone-800 py-1.5 z-50 text-left text-white animate-in fade-in zoom-in-95 duration-150">
                  <button
                    onClick={() => { setActionMenuOpen(false); onOpenNewAnimal(); }}
                    className="w-full text-left px-4 py-2 text-xs text-stone-200 hover:bg-stone-850 hover:text-emerald-300 flex items-center gap-2.5 transition-colors"
                  >
                    <Beef className="w-4 h-4 text-emerald-400" />
                    <span>Add Livestock Animal</span>
                  </button>
                  <button
                    onClick={() => { setActionMenuOpen(false); onOpenNewHarvest(); }}
                    className="w-full text-left px-4 py-2 text-xs text-stone-200 hover:bg-stone-850 hover:text-emerald-300 flex items-center gap-2.5 transition-colors"
                  >
                    <Wheat className="w-4 h-4 text-amber-400" />
                    <span>Log Field Crop Harvest</span>
                  </button>
                  {onOpenNewAnimalHarvest && (
                    <button
                      onClick={() => { setActionMenuOpen(false); onOpenNewAnimalHarvest(); }}
                      className="w-full text-left px-4 py-2 text-xs text-stone-200 hover:bg-stone-850 hover:text-emerald-300 flex items-center gap-2.5 transition-colors"
                    >
                      <Scissors className="w-4 h-4 text-cyan-400" />
                      <span>Log Shearing (Wool / Fiber)</span>
                    </button>
                  )}
                  {onOpenNewGrazing && (
                    <button
                      onClick={() => { setActionMenuOpen(false); onOpenNewGrazing(); }}
                      className="w-full text-left px-4 py-2 text-xs text-stone-200 hover:bg-stone-850 hover:text-emerald-300 flex items-center gap-2.5 transition-colors"
                    >
                      <Compass className="w-4 h-4 text-emerald-400" />
                      <span>Schedule Pasture Move</span>
                    </button>
                  )}
                  <button
                    onClick={() => { setActionMenuOpen(false); onOpenNewMedical(); }}
                    className="w-full text-left px-4 py-2 text-xs text-stone-200 hover:bg-stone-850 hover:text-rose-300 flex items-center gap-2.5 transition-colors"
                  >
                    <HeartPulse className="w-4 h-4 text-rose-500" />
                    <span>Add Medical Record</span>
                  </button>
                  
                  <div className="border-t border-stone-800 my-1" />

                  {onOpenBackup && (
                    <button
                      onClick={() => { setActionMenuOpen(false); onOpenBackup(); }}
                      className="w-full text-left px-4 py-2 text-xs text-stone-300 hover:bg-stone-850 flex items-center gap-2.5 sm:hidden"
                    >
                      <Download className="w-4 h-4 text-stone-400" />
                      <span>Export Data (Backup CSV)</span>
                    </button>
                  )}

                  {onOpenClearData && (
                    <button
                      onClick={() => { setActionMenuOpen(false); onOpenClearData(); }}
                      className="w-full text-left px-4 py-2 text-xs text-rose-400 hover:bg-rose-950/40 hover:text-rose-300 flex items-center gap-2.5 transition-colors font-medium"
                    >
                      <Trash2 className="w-4 h-4 text-rose-500" />
                      <span>Clear Data (Start Fresh)</span>
                    </button>
                  )}

                  <button
                    onClick={() => { setActionMenuOpen(false); onResetDemo(); }}
                    className="w-full text-left px-4 py-2 text-xs text-stone-400 hover:bg-stone-850 hover:text-stone-200 flex items-center gap-2.5 transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Reset to Farm Demo Data</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Row 2: Section Navigation Menu Bar (Directly Below Farm Name Header) */}
      <div className="bg-[#0b0d10] border-t border-stone-800 py-2 px-2 sm:px-6 lg:px-8 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          
          {/* Desktop & Tablet Horizontal Section Navigation Tabs */}
          <nav className="hidden lg:flex items-center gap-1.5 overflow-x-auto no-scrollbar w-full">
            {navItems.map(item => {
              const ItemIcon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-stone-950 shadow-md ring-1 ring-emerald-400 font-extrabold'
                      : 'text-stone-300 hover:text-white hover:bg-stone-800/80'
                  }`}
                >
                  <ItemIcon className={`w-3.5 h-3.5 ${isActive ? 'text-stone-950 stroke-[2.5]' : 'text-stone-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mobile & Small Screen Section Hamburger Menu Button */}
          <div className="lg:hidden relative" ref={navDropdownRef}>
            <button
              onClick={() => setNavDropdownOpen(prev => !prev)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#13171e] hover:bg-[#1a202c] text-emerald-300 font-bold text-xs sm:text-sm border border-emerald-500/30 transition-all shadow-2xs group focus:outline-none shrink-0"
              aria-expanded={navDropdownOpen}
              title="Open Navigation Menu"
            >
              {navDropdownOpen ? <X className="w-4 h-4 text-emerald-400" /> : <Menu className="w-4 h-4 text-emerald-400" />}
              <span className="font-extrabold">{currentNavItem.label}</span>
              <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-200 ${navDropdownOpen ? 'rotate-180 text-emerald-400' : ''}`} />
            </button>

            {navDropdownOpen && (
              <div className="absolute left-0 mt-2 w-full max-w-sm max-h-[calc(100vh-6rem)] overflow-y-auto bg-[#0d0f12] rounded-xl shadow-2xl border border-stone-800 py-1.5 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <div className="px-3.5 py-2 text-[11px] font-bold text-stone-400 uppercase tracking-wider border-b border-stone-800 flex items-center justify-between">
                  <span>Farm Navigation Sections</span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded font-mono font-bold border border-emerald-500/30">
                    8 Sections
                  </span>
                </div>
                <div className="py-1 divide-y divide-stone-850">
                  {navItems.map(item => {
                    const ItemIcon = item.icon;
                    const isActive = activeTab === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setNavDropdownOpen(false);
                        }}
                        className={`w-full text-left px-3.5 py-2.5 flex items-start gap-3 transition-colors ${
                          isActive 
                            ? 'bg-emerald-950/40 text-emerald-300 font-bold border-l-2 border-emerald-400' 
                            : 'text-stone-300 hover:bg-stone-850 hover:text-white'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                          isActive 
                            ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-stone-950 shadow-2xs font-bold' 
                            : 'bg-stone-800 text-stone-400'
                        }`}>
                          <ItemIcon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-bold text-stone-100">{item.label}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                              isActive ? 'bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30' : 'bg-stone-800 text-stone-400'
                            }`}>
                              {item.tag}
                            </span>
                          </div>
                          <p className="text-[11px] text-stone-400 font-normal leading-snug line-clamp-1 mt-0.5">
                            {item.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Sync Indicator & Google Account / Sign-In (Safely in Row 2 so they NEVER hide Farm Name) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <OfflineIndicator />
            <GoogleAccountButton onOpenReportModal={onOpenGoogleDocsReport} />
          </div>

        </div>
      </div>

      {/* Farm Name Customization Floating Centered Modal */}
      {isRenameModalOpen && (
        <div className="fixed inset-0 z-[100] overflow-y-auto bg-stone-900/75 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="relative my-auto bg-white rounded-2xl shadow-2xl border border-stone-200 w-full max-w-lg max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150">
            
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-stone-200 bg-gradient-to-r from-purple-950 to-stone-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-yellow-400 text-purple-950 flex items-center justify-center font-bold shadow-xs">
                  <Edit2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">Edit Farm / Ranch Name</h3>
                  <p className="text-xs text-purple-200">Changes apply instantly across app, voice briefings & exports</p>
                </div>
              </div>
              <button
                onClick={() => setIsRenameModalOpen(false)}
                className="p-1.5 text-purple-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFarmName} className="p-5 sm:p-6 space-y-5 text-xs">
              <div>
                <label className="block font-extrabold text-stone-900 text-sm mb-1.5">
                  Farm Name
                </label>
                <input
                  type="text"
                  required
                  autoFocus
                  value={tempFarmName}
                  onChange={(e) => setTempFarmName(e.target.value)}
                  placeholder="e.g. S&S Farms, QK Farm, Heritage Valley Ranch"
                  className="w-full px-4 py-3 bg-stone-50 border-2 border-purple-900/30 rounded-xl text-stone-900 text-base font-bold focus:outline-none focus:ring-2 focus:ring-purple-900 focus:border-purple-900 focus:bg-white shadow-2xs"
                />
                <p className="text-[11px] text-stone-500 mt-1">
                  Official farm or ranch name displayed across headers, voice briefings, and exports.
                </p>
              </div>

              {/* Farm Logo / Icon Editor */}
              <div className="pt-2 border-t border-stone-100 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="block font-extrabold text-stone-900 text-sm">
                    Farm Logo & App Icon
                  </label>
                  <div className="flex items-center gap-1 bg-stone-100 p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setTempFarmIcon({ type: 'text', value: tempFarmName.substring(0, 3).toUpperCase() || 'QK' })}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors ${tempFarmIcon.type === 'text' ? 'bg-purple-950 text-yellow-300 shadow-2xs' : 'text-stone-600 hover:text-stone-900'}`}
                    >
                      Initials
                    </button>
                    <button
                      type="button"
                      onClick={() => setTempFarmIcon({ type: 'preset', value: 'Tractor' })}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors ${tempFarmIcon.type === 'preset' ? 'bg-purple-950 text-yellow-300 shadow-2xs' : 'text-stone-600 hover:text-stone-900'}`}
                    >
                      Presets
                    </button>
                    <button
                      type="button"
                      onClick={() => setTempFarmIcon({ type: 'image', value: '' })}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-md transition-colors ${tempFarmIcon.type === 'image' ? 'bg-purple-950 text-yellow-300 shadow-2xs' : 'text-stone-600 hover:text-stone-900'}`}
                    >
                      Custom Image
                    </button>
                  </div>
                </div>

                {/* Option 1: Text Initials */}
                {tempFarmIcon.type === 'text' && (
                  <div className="space-y-1.5">
                    <input
                      type="text"
                      maxLength={4}
                      value={tempFarmIcon.value}
                      onChange={(e) => setTempFarmIcon({ type: 'text', value: e.target.value.toUpperCase() })}
                      placeholder="e.g. QK, S&S, 77"
                      className="w-full px-3.5 py-2 bg-stone-50 border border-stone-300 rounded-xl font-mono text-sm font-bold text-stone-900 focus:outline-none focus:ring-2 focus:ring-purple-900"
                    />
                    <p className="text-[11px] text-stone-500">
                      Short 2-3 letter initials or brand symbol for badge and app icon.
                    </p>
                  </div>
                )}

                {/* Option 2: Preset Icon Grid */}
                {tempFarmIcon.type === 'preset' && (
                  <div className="space-y-1.5">
                    <div className="grid grid-cols-6 sm:grid-cols-7 gap-2 bg-stone-50 p-2.5 rounded-xl border border-stone-200">
                      {[
                        { name: 'Tractor', emoji: '🚜' },
                        { name: 'Bull', emoji: '🐂' },
                        { name: 'Cattle', emoji: '🐄' },
                        { name: 'Wheat', emoji: '🌾' },
                        { name: 'Scissors', emoji: '✂️' },
                        { name: 'Compass', emoji: '🧩' },
                        { name: 'HeartPulse', emoji: '🩺' },
                        { name: 'Barn', emoji: '🛖' },
                        { name: 'Shield', emoji: '🛡️' },
                        { name: 'Sun', emoji: '☀️' },
                        { name: 'Tree', emoji: '🌲' },
                        { name: 'Crown', emoji: '👑' },
                        { name: 'Mountain', emoji: '⛰️' },
                      ].map((item) => (
                        <button
                          key={item.name}
                          type="button"
                          onClick={() => setTempFarmIcon({ type: 'preset', value: item.name })}
                          className={`p-2 rounded-xl text-lg flex items-center justify-center transition-all ${tempFarmIcon.value === item.name ? 'bg-purple-950 text-yellow-300 ring-2 ring-yellow-400 scale-105 shadow-md' : 'bg-white border border-stone-200 hover:bg-purple-50 text-stone-800'}`}
                          title={item.name}
                        >
                          {item.emoji}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Option 3: Custom Image Upload / Link */}
                {tempFarmIcon.type === 'image' && (
                  <div className="space-y-2">
                    <input
                      type="url"
                      value={tempFarmIcon.value}
                      onChange={(e) => setTempFarmIcon({ type: 'image', value: e.target.value })}
                      placeholder="Paste image URL (https://example.com/logo.png)..."
                      className="w-full px-3.5 py-2 bg-stone-50 border border-stone-300 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-purple-900"
                    />
                    <div className="flex items-center gap-2">
                      <label className="px-3 py-1.5 bg-stone-200 hover:bg-stone-300 rounded-lg cursor-pointer text-stone-800 font-semibold text-[11px] transition-colors">
                        <span>Upload Logo File</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onload = (ev) => {
                                const dataUrl = ev.target?.result as string;
                                if (dataUrl) {
                                  setTempFarmIcon({ type: 'image', value: dataUrl });
                                }
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                        />
                      </label>
                      <span className="text-[10px] text-stone-400">PNG, SVG, or JPG format</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Live Preview Cards */}
              <div className="space-y-2 pt-2 border-t border-stone-100">
                <span className="text-[11px] font-extrabold text-stone-400 uppercase tracking-wider block">
                  Live Preview across Platform & Icons:
                </span>

                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-bold text-stone-500 uppercase">App Header & Dynamic Browser Icon:</div>
                    <div className="font-bold text-stone-900 text-xs flex items-center gap-2 mt-1">
                      <FarmBadgeIcon size="sm" customIcon={tempFarmIcon} customName={tempFarmName} />
                      <span>{tempFarmName || 'Farm Name'} Management</span>
                    </div>
                  </div>
                  <span className="text-[10px] bg-purple-100 text-purple-900 font-bold px-2 py-1 rounded border border-purple-200">
                    Tab Icon Sync
                  </span>
                </div>

                <div className="p-3 bg-purple-50 rounded-xl border border-purple-200 text-purple-950 space-y-1">
                  <div className="text-[10px] font-bold text-purple-800 uppercase">Voice Briefing Readout:</div>
                  <p className="italic text-xs font-medium text-purple-900">
                    "Here is your <strong className="font-bold">{tempFarmName || 'Farm'}</strong> briefing. Zero sick animals..."
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsRenameModalOpen(false)}
                  className="px-4 py-2.5 text-xs font-bold text-stone-700 bg-white border border-stone-300 hover:bg-stone-50 rounded-xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-xs font-extrabold text-purple-950 bg-yellow-400 hover:bg-yellow-300 border border-yellow-500 rounded-xl flex items-center gap-1.5 shadow-md transition-all hover:shadow-lg"
                >
                  <Check className="w-4 h-4 text-purple-950" />
                  <span>Save Name & App Icon</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </header>
  );
};
