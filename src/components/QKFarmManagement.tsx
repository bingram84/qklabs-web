import React, { useState } from 'react';
import {
  Mic,
  Beef,
  Wheat,
  Scissors,
  HeartPulse,
  Compass,
  FileText,
  Calendar as CalendarIcon,
  HardDrive,
  QrCode,
  ArrowRight,
  CheckCircle2,
  Share2,
  Download,
  Volume2,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Layers,
  Search,
  Check,
  AlertTriangle,
  Baby,
  Clock,
  Printer,
  ShieldCheck,
  RotateCw,
  Plus,
  Tag
} from 'lucide-react';

interface QKFarmManagementProps {
  onContactDev: (category?: string) => void;
}

interface SimulatedAnimal {
  id: string;
  tagNumber: string;
  name: string;
  breed: string;
  type: 'Cattle' | 'Sheep' | 'Goat';
  gender: 'Dam' | 'Sire' | 'Offspring';
  hornStatus: 'Polled' | 'Horned' | 'Dehorned' | 'Scurs';
  regNumber: string;
  weightLbs: number;
  pasture: string;
  medicalStatus: 'Clean' | 'Vaccine Due' | 'Withdrawal Active';
  woolHarvestsLbs?: number;
  fleeceGrade?: string;
  fleeceColor?: string;
  damTag?: string;
  sireTag?: string;
  notes?: string;
}

interface SickAnimal {
  id: string;
  animalTag: string;
  animalName: string;
  pen: string;
  diagnosis: string;
  medication: string;
  daysRemainingWithdrawal: number;
  administeredDate: string;
  resolved: boolean;
}

interface BirthingWatch {
  id: string;
  damTag: string;
  damName: string;
  sireTag: string;
  breed: string;
  expectedDate: string;
  daysRemaining: number;
  gestationPercent: number;
  status: 'Overdue' | 'Due Today' | 'Due in 3 Days' | 'Next Week';
  location: string;
}

interface PastureClock {
  id: string;
  name: string;
  acres: number;
  herdName: string;
  headCount: number;
  daysInPasture: number;
  maxDaysRecommended: number;
  entryHeightInches: number;
  currentHeightInches: number;
  targetExitHeightInches: number;
  status: 'Optimal' | 'Move Soon' | 'Overgrazed Warning';
}

const INITIAL_ANIMALS: SimulatedAnimal[] = [
  {
    id: 'an-101',
    tagNumber: 'ANG-402',
    name: 'Black Pearl',
    breed: 'Black Angus',
    type: 'Cattle',
    gender: 'Dam',
    hornStatus: 'Polled',
    regNumber: 'AAA-1984201',
    weightLbs: 1240,
    pasture: 'Pasture 3 (Clover Run)',
    medicalStatus: 'Clean',
    damTag: 'ANG-210 (Belle)',
    sireTag: 'ANG-SIRE-08 (Ironhide)',
    notes: 'Exceptional maternal lineage, calved twin heifers spring 2026. Top 5% weaning weights.'
  },
  {
    id: 'an-102',
    tagNumber: 'MER-814',
    name: 'Silver Cloud',
    breed: 'Superfine Merino',
    type: 'Sheep',
    gender: 'Dam',
    hornStatus: 'Polled',
    regNumber: 'ASBA-99120',
    weightLbs: 155,
    pasture: 'Pasture 5A (High Meadow)',
    medicalStatus: 'Clean',
    woolHarvestsLbs: 16.4,
    fleeceGrade: '18.5 Micron · Grade 1',
    fleeceColor: 'Natural White',
    damTag: 'MER-520 (Mist)',
    sireTag: 'MER-RAM-14 (Sterling)',
    notes: 'Grade 1 fleece quality, staple length 92mm. Outstanding crimp definition.'
  },
  {
    id: 'an-103',
    tagNumber: 'HER-309',
    name: 'Red River Bull',
    breed: 'Polled Hereford',
    type: 'Cattle',
    gender: 'Sire',
    hornStatus: 'Polled',
    regNumber: 'AHA-4432190',
    weightLbs: 1980,
    pasture: 'Pasture 1 (Bull Compound)',
    medicalStatus: 'Vaccine Due',
    notes: 'Registered herd bull, high fertility scoring (42cm scrotal circumference). Calm temperament.'
  },
  {
    id: 'an-104',
    tagNumber: 'KAT-112',
    name: 'Daisy',
    breed: 'Katahdin Hair Sheep',
    type: 'Sheep',
    gender: 'Dam',
    hornStatus: 'Polled',
    regNumber: 'KHSI-55102',
    weightLbs: 140,
    pasture: 'Pen 4 (Quarantine Barn)',
    medicalStatus: 'Withdrawal Active',
    notes: 'Treated for foot rot; antibiotic meat withdrawal active until Friday.'
  }
];

const INITIAL_SICK_ANIMALS: SickAnimal[] = [
  {
    id: 'sick-1',
    animalTag: 'KAT-112',
    animalName: 'Daisy (Katahdin Sheep)',
    pen: 'Pen 4 (Quarantine Barn)',
    diagnosis: 'Severe interdigital foot rot (right rear foot)',
    medication: 'LA-200 (Oxytetracycline) 4.5 mL SQ',
    daysRemainingWithdrawal: 3,
    administeredDate: 'May 18, 2026',
    resolved: false
  }
];

const INITIAL_BIRTHING_WATCH: BirthingWatch[] = [
  {
    id: 'birth-1',
    damTag: 'ANG-402',
    damName: 'Black Pearl',
    sireTag: 'ANG-SIRE-08',
    breed: 'Black Angus',
    expectedDate: 'May 24, 2026',
    daysRemaining: 2,
    gestationPercent: 99,
    status: 'Due in 3 Days',
    location: 'Pasture 3 (Move to Maternity Paddock recommended)'
  },
  {
    id: 'birth-2',
    damTag: 'MER-812',
    damName: 'Starlight',
    sireTag: 'MER-RAM-14',
    breed: 'Superfine Merino',
    expectedDate: 'May 28, 2026',
    daysRemaining: 6,
    gestationPercent: 96,
    status: 'Next Week',
    location: 'Lambing Barn Pen A'
  }
];

const INITIAL_PASTURE_CLOCKS: PastureClock[] = [
  {
    id: 'past-1',
    name: 'Pasture 3 (Clover Run)',
    acres: 65,
    herdName: 'Angus Cow-Calf Herd',
    headCount: 75,
    daysInPasture: 6,
    maxDaysRecommended: 8,
    entryHeightInches: 10,
    currentHeightInches: 5.2,
    targetExitHeightInches: 4.0,
    status: 'Move Soon'
  },
  {
    id: 'past-2',
    name: 'Pasture 1 (Bull Compound)',
    acres: 24,
    herdName: 'Registered Sires',
    headCount: 4,
    daysInPasture: 12,
    maxDaysRecommended: 21,
    entryHeightInches: 12,
    currentHeightInches: 8.5,
    targetExitHeightInches: 4.5,
    status: 'Optimal'
  },
  {
    id: 'past-3',
    name: 'Pasture 5B (Orchard Run)',
    acres: 32,
    herdName: 'Katahdin Hair Sheep',
    headCount: 45,
    daysInPasture: 9,
    maxDaysRecommended: 7,
    entryHeightInches: 8,
    currentHeightInches: 3.6,
    targetExitHeightInches: 4.0,
    status: 'Overgrazed Warning'
  }
];

export const QKFarmManagement: React.FC<QKFarmManagementProps> = ({ onContactDev }) => {
  const [activeTab, setActiveTab] = useState<
    'daily' | 'voice' | 'livestock' | 'grazing' | 'harvests' | 'notes' | 'qr' | 'docs'
  >('daily');

  // Interactive state
  const [animals, setAnimals] = useState<SimulatedAnimal[]>(INITIAL_ANIMALS);
  const [selectedAnimal, setSelectedAnimal] = useState<SimulatedAnimal | null>(INITIAL_ANIMALS[0]);
  const [animalSearch, setAnimalSearch] = useState('');
  
  // Daily Standup 4 Pillars state
  const [sickAnimals, setSickAnimals] = useState<SickAnimal[]>(INITIAL_SICK_ANIMALS);
  const [birthingWatch, setBirthingWatch] = useState<BirthingWatch[]>(INITIAL_BIRTHING_WATCH);
  const [pastureClocks, setPastureClocks] = useState<PastureClock[]>(INITIAL_PASTURE_CLOCKS);
  const [releasedAlert, setReleasedAlert] = useState<string | null>(null);
  const [movedPastureAlert, setMovedPastureAlert] = useState<string | null>(null);

  // Voice simulation state
  const [voiceTranscript, setVoiceTranscript] = useState<string | null>(null);
  const [voiceParsedResult, setVoiceParsedResult] = useState<string | null>(null);
  const [audioReadbackText, setAudioReadbackText] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  // Field notes state
  const [fieldNotes, setFieldNotes] = useState([
    {
      id: 'fn-1',
      date: 'Today, 06:45 AM',
      location: 'South Pasture Creek',
      rawText: 'Twin ram lambs born to Merino #MER-814. Vigorous, nursed within 20 mins. Est weights 9.5 lbs and 10.2 lbs.',
      migrated: false
    },
    {
      id: 'fn-2',
      date: 'Yesterday, 04:30 PM',
      location: 'Barn 2 Shearing Shed',
      rawText: 'Finished spring wool clip for 24 ewes. Total yield 288 lbs skirted fleece.',
      migrated: true
    }
  ]);

  // Scripted examples; this preview does not use a microphone or create records.
  const handleSimulateVoice = (phrase: string, parsed: string, readback: string) => {
    setIsListening(true);
    setVoiceTranscript('Loading example...');
    setVoiceParsedResult(null);
    setAudioReadbackText(null);

    setTimeout(() => {
      setVoiceTranscript(`"${phrase}"`);
      setIsListening(false);
      setVoiceParsedResult(parsed);
      setAudioReadbackText(readback);
    }, 750);
  };

  // 1-Click Release sick animal back to active herd
  const handleReleaseSickAnimal = (id: string, tag: string) => {
    setSickAnimals(prev => prev.filter(s => s.id !== id));
    setAnimals(prev =>
      prev.map(a =>
        a.tagNumber === tag
          ? { ...a, pasture: 'Pasture 5A (Returned to Herd)', medicalStatus: 'Clean' }
          : a
      )
    );
    setReleasedAlert(`Animal #${tag} successfully cleared withdrawal and released back to active grazing.`);
    setTimeout(() => setReleasedAlert(null), 4000);
  };

  // 1-Click Rotate Pasture Herd
  const handleRotatePasture = (pastureId: string) => {
    setPastureClocks(prev =>
      prev.map(p => {
        if (p.id === pastureId) {
          return {
            ...p,
            name: `${p.name} (Now Resting)`,
            daysInPasture: 0,
            status: 'Optimal',
            currentHeightInches: p.targetExitHeightInches
          };
        }
        return p;
      })
    );
    setMovedPastureAlert(`Herd moved to fresh paddock. Previous pasture marked as Resting for forage recovery.`);
    setTimeout(() => setMovedPastureAlert(null), 4000);
  };

  // Field Note 1-click Migration to Animal
  const handleMigrateNote = (noteId: string) => {
    setFieldNotes(prev =>
      prev.map(n => (n.id === noteId ? { ...n, migrated: true } : n))
    );
    const newAnimal: SimulatedAnimal = {
      id: `an-${Date.now()}`,
      tagNumber: 'MER-814-T1',
      name: 'Merino Spring Twin A',
      breed: 'Superfine Merino',
      type: 'Sheep',
      gender: 'Offspring',
      hornStatus: 'Polled',
      regNumber: 'ASBA-PENDING',
      weightLbs: 9.8,
      pasture: 'South Pasture Creek (Maternity)',
      medicalStatus: 'Clean',
      damTag: 'MER-814 (Silver Cloud)',
      notes: 'Migrated directly from Field Birth Note. Born vigorous, nursed within 20m.'
    };
    setAnimals(prev => [newAnimal, ...prev]);
    setSelectedAnimal(newAnimal);
    setActiveTab('livestock');
  };

  const handleCopyTagScan = (tag: string) => {
    navigator.clipboard.writeText(`https://qklabs.us/farm?tag=${tag}`);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const filteredAnimals = animals.filter(
    a =>
      a.tagNumber.toLowerCase().includes(animalSearch.toLowerCase()) ||
      a.name.toLowerCase().includes(animalSearch.toLowerCase()) ||
      a.breed.toLowerCase().includes(animalSearch.toLowerCase())
  );

  return (
    <section id="flagship" className="py-20 bg-[#0B0F17] border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-mono text-emerald-400 mb-2">
            <span>OFFICIAL QK LABS FLAGSHIP</span>
            <span className="mx-2">·</span>
            <span>PRODUCTION APPLICATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight text-balance">
            QK Farm Management: Your farm, organized.
          </h2>
          <p className="mt-4 text-slate-300 text-base sm:text-lg leading-relaxed">
            Keep the details of your livestock and farm work in one place. Track individual animals and breeding, record treatments and harvests, plan grazing moves, and review the day ahead from a phone or computer.
          </p>
        </div>

        {/* Feature Bento Grid (Derived from real codebase) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Card 1: 4-Pillar Morning Standup */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-3">
                <HeartPulse className="w-4 h-4" />
                <span>DAILY OVERVIEW</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Daily Overview & Calendar
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Review sick animals, upcoming births, time in pasture, and scheduled work. Switch to herd and yield analytics for another view of your farm.
              </p>
            </div>
            <div className="text-xs font-mono text-emerald-400 pt-3 border-t border-slate-800 flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Treatment and withdrawal records</span>
            </div>
          </div>

          {/* Card 2: Voice-First Ergonomics */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-3">
                <Mic className="w-4 h-4" />
                <span>FIELD NOTES</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Capture Births & Observations
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Record observations in Field Notes, then use a note to start a new animal record. Supported form fields also offer voice dictation; review entries before saving.
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 pt-3 border-t border-slate-800">
              Field notes, animal intake & form dictation
            </div>
          </div>

          {/* Card 3: Pedigrees & QR Ear Tag Lookup */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-3">
                <QrCode className="w-4 h-4" />
                <span>LIVESTOCK & PEDIGREES</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Animal Records & Pedigrees
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Keep ear tags, birth dates, registration details, parentage, weights, and treatment history with each animal. Eligible plans can create individual and batch-printable QR tags.
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 pt-3 border-t border-slate-800">
              QR tags available with Basic + QR and Pro Unlimited
            </div>
          </div>

          {/* Card 4: Rotational Grazing */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400 mb-3">
                <Compass className="w-4 h-4" />
                <span>PASTURE MANAGEMENT</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Rotational Grazing & Rest Clocks
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Organize pastures and livestock groups, record or schedule moves, and review grazing and rest days alongside your own field observations.
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 pt-3 border-t border-slate-800">
              Multi-pasture rotation calendar & rest day counters
            </div>
          </div>

          {/* Card 5: Dual Harvests */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-amber-400 mb-3">
                <Scissors className="w-4 h-4" />
                <span>DUAL HARVEST ENGINE</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Crops & Fiber / Wool Shearing
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Record crop yields by field and keep wool or fiber harvest details with individual animals.
              </p>
            </div>
            <div className="text-xs font-mono text-slate-400 pt-3 border-t border-slate-800">
              Crop bushels + individual animal fleece records
            </div>
          </div>

          {/* Card 6: Google Workspace & Offline-First */}
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-cyan-400 mb-3">
                <HardDrive className="w-4 h-4" />
                <span>WORKSPACE INTEGRATION</span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Sync, Backups & Reports
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Sign in to sync across devices, export JSON backups or category CSV files, and use the available Google Docs, Drive, and Calendar integrations.
              </p>
            </div>
            <div className="text-xs font-mono text-emerald-400 pt-3 border-t border-slate-800">
              Sign-in and an internet connection are required for cloud features
            </div>
          </div>

        </div>

        {/* Live Interactive QK Farm Management Simulator */}
        <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          
          {/* Simulator Header */}
          <div className="px-6 py-4 bg-slate-900/90 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-400" />
              <div>
                <span className="text-sm font-bold text-white">Interactive Examples · QK Farm Management</span>
                <span className="hidden sm:inline text-xs text-slate-400 ml-2 font-mono">
                  Illustrative preview
                </span>
              </div>
            </div>

            {/* Simulator Tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-950 rounded-lg border border-slate-800 overflow-x-auto max-w-full">
              <button
                onClick={() => setActiveTab('daily')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'daily'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Daily Briefing (4 Pillars)
              </button>
              <button
                onClick={() => setActiveTab('voice')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'voice'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Voice Examples
              </button>
              <button
                onClick={() => setActiveTab('livestock')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'livestock'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Livestock Dossiers ({animals.length})
              </button>
              <button
                onClick={() => setActiveTab('grazing')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'grazing'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Pasture Grazing
              </button>
              <button
                onClick={() => setActiveTab('harvests')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'harvests'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Crops & Wool
              </button>
              <button
                onClick={() => setActiveTab('notes')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'notes'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Field Notes ({fieldNotes.filter(n => !n.migrated).length})
              </button>
              <button
                onClick={() => setActiveTab('qr')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'qr'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                QR Tag Sheets
              </button>
              <button
                onClick={() => setActiveTab('docs')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  activeTab === 'docs'
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Google Docs Export
              </button>
            </div>
          </div>

          {/* Simulator Content Area */}
          <div className="p-6 sm:p-8 min-h-[460px]">
            <p className="mb-6 rounded-lg border border-amber-500/30 bg-amber-950/20 px-4 py-3 text-xs leading-relaxed text-amber-200">
              These are scripted examples, not your farm or the live app. Actions here do not save records, use your microphone, print tags, or connect to Google. Always verify treatment and withdrawal information with your veterinarian.
            </p>
            
            {/* VIEW 1: DAILY BRIEFING (THE 4 PILLARS FROM DAILYOVERVIEW.TSX) */}
            {activeTab === 'daily' && (
              <div className="space-y-6">
                
                {releasedAlert && (
                  <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-lg text-xs text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{releasedAlert}</span>
                  </div>
                )}

                {movedPastureAlert && (
                  <div className="p-3 bg-cyan-950/60 border border-cyan-500/40 rounded-lg text-xs text-cyan-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{movedPastureAlert}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  
                  {/* PILLAR 1: SICK ANIMALS & QUARANTINE ISOLATION */}
                  <div className="bg-slate-900/80 p-5 rounded-xl border border-rose-500/30 space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
                        <h4 className="text-sm font-bold text-white">1. Sick Bay & Quarantine Isolation</h4>
                      </div>
                      <span className="text-xs font-mono text-rose-400 font-semibold">
                        {sickAnimals.length} Active in Sick Pen
                      </span>
                    </div>

                    {sickAnimals.length === 0 ? (
                      <div className="py-6 text-center text-xs text-slate-400">
                        <ShieldCheck className="w-8 h-8 text-emerald-400 mx-auto mb-2 opacity-80" />
                        <span>All livestock healthy. No animals currently quarantined.</span>
                      </div>
                    ) : (
                      sickAnimals.map(s => (
                        <div key={s.id} className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono font-bold text-rose-400">TAG #{s.animalTag}</span>
                            <span className="text-slate-400 font-mono">{s.pen}</span>
                          </div>
                          <div className="text-sm font-semibold text-white">{s.animalName}</div>
                          <div className="text-xs text-slate-300">
                            <span className="text-slate-500">Clinical: </span>{s.diagnosis}
                          </div>
                          <div className="text-xs text-slate-400 font-mono">
                            <span className="text-slate-500">Rx: </span>{s.medication}
                          </div>

                          <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                            <div className="text-xs font-mono text-amber-400 flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Withdrawal active: {s.daysRemainingWithdrawal} days left</span>
                            </div>
                            <button
                              onClick={() => handleReleaseSickAnimal(s.id, s.animalTag)}
                              className="px-3 py-1 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded cursor-pointer transition-colors"
                            >
                              Release to Active Herd
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* PILLAR 2: SOON-TO-BE-BIRTHED ANIMALS (BIRTHING WATCH) */}
                  <div className="bg-slate-900/80 p-5 rounded-xl border border-emerald-500/30 space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <Baby className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-sm font-bold text-white">2. Birthing Watch (Gestation Monitor)</h4>
                      </div>
                      <span className="text-xs font-mono text-emerald-400 font-semibold">
                        {birthingWatch.length} Dams Due Soon
                      </span>
                    </div>

                    <div className="space-y-3">
                      {birthingWatch.map(b => (
                        <div key={b.id} className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono font-bold text-emerald-400">DAM #{b.damTag}</span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                              {b.status}
                            </span>
                          </div>
                          <div className="text-sm font-semibold text-white">
                            {b.damName} ({b.breed}) · Sire #{b.sireTag}
                          </div>

                          {/* Gestation progress bar */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[11px] font-mono text-slate-400">
                              <span>Gestation Progress</span>
                              <span className="text-emerald-400 font-bold">{b.gestationPercent}%</span>
                            </div>
                            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full"
                                style={{ width: `${b.gestationPercent}%` }}
                              />
                            </div>
                          </div>

                          <div className="text-xs text-slate-400 flex items-center justify-between pt-1">
                            <span>Location: {b.location}</span>
                            <button
                              onClick={() => {
                                setActiveTab('notes');
                              }}
                              className="text-xs text-emerald-400 hover:text-emerald-300 font-medium cursor-pointer"
                            >
                              Log Birth Note →
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* PILLAR 3: DAYS IN WHICH PASTURE (GRAZING CLOCK) */}
                  <div className="bg-slate-900/80 p-5 rounded-xl border border-cyan-500/30 space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <Compass className="w-4 h-4 text-cyan-400" />
                        <h4 className="text-sm font-bold text-white">3. Days in Pasture (Grazing Clock)</h4>
                      </div>
                      <span className="text-xs font-mono text-cyan-400 font-semibold">
                        3 Herds Monitored
                      </span>
                    </div>

                    <div className="space-y-3">
                      {pastureClocks.map(p => (
                        <div key={p.id} className="p-3.5 bg-slate-950 rounded-lg border border-slate-800 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-white">{p.name}</span>
                            <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                              p.status === 'Optimal'
                                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                                : p.status === 'Move Soon'
                                ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                                : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                            }`}>
                              {p.status}
                            </span>
                          </div>

                          <div className="flex items-center justify-between text-xs text-slate-400">
                            <span>Occupant: {p.herdName} ({p.headCount} head)</span>
                            <span className="font-mono text-white font-bold">
                              Day {p.daysInPasture} of {p.maxDaysRecommended}
                            </span>
                          </div>

                          {/* Stubble height meter */}
                          <div className="text-[11px] font-mono text-slate-400 flex items-center justify-between">
                            <span>Forage Height: <strong className="text-slate-200">{p.currentHeightInches}"</strong> (Target Exit: {p.targetExitHeightInches}")</span>
                            <button
                              onClick={() => handleRotatePasture(p.id)}
                              className="text-xs font-medium text-cyan-400 hover:text-cyan-300 cursor-pointer flex items-center gap-1"
                            >
                              <RotateCw className="w-3 h-3" />
                              <span>Quick Move Herd</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* PILLAR 4: ANIMAL CALENDAR ITEMS */}
                  <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="w-4 h-4 text-emerald-400" />
                        <h4 className="text-sm font-bold text-white">4. Scheduled Livestock Calendar</h4>
                      </div>
                      <span className="text-xs font-mono text-slate-400">NEXT 7 DAYS</span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-start justify-between text-xs">
                        <div>
                          <div className="font-bold text-white">Ultrasound Pregnancy Check</div>
                          <div className="text-slate-400 mt-0.5">Angus Yearling Heifers (Pasture 3) · Dr. Miller DVM</div>
                        </div>
                        <span className="font-mono text-emerald-400 shrink-0 font-semibold">Tomorrow 08:00 AM</span>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-start justify-between text-xs">
                        <div>
                          <div className="font-bold text-white">Clostridial Booster Vaccinations (CD&T)</div>
                          <div className="text-slate-400 mt-0.5">Spring lamb crop · 45 head in Barn 2</div>
                        </div>
                        <span className="font-mono text-cyan-400 shrink-0 font-semibold">In 3 Days</span>
                      </div>

                      <div className="p-3 bg-slate-950 rounded-lg border border-slate-800 flex items-start justify-between text-xs">
                        <div>
                          <div className="font-bold text-white">Antibiotic Withdrawal Safety Clearance</div>
                          <div className="text-slate-400 mt-0.5">Katahdin Ewe #KAT-112 meat hold cleared</div>
                        </div>
                        <span className="font-mono text-amber-400 shrink-0 font-semibold">Friday Noon</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* VIEW 2: VOICE COMMAND SIMULATOR */}
            {activeTab === 'voice' && (
              <div className="max-w-2xl mx-auto space-y-6 text-center py-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border-2 border-emerald-400 text-emerald-400 animate-pulse">
                  <Mic className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">Examples of Farm Record Details</h4>
                  <p className="text-xs text-slate-400 mt-1 max-w-lg mx-auto">
                    Select an example to see sample information for a farm record. The app offers dictation in supported form fields; this preview does not use speech recognition.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                  <button
                    onClick={() =>
                      handleSimulateVoice(
                        'Record 15.5 lbs wool clip for sheep tag MER-814',
                        'Created Animal Harvest · MER-814 (Silver Cloud) · 15.5 lbs Wool Fleece · Grade 1 Superfine',
                        'Recorded 15.5 pounds fleece for Merino ewe 814. Added to spring clip ledger.'
                      )
                    }
                    className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 rounded-xl cursor-pointer transition-colors"
                  >
                    <div className="text-xs font-semibold text-white">"Log 15.5 lbs wool for MER-814"</div>
                    <div className="text-[11px] text-slate-400 mt-1">Parses animal tag, fiber weight & logs shearing</div>
                  </button>

                  <button
                    onClick={() =>
                      handleSimulateVoice(
                        'Administer 10ml Penicillin to steer HER-309 with 14 day withdrawal',
                        'Created Medical Record · HER-309 · Penicillin 10ml · Withdrawal active: 14 days',
                        'Logged 10 milliliters Penicillin for steer 309. Meat withdrawal active for 14 days.'
                      )
                    }
                    className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 rounded-xl cursor-pointer transition-colors"
                  >
                    <div className="text-xs font-semibold text-white">"Give 10ml Penicillin to HER-309"</div>
                    <div className="text-[11px] text-slate-400 mt-1">Calculates withdrawal calendar alerts</div>
                  </button>

                  <button
                    onClick={() =>
                      handleSimulateVoice(
                        'Move Katahdin sheep herd to Pasture 2 Clover Ridge today',
                        'Created Grazing Rotation · Katahdin Herd · Pasture 2 · Today',
                        'Rotated Katahdin herd to Pasture 2 Clover Ridge. Resetting grazing clock.'
                      )
                    }
                    className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 rounded-xl cursor-pointer transition-colors"
                  >
                    <div className="text-xs font-semibold text-white">"Move sheep herd to Pasture 2"</div>
                    <div className="text-[11px] text-slate-400 mt-1">Schedules pasture rotation & rest intervals</div>
                  </button>

                  <button
                    onClick={() =>
                      handleSimulateVoice(
                        'Harvested 380 bushels of Hard Red Wheat from East Field',
                        'Created Harvest Yield · East Field · 380 Bushels · Hard Red Wheat',
                        'Recorded 380 bushels of Hard Red Wheat from East Field. Grain bin total updated.'
                      )
                    }
                    className="p-3 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-emerald-500/40 rounded-xl cursor-pointer transition-colors"
                  >
                    <div className="text-xs font-semibold text-white">"Log 380 bushels wheat East Field"</div>
                    <div className="text-[11px] text-slate-400 mt-1">Updates crop bin totals & yield per acre</div>
                  </button>
                </div>

                {/* Voice Output Visualizer */}
                {voiceTranscript && (
                  <div className="p-5 rounded-xl bg-slate-900 border border-emerald-500/40 text-left space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-400">EXAMPLE:</span>
                      <span className="text-emerald-400 font-bold">{isListening ? 'LOADING EXAMPLE...' : 'SCRIPTED EXAMPLE'}</span>
                    </div>
                    <div className="text-base font-semibold text-white">{voiceTranscript}</div>
                    
                    {voiceParsedResult && (
                      <div className="pt-3 border-t border-slate-800 text-xs font-mono text-emerald-300 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-white mb-0.5">Example Record:</strong>
                          <span>{voiceParsedResult}</span>
                        </div>
                      </div>
                    )}

                    {audioReadbackText && (
                      <div className="pt-2 border-t border-slate-800 text-xs font-mono text-cyan-300 flex items-start gap-2">
                        <Volume2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="block text-slate-300 mb-0.5">Example Summary (Text Only):</strong>
                          <span className="italic">"{audioReadbackText}"</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* VIEW 3: LIVESTOCK & PEDIGREE DOSSIERS */}
            {activeTab === 'livestock' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Animal List (col 5) */}
                <div className="lg:col-span-5 space-y-3">
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      value={animalSearch}
                      onChange={e => setAnimalSearch(e.target.value)}
                      placeholder="Search ear tag, name, breed..."
                      className="w-full pl-9 pr-3 py-2 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                    {filteredAnimals.map(a => (
                      <button
                        key={a.id}
                        onClick={() => setSelectedAnimal(a)}
                        className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer ${
                          selectedAnimal?.id === a.id
                            ? 'bg-slate-900 border-emerald-500/60 shadow-md'
                            : 'bg-slate-900/40 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-mono font-bold text-emerald-400">{a.tagNumber}</span>
                          <span className="text-xs text-slate-400 font-mono tabular-nums">{a.weightLbs} lbs</span>
                        </div>
                        <div className="text-sm font-semibold text-white">{a.name}</div>
                        <div className="flex items-center justify-between text-xs text-slate-400 mt-1">
                          <span>{a.breed}</span>
                          <span className={a.medicalStatus === 'Clean' ? 'text-emerald-400' : 'text-rose-400'}>
                            {a.medicalStatus}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Selected Animal Dossier Card (col 7) */}
                <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 rounded-xl p-6 flex flex-col justify-between">
                  {selectedAnimal ? (
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-slate-800">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono text-emerald-400 font-bold px-2 py-0.5 bg-emerald-950/60 border border-emerald-500/40 rounded">
                              TAG #{selectedAnimal.tagNumber}
                            </span>
                            <span className="text-xs font-mono text-slate-400">
                              {selectedAnimal.type} · {selectedAnimal.gender} · Horns: {selectedAnimal.hornStatus}
                            </span>
                          </div>
                          <h4 className="text-2xl font-bold text-white mt-1.5">{selectedAnimal.name}</h4>
                          <div className="text-xs text-slate-400">
                            {selectedAnimal.breed} · Reg: <span className="font-mono text-slate-300">{selectedAnimal.regNumber}</span>
                          </div>
                        </div>

                        {/* QR Deep-link share button */}
                        <button
                          onClick={() => handleCopyTagScan(selectedAnimal.tagNumber)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 rounded-lg cursor-pointer transition-colors"
                        >
                          <QrCode className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{copiedLink ? 'Link Copied!' : 'Simulate QR Scan'}</span>
                        </button>
                      </div>

                      {/* Lineage & Pedigree */}
                      <div className="p-4 rounded-xl bg-slate-950 border border-slate-800/80">
                        <div className="text-xs font-mono text-slate-400 mb-2 uppercase">Pedigree & Lineage Tree</div>
                        <div className="grid grid-cols-2 gap-3 text-xs font-mono">
                          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                            <span className="text-slate-500 block text-[10px]">DAM (MOTHER)</span>
                            <span className="text-emerald-400 font-bold">{selectedAnimal.damTag || 'Foundation Stock'}</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
                            <span className="text-slate-500 block text-[10px]">SIRE (FATHER)</span>
                            <span className="text-cyan-400 font-bold">{selectedAnimal.sireTag || 'Foundation Stock'}</span>
                          </div>
                        </div>
                      </div>

                      {/* Telemetry Stats */}
                      <div className="grid grid-cols-3 gap-3 text-xs font-mono">
                        <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                          <span className="text-slate-500 block text-[10px]">CURRENT WEIGHT</span>
                          <span className="text-white font-bold text-base tabular-nums">{selectedAnimal.weightLbs} lbs</span>
                        </div>
                        <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                          <span className="text-slate-500 block text-[10px]">ASSIGNED LOCATION</span>
                          <span className="text-white font-bold truncate block">{selectedAnimal.pasture}</span>
                        </div>
                        <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                          <span className="text-slate-500 block text-[10px]">FIBER / WOOL YIELD</span>
                          <span className="text-amber-400 font-bold text-base">
                            {selectedAnimal.woolHarvestsLbs ? `${selectedAnimal.woolHarvestsLbs} lbs` : 'N/A'}
                          </span>
                        </div>
                      </div>

                      {selectedAnimal.fleeceGrade && (
                        <div className="p-3 bg-amber-950/20 rounded-lg border border-amber-500/30 text-xs font-mono flex items-center justify-between">
                          <span className="text-amber-400 font-semibold">Fleece Quality & Color:</span>
                          <span className="text-slate-200">{selectedAnimal.fleeceGrade} ({selectedAnimal.fleeceColor})</span>
                        </div>
                      )}

                      {selectedAnimal.notes && (
                        <div className="p-3 rounded-lg bg-slate-950/60 border border-slate-800 text-xs text-slate-300">
                          <span className="font-semibold text-slate-400 block mb-0.5">Field Dossier Notes:</span>
                          {selectedAnimal.notes}
                        </div>
                      )}
                    </div>
                  ) : null}

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                    <span>Full animal records include medical logs, weights over time, and progeny registration.</span>
                  </div>
                </div>

              </div>
            )}

            {/* VIEW 4: ROTATIONAL GRAZING */}
            {activeTab === 'grazing' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>PADDOCK ROTATION & FORAGE REST RECOVERY</span>
                  <span className="text-emerald-400 font-semibold">ALL HERDS ROTATED ON TIME</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {pastureClocks.map(p => (
                    <div key={p.id} className="bg-slate-900/80 p-5 rounded-xl border border-slate-800 space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-mono text-emerald-400">{p.name.split(' ')[0]}</span>
                        <span className="text-xs font-mono text-slate-400">{p.acres} ac</span>
                      </div>
                      <div className="text-base font-bold text-white">{p.name}</div>
                      <div className="text-xs text-slate-400">Occupant: {p.herdName} ({p.headCount} Head)</div>
                      
                      <div className="pt-3 border-t border-slate-800 space-y-2">
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-500">DAYS GRAZED</span>
                          <span className="text-white font-bold">{p.daysInPasture} of {p.maxDaysRecommended} Days</span>
                        </div>
                        <div className="flex justify-between text-xs font-mono">
                          <span className="text-slate-500">CURRENT STUBBLE</span>
                          <span className="text-emerald-400 font-bold">{p.currentHeightInches}"</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRotatePasture(p.id)}
                        className="w-full mt-2 py-1.5 px-3 bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 rounded cursor-pointer transition-colors"
                      >
                        Rotate Herd to Next Paddock
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW 5: CROPS & WOOL HARVESTS */}
            {activeTab === 'harvests' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Animal Fiber Harvests */}
                  <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-xs font-mono text-amber-400 font-bold flex items-center gap-1.5">
                        <Scissors className="w-4 h-4" />
                        <span>WOOL & FIBER HARVESTS</span>
                      </div>
                      <span className="text-xs font-mono text-slate-400">SPRING CLIP</span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between items-center">
                        <div>
                          <div className="text-xs font-bold text-white">Merino Ewe #MER-814</div>
                          <div className="text-[11px] text-slate-400">Staple 92mm · Grade 1 Fine Fleece (18.5µm)</div>
                        </div>
                        <div className="text-right">
                          <div className="text-base font-bold font-mono text-amber-400">16.4 lbs</div>
                          <div className="text-[10px] text-slate-500">Skirted Fleece</div>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between items-center">
                        <div>
                          <div className="text-xs font-bold text-white">Merino Ewe #MER-812</div>
                          <div className="text-[11px] text-slate-400">Staple 88mm · Clean White (19.2µm)</div>
                        </div>
                        <div className="text-right">
                          <div className="text-base font-bold font-mono text-amber-400">14.8 lbs</div>
                          <div className="text-[10px] text-slate-500">Skirted Fleece</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Field Crop Harvests */}
                  <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <div className="flex items-center justify-between mb-4">
                      <div className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1.5">
                        <Wheat className="w-4 h-4" />
                        <span>FIELD CROP YIELDS</span>
                      </div>
                      <span className="text-xs font-mono text-slate-400">GRAIN & FORAGE</span>
                    </div>

                    <div className="space-y-2.5">
                      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between items-center">
                        <div>
                          <div className="text-xs font-bold text-white">East Mesa Paddock 2</div>
                          <div className="text-[11px] text-slate-400">Hard Red Winter Wheat · 120 Acres · 13.5% Moist</div>
                        </div>
                        <div className="text-right">
                          <div className="text-base font-bold font-mono text-emerald-400">8,640 bu</div>
                          <div className="text-[10px] text-slate-500">72 bu/acre average</div>
                        </div>
                      </div>

                      <div className="p-3 rounded-lg bg-slate-950 border border-slate-800 flex justify-between items-center">
                        <div>
                          <div className="text-xs font-bold text-white">River Bottoms Alfalfa</div>
                          <div className="text-[11px] text-slate-400">1st Cutting Hay · 80 Acres · Prime Dairy Quality</div>
                        </div>
                        <div className="text-right">
                          <div className="text-base font-bold font-mono text-emerald-400">320 Bales</div>
                          <div className="text-[10px] text-slate-500">3x3 Large Squares</div>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            )}

            {/* VIEW 6: FIELD BIRTH NOTES & MIGRATION */}
            {activeTab === 'notes' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>UNREGISTERED PASTURE BIRTH & INTAKE NOTES</span>
                  <span>1-CLICK MIGRATION TO REGISTERED ANIMAL</span>
                </div>

                <div className="space-y-3">
                  {fieldNotes.map(n => (
                    <div
                      key={n.id}
                      className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                        n.migrated
                          ? 'bg-slate-900/40 border-slate-800/60 opacity-60'
                          : 'bg-slate-900/90 border-emerald-500/40'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
                          <span className="text-white font-semibold">{n.date}</span>
                          <span>·</span>
                          <span className="text-cyan-400">{n.location}</span>
                        </div>
                        <p className="text-sm text-slate-200">{n.rawText}</p>
                      </div>

                      <div className="shrink-0">
                        {n.migrated ? (
                          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                            <Check className="w-4 h-4" />
                            <span>Migrated to Herd Ledger</span>
                          </div>
                        ) : (
                          <button
                            onClick={() => handleMigrateNote(n.id)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg cursor-pointer transition-colors shadow-sm"
                          >
                            <span>Migrate to Animal Dossier</span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW 7: BATCH PRINT QR EAR TAGS (FROM BATCHPRINTQRTAGSMODAL.TSX) */}
            {activeTab === 'qr' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div>
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      <QrCode className="w-5 h-5 text-emerald-400" />
                      <span>Batch Print QR Ear Tag Sheets</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      QR tags are available with Basic + QR and Pro Unlimited. The patterns below are examples and cannot be scanned.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      alert('This is an example. Open QK Farm to create and print QR tags.');
                    }}
                    className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold text-slate-950 bg-emerald-400 hover:bg-emerald-300 rounded-lg cursor-pointer transition-colors"
                  >
                    <Printer className="w-4 h-4" />
                    <span>About Printing Tags</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {animals.slice(0, 6).map(a => (
                    <div
                      key={a.id}
                      className="p-4 bg-slate-900 border-2 border-dashed border-slate-700 rounded-xl flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-[10px] font-mono text-emerald-400 font-bold uppercase">QK FARM MANAGEMENT</div>
                        <div className="text-lg font-extrabold font-mono text-white mt-0.5">{a.tagNumber}</div>
                        <div className="text-xs font-semibold text-slate-200 truncate max-w-[130px]">{a.name}</div>
                        <div className="text-[10px] text-slate-400 mt-0.5">{a.breed}</div>
                        <div className="text-[9px] font-mono text-slate-500 mt-1">SIRE: {a.sireTag || 'FOUNDATION'}</div>
                      </div>

                      {/* Visual QR Placeholder representation */}
                      <div className="w-16 h-16 bg-white p-1 rounded-md shrink-0 flex flex-col items-center justify-center">
                        <div className="grid grid-cols-4 gap-0.5 w-full h-full">
                          {Array.from({ length: 16 }).map((_, i) => (
                            <div
                              key={i}
                              className={`rounded-[1px] ${
                                (i * 7 + 3) % 2 === 0 ? 'bg-slate-950' : 'bg-transparent'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* VIEW 8: GOOGLE DOCS REPORT EXPORT (FROM GOOGLEDOCSREPORTMODAL.TSX) */}
            {activeTab === 'docs' && (
              <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-800">
                  <div>
                    <h4 className="text-lg font-bold text-white flex items-center gap-2">
                      <FileText className="w-5 h-5 text-cyan-400" />
                      <span>Google Docs Executive Farm Report Generator</span>
                    </h4>
                    <p className="text-xs text-slate-400 mt-1">
                      Example report layout. The app offers Google Docs reports and printable farm reports.
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-emerald-400 px-2 py-1 bg-emerald-950/60 border border-emerald-500/40 rounded">
                      Example only
                    </span>
                  </div>
                </div>

                {/* Simulated Google Doc Document View */}
                <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 font-mono text-xs text-slate-300 space-y-4 max-w-3xl mx-auto shadow-inner">
                  <div className="border-b border-slate-800 pb-3 flex justify-between items-center text-slate-400 text-[11px]">
                    <span>DOCUMENT: QK_Farm_Annual_Livestock_Audit_2026.gdoc</span>
                    <span>ILLUSTRATIVE REPORT</span>
                  </div>

                  <div className="text-center py-2">
                    <h5 className="text-base font-bold text-white uppercase tracking-wider font-sans">
                      QK Farm Management · Executive Livestock & Treatment Manifest
                    </h5>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Prepared for Farm Operations · 254 Head Total · 8 Rotational Pastures
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <div className="text-emerald-400 font-bold uppercase">1. Herd Population Summary</div>
                    <div className="grid grid-cols-3 gap-2 text-[11px] bg-slate-950 p-2.5 rounded">
                      <div>Black Angus Cattle: <strong>112 Head</strong></div>
                      <div>Superfine Merino: <strong>96 Head</strong></div>
                      <div>Katahdin Sheep: <strong>46 Head</strong></div>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <div className="text-cyan-400 font-bold uppercase">2. Food Safety & Medication Withdrawals</div>
                    <p className="text-[11px] leading-relaxed">
                      Example treatment records and withdrawal dates are shown for illustration. Verify actual medication instructions and withdrawal periods independently.
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    <div className="text-amber-400 font-bold uppercase">3. Fiber & Grain Production</div>
                    <p className="text-[11px] leading-relaxed">
                      Spring wool harvest total: 612 lbs skirted fleece (average 18.5 micron grade). Winter wheat bin storage: 8,640 bushels harvested at 13.5% moisture.
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* Simulator Bar Footer */}
          <div className="px-6 py-4 bg-slate-900/90 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="text-xs text-slate-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Explore the real app with your own records or the included example data.</span>
            </div>
            <a
              href="/farm/"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-lg cursor-pointer transition-all whitespace-nowrap"
            >
              <span>Open QK Farm</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

        {/* Dedicated Subscription & Pricing Section */}
        <div id="pricing" className="mt-20 pt-16 border-t border-slate-800">
          <div className="max-w-3xl mb-12">
            <div className="text-xs font-mono text-emerald-400 mb-2">
              <span>TRANSPARENT SUBSCRIPTION TIERS</span>
              <span className="mx-2">·</span>
              <span>NO CONTRACTS · CANCEL ANYTIME</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Predictable, honest plans built for real farm operations.
            </h3>
            <p className="mt-3 text-sm text-slate-300 leading-relaxed">
              Start with the free plan or choose a paid plan for a larger herd and QR features. Paid subscriptions are purchased and managed through Google Play in the Android app; verified access follows your signed-in account across devices. Prices shown are in USD and may vary by region.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div>
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Get Started</div>
                <h4 className="text-xl font-bold text-white mb-2">Free</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white tabular-nums">$0</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  Get started with your farm records and up to 20 animals.
                </p>
                <div className="space-y-3 text-xs text-slate-300 pt-6 border-t border-slate-800">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Livestock, medical, breeding, grazing, and harvest records</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Google account sync and export options</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Sign-in and an online check are required to add animals</span>
                  </div>
                  <p className="text-slate-400">QR tag features require Basic + QR or Pro Unlimited. Free accounts may see ads.</p>
                </div>
              </div>
              <div className="pt-8">
                <a href="/farm/" className="block w-full py-2.5 px-4 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-lg transition-colors text-center">
                  Open QK Farm
                </a>
              </div>
            </div>
            
            {/* TIER 1: BASIC ($9.99/mo) */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div>
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Essential Operations</div>
                <h4 className="text-xl font-bold text-white mb-2">Basic</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white tabular-nums">$9.99</span>
                  <span className="text-xs font-mono text-slate-400">/ month</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  Ideal for smallholder farms, homesteaders, and individual livestock operations with up to 100 animals.
                </p>

                <div className="space-y-3 text-xs text-slate-300 pt-6 border-t border-slate-800">
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Up to 100 animals:</strong> cattle, sheep, goats, pigs, and horses</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Individual dossiers with dam/sire lineage & horn status</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Breeding watch & gestation countdown timers</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Medical logs with food safety withdrawal reminders</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Crop and animal-fiber harvest records</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Local records, account sync, and backup exports</span>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <a
                  href="https://play.google.com/store/apps/details?id=com.qkfarm.managment"
                  className="block w-full py-2.5 px-4 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-lg transition-colors text-center"
                >
                  View on Google Play
                </a>
              </div>
            </div>

            {/* TIER 2: BASIC+ ($14.99/mo) */}
            <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border-2 border-emerald-500/60 shadow-xl shadow-emerald-500/5 flex flex-col justify-between relative">
              <div className="absolute -top-3 right-6 px-3 py-0.5 bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 text-[10px] font-bold font-mono rounded-full uppercase tracking-wider">
                QR Tags
              </div>

              <div>
                <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider mb-2">Advanced Field Workflow</div>
                <h4 className="text-xl font-bold text-white mb-2">Basic + QR</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-emerald-400 tabular-nums">$14.99</span>
                  <span className="text-xs font-mono text-slate-400">/ month</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  For farms that need up to 100 animals and printable QR tags.
                </p>

                <div className="space-y-3 text-xs text-slate-200 pt-6 border-t border-slate-800">
                  <div className="flex items-start gap-2.5 font-medium text-emerald-300">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Everything in Basic, plus:</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span><strong>Printable QR tags:</strong> individual tags and batch print sheets</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>QR links to animal records</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>Livestock, grazing, medical, and harvest records</span>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <a
                  href="https://play.google.com/store/apps/details?id=com.qkfarm.managment"
                  className="block w-full py-2.5 px-4 text-xs font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-300 hover:to-cyan-300 rounded-lg transition-all shadow-md shadow-emerald-500/15 text-center"
                >
                  View on Google Play
                </a>
              </div>
            </div>

            {/* TIER 3: PREMIUM ($19.99/mo or $199.99/yr) */}
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between hover:border-slate-700 transition-colors">
              <div>
                <div className="text-xs font-mono text-cyan-400 uppercase tracking-wider mb-2">Larger Operations</div>
                <h4 className="text-xl font-bold text-white mb-2">Pro Unlimited</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl sm:text-4xl font-extrabold font-mono text-white tabular-nums">$19.99</span>
                  <span className="text-xs font-mono text-slate-400">/ month</span>
                </div>
                <div className="text-[11px] font-mono text-cyan-400 mb-4">or $199.99 / year (Save 17%)</div>
                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  For ranches, multi-enterprise farms, and breeding operations with unlimited head and team synchronization.
                </p>

                <div className="space-y-3 text-xs text-slate-300 pt-6 border-t border-slate-800">
                  <div className="flex items-start gap-2.5 font-medium text-cyan-300">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Everything in Basic + QR, plus:</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><strong>Unlimited Livestock:</strong> full support for &gt;100 head herds and flocks</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span><strong>Shared farms:</strong> invite up to 10 helpers or pending invitations</span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>Helpers can view, add, and edit records; the owner manages deletions and membership</span>
                  </div>
                </div>
              </div>

              <div className="pt-8">
                <a
                  href="https://play.google.com/store/apps/details?id=com.qkfarm.managment"
                  className="block w-full py-2.5 px-4 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white rounded-lg transition-colors text-center"
                >
                  View on Google Play
                </a>
              </div>
            </div>

          </div>

          {/* Value Guarantee Callout */}
          <div className="mt-12 p-6 rounded-xl bg-slate-900/40 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              <strong className="text-white block mb-0.5">Questions about QK Farm Management?</strong>
              Contact QK Labs for help or to suggest a feature.
            </div>
            <button
              onClick={() => onContactDev('Custom Farm Setup / Cooperative Inquiry')}
              className="text-xs font-semibold text-emerald-400 hover:text-emerald-300 hover:underline cursor-pointer whitespace-nowrap shrink-0"
            >
              Contact Dev Team →
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
