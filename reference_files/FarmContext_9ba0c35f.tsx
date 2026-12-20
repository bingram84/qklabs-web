import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { db, auth } from '../utils/googleAuth';
import { collection, onSnapshot, getDocs, writeBatch } from 'firebase/firestore';
import { syncManager, PendingMutation } from '../utils/syncManager';
import { 
  Animal, 
  MedicalRecord, 
  HarvestYield, 
  BreedingRecord, 
  FieldPlot, 
  Species,
  FarmSummary,
  AnimalHarvest,
  Pasture,
  LivestockGroup,
  GrazingRotation,
  FieldNote
} from '../types/farm';
import { 
  INITIAL_ANIMALS, 
  INITIAL_MEDICAL_RECORDS, 
  INITIAL_HARVEST_YIELDS, 
  INITIAL_BREEDING_RECORDS, 
  INITIAL_FIELDS,
  INITIAL_ANIMAL_HARVESTS,
  INITIAL_PASTURES,
  INITIAL_LIVESTOCK_GROUPS,
  INITIAL_GRAZING_ROTATIONS,
  INITIAL_FIELD_NOTES
} from '../data/seedData';

interface PedigreeNode {
  animal: Animal | null;
  tag: string;
  name?: string;
  breed?: string;
  dam?: PedigreeNode;
  sire?: PedigreeNode;
}

import { updateDynamicFavicon, FarmIconConfig } from '../utils/dynamicFavicon';

export interface FarmIconData {
  type: 'preset' | 'image' | 'text';
  value: string;
}

export interface SyncStatus {
  isOnline: boolean;
  isSyncing: boolean;
  pendingCount: number;
  lastSyncedAt: string | null;
  forceSync: () => Promise<void>;
  pendingQueue: PendingMutation[];
}

interface FarmContextType {
  animals: Animal[];
  medicalRecords: MedicalRecord[];
  harvestYields: HarvestYield[];
  animalHarvests: AnimalHarvest[];
  breedingRecords: BreedingRecord[];
  fields: FieldPlot[];
  pastures: Pasture[];
  livestockGroups: LivestockGroup[];
  grazingRotations: GrazingRotation[];
  fieldNotes: FieldNote[];
  
  // Offline Sync Status
  syncStatus: SyncStatus;

  // Field Notes CRUD
  addFieldNote: (note: Omit<FieldNote, 'id' | 'createdAt' | 'status'>) => FieldNote;
  updateFieldNote: (id: string, updates: Partial<FieldNote>) => void;
  deleteFieldNote: (id: string) => void;
  markNoteMigrated: (noteId: string, animalId: string, animalTag: string) => void;

  // Animal CRUD
  addAnimal: (animal: Omit<Animal, 'id' | 'createdAt' | 'updatedAt'>) => Animal;
  updateAnimal: (id: string, updates: Partial<Animal>) => void;
  deleteAnimal: (id: string) => void;
  addWeightRecord: (animalId: string, weightLbs: number, date?: string) => void;

  // Medical CRUD
  addMedicalRecord: (record: Omit<MedicalRecord, 'id'>) => MedicalRecord;
  updateMedicalRecord: (id: string, updates: Partial<MedicalRecord>) => void;
  deleteMedicalRecord: (id: string) => void;
  endIsolation: (animalIdOrTag: string, returnPasture?: string) => void;

  // Harvest CRUD
  addHarvestYield: (data: Omit<HarvestYield, 'id'>) => HarvestYield;
  updateHarvestYield: (id: string, updates: Partial<HarvestYield>) => void;
  deleteHarvestYield: (id: string) => void;

  // Animal Harvest CRUD (Wool, Fleece, Fiber)
  addAnimalHarvest: (data: Omit<AnimalHarvest, 'id'>) => AnimalHarvest;
  updateAnimalHarvest: (id: string, updates: Partial<AnimalHarvest>) => void;
  deleteAnimalHarvest: (id: string) => void;
  getAnimalHarvestsForAnimal: (tagOrId: string) => AnimalHarvest[];
  exportAnimalHarvestCSV: () => string;

  // Breeding CRUD
  addBreedingRecord: (record: Omit<BreedingRecord, 'id'>) => BreedingRecord;
  updateBreedingRecord: (id: string, updates: Partial<BreedingRecord>) => void;
  deleteBreedingRecord: (id: string) => void;

  // Grazing Rotation CRUD
  addGrazingRotation: (rotation: Omit<GrazingRotation, 'id' | 'createdAt'>) => GrazingRotation;
  updateGrazingRotation: (id: string, updates: Partial<GrazingRotation>) => void;
  deleteGrazingRotation: (id: string) => void;
  addPasture: (pasture: Omit<Pasture, 'id'>) => Pasture;
  addLivestockGroup: (group: Omit<LivestockGroup, 'id'>) => LivestockGroup;
  quickMoveGroup: (groupId: string, toPastureId: string, durationDays?: number, notes?: string) => GrazingRotation;
  exportGrazingCSV: () => string;

  // Query helpers
  getProgenyForAnimal: (tagOrId: string) => Animal[];
  getParentsForAnimal: (animal: Animal) => { dam?: Animal; sire?: Animal };
  getPedigreeTree: (animal: Animal) => PedigreeNode;
  getMedicalRecordsForAnimal: (animalIdOrTag: string) => MedicalRecord[];
  getActiveWithdrawals: () => MedicalRecord[];
  getUpcomingMedicalTasks: () => MedicalRecord[];

  // Data management
  resetToDemoData: () => void;
  clearAllData: (options?: { keepPastures?: boolean; newFarmName?: string }) => Promise<void>;
  exportDataJSON: () => string;
  importDataJSON: (jsonStr: string) => boolean;
  exportLivestockCSV: () => string;
  exportHarvestCSV: () => string;
  exportMedicalCSV: () => string;

  // Customizable Farm Name & Logo Icon
  farmName: string;
  setFarmName: (name: string) => void;
  farmIcon: FarmIconData;
  setFarmIcon: (icon: FarmIconData) => void;

  // Summary
  summary: FarmSummary;
}

const FarmContext = createContext<FarmContextType | undefined>(undefined);

const STORAGE_KEYS = {
  FARM_NAME: 'agricore_farm_name_v1',
  FARM_ICON: 'agricore_farm_icon_v1',
  ANIMALS: 'agricore_animals_v2',
  MEDICAL: 'agricore_medical_v2',
  HARVESTS: 'agricore_harvests_v1',
  ANIMAL_HARVESTS: 'agricore_animal_harvests_v1',
  BREEDING: 'agricore_breeding_v2',
  FIELDS: 'agricore_fields_v1',
  PASTURES: 'agricore_pastures_v1',
  LIVESTOCK_GROUPS: 'agricore_groups_v1',
  GRAZING: 'agricore_grazing_v2',
  FIELD_NOTES: 'agricore_field_notes_v1',
  IS_CLEARED_FRESH: 'agricore_is_cleared_fresh_v1'
};

const STARTER_PASTURES: Pasture[] = [
  { 
    id: 'pasture-1', 
    name: 'Pasture 1 (North)', 
    acres: 25, 
    forageType: 'Pasture Grass & Clover', 
    targetRestDays: 28,
    waterSource: 'Automatic Trough' 
  },
  { 
    id: 'pasture-2', 
    name: 'Pasture 2 (South)', 
    acres: 20, 
    forageType: 'Mixed Meadow Forage', 
    targetRestDays: 28,
    waterSource: 'Automatic Trough' 
  }
];

const checkIsClearedFresh = (): boolean => {
  try {
    return localStorage.getItem(STORAGE_KEYS.IS_CLEARED_FRESH) === 'true';
  } catch {
    return false;
  }
};

export const FarmProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [syncState, setSyncState] = useState(() => syncManager.getStatus());

  useEffect(() => {
    return syncManager.subscribe((status) => {
      setSyncState(status);
    });
  }, []);

  const forceSync = async () => {
    await syncManager.flushQueue();
  };

  const syncStatus: SyncStatus = useMemo(() => ({
    ...syncState,
    forceSync,
    pendingQueue: syncManager.getPendingQueue()
  }), [syncState]);

  const [farmName, setFarmNameState] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FARM_NAME);
      return saved && saved.trim() ? saved.trim() : 'QK Farm';
    } catch {
      return 'QK Farm';
    }
  });

  const [farmIcon, setFarmIconState] = useState<FarmIconData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.FARM_ICON);
      return saved ? JSON.parse(saved) : { type: 'text', value: 'QK' };
    } catch {
      return { type: 'text', value: 'QK' };
    }
  });

  const setFarmName = (name: string) => {
    const trimmed = name.trim() || 'QK Farm';
    setFarmNameState(trimmed);
    localStorage.setItem(STORAGE_KEYS.FARM_NAME, trimmed);
    syncManager.enqueueMutation('farmSettings', 'general', 'set', { farmName: trimmed });
  };

  const setFarmIcon = (icon: FarmIconData) => {
    setFarmIconState(icon);
    localStorage.setItem(STORAGE_KEYS.FARM_ICON, JSON.stringify(icon));
    syncManager.enqueueMutation('farmSettings', 'icon', 'set', icon);
  };

  useEffect(() => {
    updateDynamicFavicon(farmName, farmIcon);
  }, [farmName, farmIcon]);

  const [fieldNotes, setFieldNotes] = useState<FieldNote[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.FIELD_NOTES);
      if (saved) return JSON.parse(saved);
      return isCleared ? [] : INITIAL_FIELD_NOTES;
    } catch {
      return checkIsClearedFresh() ? [] : INITIAL_FIELD_NOTES;
    }
  });

  const [animals, setAnimals] = useState<Animal[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.ANIMALS);
      if (saved) return JSON.parse(saved);
      return isCleared ? [] : INITIAL_ANIMALS;
    } catch {
      return checkIsClearedFresh() ? [] : INITIAL_ANIMALS;
    }
  });

  const [medicalRecords, setMedicalRecords] = useState<MedicalRecord[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.MEDICAL);
      if (saved) return JSON.parse(saved);
      return isCleared ? [] : INITIAL_MEDICAL_RECORDS;
    } catch {
      return checkIsClearedFresh() ? [] : INITIAL_MEDICAL_RECORDS;
    }
  });

  const [harvestYields, setHarvestYields] = useState<HarvestYield[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.HARVESTS);
      if (saved) return JSON.parse(saved);
      return isCleared ? [] : INITIAL_HARVEST_YIELDS;
    } catch {
      return checkIsClearedFresh() ? [] : INITIAL_HARVEST_YIELDS;
    }
  });

  const [animalHarvests, setAnimalHarvests] = useState<AnimalHarvest[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.ANIMAL_HARVESTS);
      if (saved) return JSON.parse(saved);
      return isCleared ? [] : INITIAL_ANIMAL_HARVESTS;
    } catch {
      return checkIsClearedFresh() ? [] : INITIAL_ANIMAL_HARVESTS;
    }
  });

  const [breedingRecords, setBreedingRecords] = useState<BreedingRecord[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.BREEDING);
      if (saved) return JSON.parse(saved);
      return isCleared ? [] : INITIAL_BREEDING_RECORDS;
    } catch {
      return checkIsClearedFresh() ? [] : INITIAL_BREEDING_RECORDS;
    }
  });

  const [fields, setFields] = useState<FieldPlot[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.FIELDS);
      if (saved) return JSON.parse(saved);
      return isCleared ? [] : INITIAL_FIELDS;
    } catch {
      return checkIsClearedFresh() ? [] : INITIAL_FIELDS;
    }
  });

  const [pastures, setPastures] = useState<Pasture[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.PASTURES);
      if (saved) return JSON.parse(saved);
      return isCleared ? STARTER_PASTURES : INITIAL_PASTURES;
    } catch {
      return checkIsClearedFresh() ? STARTER_PASTURES : INITIAL_PASTURES;
    }
  });

  const [livestockGroups, setLivestockGroups] = useState<LivestockGroup[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.LIVESTOCK_GROUPS);
      if (saved) return JSON.parse(saved);
      return isCleared ? [] : INITIAL_LIVESTOCK_GROUPS;
    } catch {
      return checkIsClearedFresh() ? [] : INITIAL_LIVESTOCK_GROUPS;
    }
  });

  const [grazingRotations, setGrazingRotations] = useState<GrazingRotation[]>(() => {
    try {
      const isCleared = checkIsClearedFresh();
      const saved = localStorage.getItem(STORAGE_KEYS.GRAZING);
      if (saved) return JSON.parse(saved);
      return isCleared ? [] : INITIAL_GRAZING_ROTATIONS;
    } catch {
      return checkIsClearedFresh() ? [] : INITIAL_GRAZING_ROTATIONS;
    }
  });

  // Firestore Real-Time Synchronization with metadata tracking
  useEffect(() => {
    const unsubAnimals = onSnapshot(
      collection(db, 'animals'),
      { includeMetadataChanges: true },
      (snapshot) => {
        if (!snapshot.empty) {
          const remoteAnimals: Animal[] = [];
          snapshot.forEach((docSnap) => {
            remoteAnimals.push({ id: docSnap.id, ...docSnap.data() } as Animal);
          });
          setAnimals(remoteAnimals);
        } else if (checkIsClearedFresh()) {
          setAnimals([]);
        }
      },
      (error) => {
        console.warn('Firestore animal sync status:', error.message);
      }
    );

    const unsubMedical = onSnapshot(
      collection(db, 'medicalRecords'),
      { includeMetadataChanges: true },
      (snapshot) => {
        if (!snapshot.empty) {
          const remoteMed: MedicalRecord[] = [];
          snapshot.forEach((docSnap) => {
            remoteMed.push({ id: docSnap.id, ...docSnap.data() } as MedicalRecord);
          });
          setMedicalRecords(remoteMed);
        } else if (checkIsClearedFresh()) {
          setMedicalRecords([]);
        }
      },
      (error) => {
        console.warn('Firestore medical sync status:', error.message);
      }
    );

    const unsubHarvest = onSnapshot(
      collection(db, 'harvests'),
      { includeMetadataChanges: true },
      (snapshot) => {
        if (!snapshot.empty) {
          const remoteH: HarvestYield[] = [];
          snapshot.forEach((docSnap) => {
            remoteH.push({ id: docSnap.id, ...docSnap.data() } as HarvestYield);
          });
          setHarvestYields(remoteH);
        } else if (checkIsClearedFresh()) {
          setHarvestYields([]);
        }
      },
      (error) => {
        console.warn('Firestore harvest sync status:', error.message);
      }
    );

    const unsubNotes = onSnapshot(
      collection(db, 'fieldNotes'),
      { includeMetadataChanges: true },
      (snapshot) => {
        if (!snapshot.empty) {
          const remoteNotes: FieldNote[] = [];
          snapshot.forEach((docSnap) => {
            remoteNotes.push({ id: docSnap.id, ...docSnap.data() } as FieldNote);
          });
          setFieldNotes(remoteNotes);
        } else if (checkIsClearedFresh()) {
          setFieldNotes([]);
        }
      },
      (error) => {
        console.warn('Firestore field notes sync status:', error.message);
      }
    );

    return () => {
      unsubAnimals();
      unsubMedical();
      unsubHarvest();
      unsubNotes();
    };
  }, []);

  // Sync to local cache
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FIELD_NOTES, JSON.stringify(fieldNotes));
  }, [fieldNotes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ANIMALS, JSON.stringify(animals));
  }, [animals]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MEDICAL, JSON.stringify(medicalRecords));
  }, [medicalRecords]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.HARVESTS, JSON.stringify(harvestYields));
  }, [harvestYields]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ANIMAL_HARVESTS, JSON.stringify(animalHarvests));
  }, [animalHarvests]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BREEDING, JSON.stringify(breedingRecords));
  }, [breedingRecords]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.FIELDS, JSON.stringify(fields));
  }, [fields]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PASTURES, JSON.stringify(pastures));
  }, [pastures]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.LIVESTOCK_GROUPS, JSON.stringify(livestockGroups));
  }, [livestockGroups]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.GRAZING, JSON.stringify(grazingRotations));
  }, [grazingRotations]);

  // Field Notes CRUD
  const addFieldNote = (data: Omit<FieldNote, 'id' | 'createdAt' | 'status'>): FieldNote => {
    const now = new Date().toISOString();
    const newNote: FieldNote = {
      ...data,
      id: `fn-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      status: 'Pending',
      createdAt: now,
    };
    setFieldNotes(prev => [newNote, ...prev]);
    syncManager.enqueueMutation('fieldNotes', newNote.id, 'set', newNote);
    return newNote;
  };

  const updateFieldNote = (id: string, updates: Partial<FieldNote>) => {
    const now = new Date().toISOString();
    setFieldNotes(prev => prev.map(n => n.id === id ? { ...n, ...updates, updatedAt: now } : n));
    syncManager.enqueueMutation('fieldNotes', id, 'update', updates);
  };

  const deleteFieldNote = (id: string) => {
    setFieldNotes(prev => prev.filter(n => n.id !== id));
    syncManager.enqueueMutation('fieldNotes', id, 'delete');
  };

  const markNoteMigrated = (noteId: string, animalId: string, animalTag: string) => {
    updateFieldNote(noteId, {
      status: 'Migrated',
      migratedAnimalId: animalId,
      migratedAnimalTag: animalTag,
    });
  };

  // Animal CRUD
  const addAnimal = (animalData: Omit<Animal, 'id' | 'createdAt' | 'updatedAt'>): Animal => {
    const now = new Date().toISOString();
    const newAnimal: Animal = {
      ...animalData,
      id: `anim-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: now,
      updatedAt: now,
      weights: animalData.currentWeightLbs ? [
        {
          id: `w-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          weightLbs: animalData.currentWeightLbs
        }
      ] : []
    };
    setAnimals(prev => [newAnimal, ...prev]);
    syncManager.enqueueMutation('animals', newAnimal.id, 'set', newAnimal);
    return newAnimal;
  };

  const updateAnimal = (id: string, updates: Partial<Animal>) => {
    const now = new Date().toISOString();
    setAnimals(prev => prev.map(a => {
      if (a.id === id) {
        const updated = { ...a, ...updates, updatedAt: now };
        syncManager.enqueueMutation('animals', id, 'update', updated);
        return updated;
      }
      return a;
    }));
  };

  const deleteAnimal = (id: string) => {
    setAnimals(prev => prev.filter(a => a.id !== id));
    syncManager.enqueueMutation('animals', id, 'delete');
  };

  const addWeightRecord = (animalId: string, weightLbs: number, dateStr?: string) => {
    const date = dateStr || new Date().toISOString().split('T')[0];
    const newWeight = {
      id: `w-${Date.now()}`,
      date,
      weightLbs
    };
    setAnimals(prev => prev.map(a => {
      if (a.id === animalId) {
        const weights = a.weights ? [...a.weights, newWeight] : [newWeight];
        const updated = {
          ...a,
          currentWeightLbs: weightLbs,
          weights,
          updatedAt: new Date().toISOString()
        };
        syncManager.enqueueMutation('animals', a.id, 'update', updated);
        return updated;
      }
      return a;
    }));
  };

  // Medical CRUD
  const addMedicalRecord = (recordData: Omit<MedicalRecord, 'id'>): MedicalRecord => {
    const newRecord: MedicalRecord = {
      ...recordData,
      id: `med-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`
    };
    setMedicalRecords(prev => [newRecord, ...prev]);
    syncManager.enqueueMutation('medicalRecords', newRecord.id, 'set', newRecord);

    if (recordData.moveToIsolation && recordData.isolationLocation) {
      setAnimals(prev => prev.map(a => {
        if (a.id === recordData.animalId || a.tagNumber === recordData.animalTag) {
          const updatedAnimal = {
            ...a,
            status: 'Quarantined' as const,
            pasture: recordData.isolationLocation || a.pasture,
            notes: a.notes 
              ? `${a.notes} | Isolated in ${recordData.isolationLocation} (${recordData.estimatedIsolationDays || 7}d)` 
              : `Isolated in ${recordData.isolationLocation} (${recordData.estimatedIsolationDays || 7}d)`,
            updatedAt: new Date().toISOString()
          };
          syncManager.enqueueMutation('animals', a.id, 'update', updatedAnimal);
          return updatedAnimal;
        }
        return a;
      }));
    }

    return newRecord;
  };

  const updateMedicalRecord = (id: string, updates: Partial<MedicalRecord>) => {
    setMedicalRecords(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
    syncManager.enqueueMutation('medicalRecords', id, 'update', updates);

    if (updates.moveToIsolation && updates.isolationLocation) {
      const targetMed = medicalRecords.find(m => m.id === id);
      if (targetMed) {
        setAnimals(prev => prev.map(a => {
          if (a.id === targetMed.animalId || a.tagNumber === targetMed.animalTag) {
            const updatedAnimal = {
              ...a,
              status: 'Quarantined' as const,
              pasture: updates.isolationLocation || a.pasture,
              updatedAt: new Date().toISOString()
            };
            syncManager.enqueueMutation('animals', a.id, 'update', updatedAnimal);
            return updatedAnimal;
          }
          return a;
        }));
      }
    }
  };

  const deleteMedicalRecord = (id: string) => {
    setMedicalRecords(prev => prev.filter(m => m.id !== id));
    syncManager.enqueueMutation('medicalRecords', id, 'delete');
  };

  const endIsolation = (animalIdOrTag: string, returnPasture: string = 'North Ridge Pasture') => {
    setAnimals(prev => prev.map(a => {
      if (a.id === animalIdOrTag || a.tagNumber === animalIdOrTag) {
        const updatedAnimal = {
          ...a,
          status: 'Active' as const,
          pasture: returnPasture,
          updatedAt: new Date().toISOString()
        };
        syncManager.enqueueMutation('animals', a.id, 'update', updatedAnimal);
        return updatedAnimal;
      }
      return a;
    }));

    setMedicalRecords(prev => prev.map(m => {
      if ((m.animalId === animalIdOrTag || m.animalTag === animalIdOrTag) && m.moveToIsolation) {
        const updatedMed = { ...m, resolved: true };
        syncManager.enqueueMutation('medicalRecords', m.id, 'update', updatedMed);
        return updatedMed;
      }
      return m;
    }));
  };

  // Harvest CRUD
  const addHarvestYield = (data: Omit<HarvestYield, 'id'>): HarvestYield => {
    const newYield: HarvestYield = {
      ...data,
      id: `h-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`
    };
    setHarvestYields(prev => [newYield, ...prev]);
    syncManager.enqueueMutation('harvests', newYield.id, 'set', newYield);
    return newYield;
  };

  const updateHarvestYield = (id: string, updates: Partial<HarvestYield>) => {
    setHarvestYields(prev => prev.map(h => h.id === id ? { ...h, ...updates } : h));
    syncManager.enqueueMutation('harvests', id, 'update', updates);
  };

  const deleteHarvestYield = (id: string) => {
    setHarvestYields(prev => prev.filter(h => h.id !== id));
    syncManager.enqueueMutation('harvests', id, 'delete');
  };

  // Animal Harvest (Wool, Fleece, Fiber) CRUD
  const addAnimalHarvest = (data: Omit<AnimalHarvest, 'id'>): AnimalHarvest => {
    const newAnimalHarvest: AnimalHarvest = {
      ...data,
      id: `ah-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`
    };
    setAnimalHarvests(prev => [newAnimalHarvest, ...prev]);
    syncManager.enqueueMutation('animalHarvests', newAnimalHarvest.id, 'set', newAnimalHarvest);
    return newAnimalHarvest;
  };

  const updateAnimalHarvest = (id: string, updates: Partial<AnimalHarvest>) => {
    setAnimalHarvests(prev => prev.map(ah => ah.id === id ? { ...ah, ...updates } : ah));
    syncManager.enqueueMutation('animalHarvests', id, 'update', updates);
  };

  const deleteAnimalHarvest = (id: string) => {
    setAnimalHarvests(prev => prev.filter(ah => ah.id !== id));
    syncManager.enqueueMutation('animalHarvests', id, 'delete');
  };

  const getAnimalHarvestsForAnimal = (tagOrId: string): AnimalHarvest[] => {
    const normalized = tagOrId.trim().toUpperCase();
    return animalHarvests.filter(ah => 
      ah.animalId === tagOrId || 
      ah.animalTag.toUpperCase() === normalized
    );
  };

  // Breeding CRUD
  const addBreedingRecord = (recordData: Omit<BreedingRecord, 'id'>): BreedingRecord => {
    const newRecord: BreedingRecord = {
      ...recordData,
      id: `brd-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`
    };
    setBreedingRecords(prev => [newRecord, ...prev]);
    syncManager.enqueueMutation('breedingRecords', newRecord.id, 'set', newRecord);
    return newRecord;
  };

  const updateBreedingRecord = (id: string, updates: Partial<BreedingRecord>) => {
    setBreedingRecords(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
    syncManager.enqueueMutation('breedingRecords', id, 'update', updates);
  };

  const deleteBreedingRecord = (id: string) => {
    setBreedingRecords(prev => prev.filter(b => b.id !== id));
    syncManager.enqueueMutation('breedingRecords', id, 'delete');
  };

  // Grazing Rotation CRUD
  const addGrazingRotation = (data: Omit<GrazingRotation, 'id' | 'createdAt'>): GrazingRotation => {
    const newRotation: GrazingRotation = {
      ...data,
      id: `rot-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      createdAt: new Date().toISOString()
    };
    setGrazingRotations(prev => [newRotation, ...prev]);
    syncManager.enqueueMutation('grazingRotations', newRotation.id, 'set', newRotation);

    if (newRotation.status === 'Active') {
      const group = livestockGroups.find(g => g.id === newRotation.groupId);
      if (group) {
        setAnimals(prev => prev.map(a => {
          if (group.animalIds && group.animalIds.includes(a.id)) {
            const updatedAnimal = { ...a, pasture: newRotation.pastureName, updatedAt: new Date().toISOString() };
            syncManager.enqueueMutation('animals', a.id, 'update', updatedAnimal);
            return updatedAnimal;
          }
          return a;
        }));
      }
    }

    return newRotation;
  };

  const updateGrazingRotation = (id: string, updates: Partial<GrazingRotation>) => {
    setGrazingRotations(prev => prev.map(r => r.id === id ? { ...r, ...updates } : r));
    syncManager.enqueueMutation('grazingRotations', id, 'update', updates);
  };

  const deleteGrazingRotation = (id: string) => {
    setGrazingRotations(prev => prev.filter(r => r.id !== id));
    syncManager.enqueueMutation('grazingRotations', id, 'delete');
  };

  const addPasture = (pastureData: Omit<Pasture, 'id'>): Pasture => {
    const newPasture: Pasture = {
      ...pastureData,
      id: `pas-${Date.now()}`
    };
    setPastures(prev => [...prev, newPasture]);
    syncManager.enqueueMutation('pastures', newPasture.id, 'set', newPasture);
    return newPasture;
  };

  const addLivestockGroup = (groupData: Omit<LivestockGroup, 'id'>): LivestockGroup => {
    const newGroup: LivestockGroup = {
      ...groupData,
      id: `grp-${Date.now()}`
    };
    setLivestockGroups(prev => [...prev, newGroup]);
    syncManager.enqueueMutation('livestockGroups', newGroup.id, 'set', newGroup);
    return newGroup;
  };

  const quickMoveGroup = (groupId: string, toPastureId: string, durationDays: number = 7, notes?: string): GrazingRotation => {
    const group = livestockGroups.find(g => g.id === groupId);
    const targetPasture = pastures.find(p => p.id === toPastureId);
    const today = new Date().toISOString().split('T')[0];

    const endDate = new Date();
    endDate.setDate(endDate.getDate() + durationDays);
    const endDateStr = endDate.toISOString().split('T')[0];

    setGrazingRotations(prev => prev.map(r => {
      if (r.groupId === groupId && r.status === 'Active') {
        const updated = { ...r, status: 'Completed' as const, endDate: today };
        syncManager.enqueueMutation('grazingRotations', r.id, 'update', updated);
        return updated;
      }
      return r;
    }));

    const newRotation: GrazingRotation = {
      id: `rot-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      pastureId: toPastureId,
      pastureName: targetPasture ? targetPasture.name : 'Assigned Pasture',
      groupId: groupId,
      groupName: group ? group.name : 'Livestock Group',
      species: group ? group.species : 'Cattle',
      headCount: group ? group.headCount : 1,
      startDate: today,
      endDate: endDateStr,
      status: 'Active',
      entryForageHeightInches: 10,
      exitForageHeightInches: 4,
      notes: notes || `Quick rotated to ${targetPasture?.name || 'pasture'} on ${today}`,
      createdAt: new Date().toISOString()
    };

    setGrazingRotations(prev => [newRotation, ...prev]);
    syncManager.enqueueMutation('grazingRotations', newRotation.id, 'set', newRotation);

    if (group && targetPasture) {
      setAnimals(prev => prev.map(a => {
        if (group.animalIds && group.animalIds.includes(a.id)) {
          const updatedAnimal = { ...a, pasture: targetPasture.name, updatedAt: new Date().toISOString() };
          syncManager.enqueueMutation('animals', a.id, 'update', updatedAnimal);
          return updatedAnimal;
        }
        return a;
      }));
    }

    return newRotation;
  };

  const exportGrazingCSV = (): string => {
    const headers = ['Rotation ID', 'Pasture', 'Livestock Group', 'Species', 'Head Count', 'Start Date', 'End Date', 'Status', 'Entry Height (in)', 'Exit Height (in)', 'Notes'];
    const rows = grazingRotations.map(r => [
      `"${r.id}"`,
      `"${r.pastureName}"`,
      `"${r.groupName}"`,
      `"${r.species}"`,
      r.headCount,
      `"${r.startDate}"`,
      `"${r.endDate}"`,
      `"${r.status}"`,
      r.entryForageHeightInches || '',
      r.exitForageHeightInches || '',
      `"${(r.notes || '').replace(/"/g, '""')}"`
    ].join(','));
    return [headers.join(','), ...rows].join('\n');
  };

  // Progeny and Lineage helpers
  const getProgenyForAnimal = (tagOrId: string): Animal[] => {
    const normalized = tagOrId.trim().toUpperCase();
    return animals.filter(a => {
      const matchDam = (a.damTag && a.damTag.toUpperCase() === normalized) || a.damId === tagOrId;
      const matchSire = (a.sireTag && a.sireTag.toUpperCase() === normalized) || a.sireId === tagOrId;
      return matchDam || matchSire;
    });
  };

  const getParentsForAnimal = (animal: Animal): { dam?: Animal; sire?: Animal } => {
    const dam = animals.find(a => 
      (animal.damId && a.id === animal.damId) || 
      (animal.damTag && a.tagNumber.toUpperCase() === animal.damTag.toUpperCase())
    );
    const sire = animals.find(a => 
      (animal.sireId && a.id === animal.sireId) || 
      (animal.sireTag && a.tagNumber.toUpperCase() === animal.sireTag.toUpperCase())
    );
    return { dam, sire };
  };

  const getPedigreeTree = (animal: Animal): PedigreeNode => {
    const { dam, sire } = getParentsForAnimal(animal);

    let damNode: PedigreeNode | undefined;
    if (dam) {
      const damParents = getParentsForAnimal(dam);
      damNode = {
        animal: dam,
        tag: dam.tagNumber,
        name: dam.name,
        breed: dam.breed,
        dam: damParents.dam ? {
          animal: damParents.dam,
          tag: damParents.dam.tagNumber,
          name: damParents.dam.name,
          breed: damParents.dam.breed
        } : (dam.damTag || animal.maternalGrandDam ? {
          animal: null,
          tag: dam.damTag || animal.maternalGrandDam || 'Unknown Granddam',
          breed: dam.breed
        } : undefined),
        sire: damParents.sire ? {
          animal: damParents.sire,
          tag: damParents.sire.tagNumber,
          name: damParents.sire.name,
          breed: damParents.sire.breed
        } : (dam.sireTag || animal.maternalGrandSire ? {
          animal: null,
          tag: dam.sireTag || animal.maternalGrandSire || 'Unknown Grandsire',
          breed: dam.breed
        } : undefined)
      };
    } else if (animal.damTag) {
      damNode = {
        animal: null,
        tag: animal.damTag,
        name: animal.damName,
        breed: animal.breed,
        dam: animal.maternalGrandDam ? { animal: null, tag: animal.maternalGrandDam } : undefined,
        sire: animal.maternalGrandSire ? { animal: null, tag: animal.maternalGrandSire } : undefined
      };
    }

    let sireNode: PedigreeNode | undefined;
    if (sire) {
      const sireParents = getParentsForAnimal(sire);
      sireNode = {
        animal: sire,
        tag: sire.tagNumber,
        name: sire.name,
        breed: sire.breed,
        dam: sireParents.dam ? {
          animal: sireParents.dam,
          tag: sireParents.dam.tagNumber,
          name: sireParents.dam.name,
          breed: sireParents.dam.breed
        } : (sire.damTag || animal.paternalGrandDam ? {
          animal: null,
          tag: sire.damTag || animal.paternalGrandDam || 'Unknown Granddam',
          breed: sire.breed
        } : undefined),
        sire: sireParents.sire ? {
          animal: sireParents.sire,
          tag: sireParents.sire.tagNumber,
          name: sireParents.sire.name,
          breed: sireParents.sire.breed
        } : (sire.sireTag || animal.paternalGrandSire ? {
          animal: null,
          tag: sire.sireTag || animal.paternalGrandSire || 'Unknown Grandsire',
          breed: sire.breed
        } : undefined)
      };
    } else if (animal.sireTag) {
      sireNode = {
        animal: null,
        tag: animal.sireTag,
        name: animal.sireName,
        breed: animal.breed,
        dam: animal.paternalGrandDam ? { animal: null, tag: animal.paternalGrandDam } : undefined,
        sire: animal.paternalGrandSire ? { animal: null, tag: animal.paternalGrandSire } : undefined
      };
    }

    return {
      animal,
      tag: animal.tagNumber,
      name: animal.name,
      breed: animal.breed,
      dam: damNode,
      sire: sireNode
    };
  };

  const getMedicalRecordsForAnimal = (animalIdOrTag: string): MedicalRecord[] => {
    const normalized = animalIdOrTag.trim().toUpperCase();
    return medicalRecords.filter(m => 
      m.animalId === animalIdOrTag || 
      m.animalTag.toUpperCase() === normalized
    );
  };

  const getActiveWithdrawals = (): MedicalRecord[] => {
    const today = new Date().toISOString().split('T')[0];
    return medicalRecords.filter(m => {
      if (!m.withdrawalEndDate || m.withdrawalDays <= 0) return false;
      return m.withdrawalEndDate >= today;
    });
  };

  const getUpcomingMedicalTasks = (): MedicalRecord[] => {
    return medicalRecords.filter(m => Boolean(m.nextDueDate));
  };

  // Reset & Backup tools
  const resetToDemoData = () => {
    localStorage.removeItem(STORAGE_KEYS.IS_CLEARED_FRESH);
    setAnimals(INITIAL_ANIMALS);
    setMedicalRecords(INITIAL_MEDICAL_RECORDS);
    setHarvestYields(INITIAL_HARVEST_YIELDS);
    setAnimalHarvests(INITIAL_ANIMAL_HARVESTS);
    setBreedingRecords(INITIAL_BREEDING_RECORDS);
    setFields(INITIAL_FIELDS);
    setPastures(INITIAL_PASTURES);
    setLivestockGroups(INITIAL_LIVESTOCK_GROUPS);
    setGrazingRotations(INITIAL_GRAZING_ROTATIONS);
    setFieldNotes(INITIAL_FIELD_NOTES);

    localStorage.removeItem(STORAGE_KEYS.ANIMALS);
    localStorage.removeItem(STORAGE_KEYS.MEDICAL);
    localStorage.removeItem(STORAGE_KEYS.HARVESTS);
    localStorage.removeItem(STORAGE_KEYS.ANIMAL_HARVESTS);
    localStorage.removeItem(STORAGE_KEYS.BREEDING);
    localStorage.removeItem(STORAGE_KEYS.FIELDS);
    localStorage.removeItem(STORAGE_KEYS.PASTURES);
    localStorage.removeItem(STORAGE_KEYS.LIVESTOCK_GROUPS);
    localStorage.removeItem(STORAGE_KEYS.GRAZING);
    localStorage.removeItem(STORAGE_KEYS.FIELD_NOTES);

    syncManager.clearQueue();
  };

  const clearAllData = async (options: { keepPastures?: boolean; newFarmName?: string } = {}) => {
    const keepPastures = options.keepPastures ?? true;

    // 1. Mark as freshly cleared
    localStorage.setItem(STORAGE_KEYS.IS_CLEARED_FRESH, 'true');

    // 2. Clear React state immediately
    setAnimals([]);
    setMedicalRecords([]);
    setHarvestYields([]);
    setAnimalHarvests([]);
    setBreedingRecords([]);
    setFieldNotes([]);
    setGrazingRotations([]);
    setLivestockGroups([]);
    if (!keepPastures) {
      setPastures([]);
      setFields([]);
    } else {
      setPastures(STARTER_PASTURES);
      setFields([]);
    }

    if (options.newFarmName && options.newFarmName.trim()) {
      setFarmName(options.newFarmName.trim());
    }

    // 3. Persist empty state in localStorage
    localStorage.setItem(STORAGE_KEYS.ANIMALS, '[]');
    localStorage.setItem(STORAGE_KEYS.MEDICAL, '[]');
    localStorage.setItem(STORAGE_KEYS.HARVESTS, '[]');
    localStorage.setItem(STORAGE_KEYS.ANIMAL_HARVESTS, '[]');
    localStorage.setItem(STORAGE_KEYS.BREEDING, '[]');
    localStorage.setItem(STORAGE_KEYS.FIELD_NOTES, '[]');
    localStorage.setItem(STORAGE_KEYS.GRAZING, '[]');
    localStorage.setItem(STORAGE_KEYS.LIVESTOCK_GROUPS, '[]');
    localStorage.setItem(STORAGE_KEYS.FIELDS, '[]');
    localStorage.setItem(STORAGE_KEYS.PASTURES, JSON.stringify(keepPastures ? STARTER_PASTURES : []));

    // 4. Clear pending sync mutations so demo items are not queued
    syncManager.clearQueue();

    // 5. Batch delete remote cloud documents in Firestore
    try {
      const collectionsToWipe = [
        'animals',
        'medicalRecords',
        'harvests',
        'animalHarvests',
        'breedingRecords',
        'fieldNotes',
        'grazing',
        'livestockGroups'
      ];

      for (const colName of collectionsToWipe) {
        try {
          const colRef = collection(db, colName);
          const snap = await getDocs(colRef);
          if (!snap.empty) {
            const batch = writeBatch(db);
            snap.forEach((d) => batch.delete(d.ref));
            await batch.commit();
          }
        } catch (colErr) {
          console.warn(`Firestore clear error for ${colName}:`, colErr);
        }
      }
    } catch (e) {
      console.warn('Firestore remote batch wipe error:', e);
    }
  };

  const exportDataJSON = (): string => {
    return JSON.stringify({
      version: '1.0',
      exportedAt: new Date().toISOString(),
      animals,
      medicalRecords,
      harvestYields,
      animalHarvests,
      breedingRecords,
      fields,
      pastures,
      livestockGroups,
      grazingRotations
    }, null, 2);
  };

  const importDataJSON = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (Array.isArray(parsed.animals)) {
        setAnimals(parsed.animals);
        parsed.animals.forEach((a: Animal) => syncManager.enqueueMutation('animals', a.id, 'set', a));
      }
      if (Array.isArray(parsed.medicalRecords)) {
        setMedicalRecords(parsed.medicalRecords);
        parsed.medicalRecords.forEach((m: MedicalRecord) => syncManager.enqueueMutation('medicalRecords', m.id, 'set', m));
      }
      if (Array.isArray(parsed.harvestYields)) {
        setHarvestYields(parsed.harvestYields);
        parsed.harvestYields.forEach((h: HarvestYield) => syncManager.enqueueMutation('harvests', h.id, 'set', h));
      }
      if (Array.isArray(parsed.animalHarvests)) {
        setAnimalHarvests(parsed.animalHarvests);
        parsed.animalHarvests.forEach((ah: AnimalHarvest) => syncManager.enqueueMutation('animalHarvests', ah.id, 'set', ah));
      }
      if (Array.isArray(parsed.breedingRecords)) {
        setBreedingRecords(parsed.breedingRecords);
        parsed.breedingRecords.forEach((b: BreedingRecord) => syncManager.enqueueMutation('breedingRecords', b.id, 'set', b));
      }
      if (Array.isArray(parsed.fields)) setFields(parsed.fields);
      if (Array.isArray(parsed.pastures)) setPastures(parsed.pastures);
      if (Array.isArray(parsed.livestockGroups)) setLivestockGroups(parsed.livestockGroups);
      if (Array.isArray(parsed.grazingRotations)) setGrazingRotations(parsed.grazingRotations);
      return true;
    } catch {
      return false;
    }
  };

  const exportLivestockCSV = (): string => {
    const headers = ['Tag Number', 'Name', 'Registration #', 'Horn Status', 'Breed', 'Species', 'Sex', 'DOB', 'Status', 'Pasture', 'Current Weight (lbs)', 'Sire Tag', 'Dam Tag', 'Progeny Count'];
    const rows = animals.map(a => {
      const progeny = getProgenyForAnimal(a.tagNumber);
      return [
        `"${a.tagNumber}"`,
        `"${a.name || ''}"`,
        `"${a.registrationNumber || ''}"`,
        `"${a.hornsDescription || ''}"`,
        `"${a.breed}"`,
        `"${a.species}"`,
        `"${a.sex}"`,
        `"${a.dateOfBirth}"`,
        `"${a.status}"`,
        `"${a.pasture || ''}"`,
        a.currentWeightLbs || '',
        `"${a.sireTag || ''}"`,
        `"${a.damTag || ''}"`,
        progeny.length
      ].join(',');
    });
    return [headers.join(','), ...rows].join('\n');
  };

  const exportHarvestCSV = (): string => {
    const headers = ['Date', 'Season', 'Crop', 'Variety', 'Field', 'Acres', 'Yield', 'Unit', 'Yield/Acre', 'Moisture %', 'Storage Location', 'Unit Price ($)', 'Total Value ($)'];
    const rows = harvestYields.map(h => [
      `"${h.date}"`,
      h.seasonYear,
      `"${h.cropName}"`,
      `"${h.cropVariety || ''}"`,
      `"${h.fieldName}"`,
      h.harvestedAcres,
      h.totalYield,
      `"${h.yieldUnit}"`,
      h.yieldPerAcre,
      h.moisturePercent ?? '',
      `"${h.storageLocation}"`,
      h.unitPrice ?? '',
      h.totalValue ?? ''
    ].join(','));
    return [headers.join(','), ...rows].join('\n');
  };

  const exportAnimalHarvestCSV = (): string => {
    const headers = ['Date', 'Season', 'Animal Tag', 'Animal Name', 'Harvest Type', 'Weight (lbs)', 'Quality', 'Color', 'Staple Length (in)', 'Micron (µ)', 'Storage Location', 'Price/lb ($)', 'Total Value ($)', 'Shearer/Operator', 'Notes'];
    const rows = animalHarvests.map(ah => [
      `"${ah.date}"`,
      ah.seasonYear,
      `"${ah.animalTag}"`,
      `"${ah.animalName || ''}"`,
      `"${ah.harvestType}"`,
      ah.weightLbs,
      `"${ah.quality}"`,
      `"${ah.color}"`,
      ah.stapleLengthInches ?? '',
      ah.micron ?? '',
      `"${ah.storageLocation}"`,
      ah.pricePerLb ?? '',
      ah.totalValue ?? '',
      `"${ah.shearerOrOperator || ''}"`,
      `"${ah.notes || ''}"`
    ].join(','));
    return [headers.join(','), ...rows].join('\n');
  };

  const exportMedicalCSV = (): string => {
    const headers = ['Date', 'Animal Tag', 'Type', 'Treatment/Medication', 'Dosage', 'Administered By', 'Withdrawal Days', 'Withdrawal End Date', 'Next Due Date', 'Cost ($)', 'Status'];
    const rows = medicalRecords.map(m => [
      `"${m.date}"`,
      `"${m.animalTag}"`,
      `"${m.type}"`,
      `"${m.title}"`,
      `"${m.dosage}"`,
      `"${m.administeredBy}"`,
      m.withdrawalDays,
      `"${m.withdrawalEndDate || ''}"`,
      `"${m.nextDueDate || ''}"`,
      m.cost ?? '',
      m.resolved ? 'Completed' : 'Active'
    ].join(','));
    return [headers.join(','), ...rows].join('\n');
  };

  // Aggregated summary stats
  const summary: FarmSummary = useMemo(() => {
    const speciesBreakdown: Record<Species, number> = {
      Cattle: 0,
      Sheep: 0,
      Goat: 0,
      Swine: 0,
      Equine: 0
    };

    let activeProgenyCount = 0;
    animals.forEach(a => {
      if (speciesBreakdown[a.species] !== undefined) {
        speciesBreakdown[a.species]++;
      }
      if (a.damTag || a.sireTag) {
        activeProgenyCount++;
      }
    });

    const activeWithdrawalCount = getActiveWithdrawals().length;
    const upcomingVaccinationsCount = getUpcomingMedicalTasks().length;

    let totalHarvestAcres = 0;
    let totalHarvestValue = 0;
    const cropYieldBreakdown: Record<string, { totalYield: number; unit: string; totalValue: number }> = {};

    harvestYields.forEach(h => {
      totalHarvestAcres += h.harvestedAcres;
      totalHarvestValue += (h.totalValue || 0);
      
      if (!cropYieldBreakdown[h.cropName]) {
        cropYieldBreakdown[h.cropName] = {
          totalYield: 0,
          unit: h.yieldUnit,
          totalValue: 0
        };
      }
      cropYieldBreakdown[h.cropName].totalYield += h.totalYield;
      cropYieldBreakdown[h.cropName].totalValue += (h.totalValue || 0);
    });

    let totalWoolWeightLbs = 0;
    let totalWoolValue = 0;
    animalHarvests.forEach(ah => {
      totalWoolWeightLbs += ah.weightLbs;
      totalWoolValue += (ah.totalValue || 0);
    });

    const activeGrazingRotationsCount = grazingRotations.filter(r => r.status === 'Active').length;
    const occupiedPasturesSet = new Set(
      grazingRotations.filter(r => r.status === 'Active').map(r => r.pastureId)
    );
    const occupiedPasturesCount = occupiedPasturesSet.size;

    return {
      totalAnimals: animals.length,
      speciesBreakdown,
      activeProgenyCount,
      activeWithdrawalCount,
      upcomingVaccinationsCount,
      totalHarvestAcres,
      totalHarvestValue,
      totalWoolWeightLbs,
      totalWoolValue,
      cropYieldBreakdown,
      activeGrazingRotationsCount,
      occupiedPasturesCount
    };
  }, [animals, medicalRecords, harvestYields, animalHarvests, grazingRotations]);

  return (
    <FarmContext.Provider value={{
      animals,
      medicalRecords,
      harvestYields,
      animalHarvests,
      breedingRecords,
      fields,
      pastures,
      livestockGroups,
      grazingRotations,
      fieldNotes,
      syncStatus,
      addFieldNote,
      updateFieldNote,
      deleteFieldNote,
      markNoteMigrated,
      addAnimal,
      updateAnimal,
      deleteAnimal,
      addWeightRecord,
      addMedicalRecord,
      updateMedicalRecord,
      deleteMedicalRecord,
      endIsolation,
      addHarvestYield,
      updateHarvestYield,
      deleteHarvestYield,
      addAnimalHarvest,
      updateAnimalHarvest,
      deleteAnimalHarvest,
      getAnimalHarvestsForAnimal,
      exportAnimalHarvestCSV,
      addBreedingRecord,
      updateBreedingRecord,
      deleteBreedingRecord,
      addGrazingRotation,
      updateGrazingRotation,
      deleteGrazingRotation,
      addPasture,
      addLivestockGroup,
      quickMoveGroup,
      exportGrazingCSV,
      getProgenyForAnimal,
      getParentsForAnimal,
      getPedigreeTree,
      getMedicalRecordsForAnimal,
      getActiveWithdrawals,
      getUpcomingMedicalTasks,
      resetToDemoData,
      clearAllData,
      exportDataJSON,
      importDataJSON,
      exportLivestockCSV,
      exportHarvestCSV,
      exportMedicalCSV,
      farmName,
      setFarmName,
      farmIcon,
      setFarmIcon,
      summary
    }}>
      {children}
    </FarmContext.Provider>
  );
};

export const useFarm = () => {
  const context = useContext(FarmContext);
  if (!context) {
    throw new Error('useFarm must be used within a FarmProvider');
  }
  return context;
};
