export type GameStatus = 'MENU' | 'PLAYING' | 'WON' | 'LOST' | 'PAUSED';

export type ScreenMode = 'TITLE' | 'GAME' | 'SETTINGS' | 'CREDITS' | 'ARCHIVE';

export type LogEntryType =
  | 'SYSTEM'
  | 'PASSENGER'
  | 'WARNING'
  | 'INVESTIGATION'
  | 'DECISION'
  | 'EVENT'
  | 'CRITICAL'
  | 'LORE';

export interface LogEntry {
  id: string;
  sequence: number;
  timestamp: string;
  type: LogEntryType;
  text: string;
  details?: string;
}

export type ClueSource =
  | 'คำให้การ'
  | 'บันทึกโรงแรม'
  | 'กล้องวงจรปิด'
  | 'เซ็นเซอร์ลิฟต์'
  | 'สิ่งของในลิฟต์'
  | 'คำให้การพาดพิง';

export type EvidenceConfidence = 'ต่ำ' | 'ปานกลาง' | 'สูง';

export interface Clue {
  id: string;
  title: string;
  description: string;
  revealed: boolean;
  isSuspicious: boolean;
  source: ClueSource;
  confidence: EvidenceConfidence;
  linkedFact: string;
  relatedPassengerId: string;
  relatedEventId?: string;
}

export type PortraitVariant =
  | 'wet_suit'
  | 'flower_woman'
  | 'repairman'
  | 'doll_boy'
  | 'reporter'
  | 'business_man'
  | 'night_maid'
  | 'doctor'
  | 'security_guard'
  | 'old_lady'
  | 'bellboy'
  | 'pale_twin'
  | 'chef'
  | 'priest'
  | 'vip_actress'
  | 'janitor_b1'
  | 'bride_ghost'
  | 'inspector'
  // V0.4 Expansion
  | 'delivery_rider'
  | 'office_worker'
  | 'night_student'
  | 'gambler'
  | 'musician'
  | 'nurse'
  | 'concierge'
  | 'plumber'
  | 'photographer'
  | 'piano_ghost'
  | 'arson_ghost'
  | 'serial_tailor'
  | 'corrupt_manager'
  | 'mirror_girl'
  // V0.5 Expansion: 12 Ordinary & Chaos NPCs
  | 'night_chef'
  | 'private_eye'
  | 'drunk_vip'
  | 'funeral_photo'
  | 'street_vendor'
  | 'pickpocket'
  | 'volunteer_cop'
  | 'tarot_reader'
  | 'ghost_dj'
  | 'intern_student'
  | 'night_bartender'
  | 'elevator_stalker';

export type RiskLevel = 'ต่ำ' | 'ปานกลาง' | 'สูง' | 'อันตรายสูงสุด';

export type CabinTrait = 'PROTECTOR' | 'VIP' | 'HAUNTED' | 'ENGINEER';

export type CabinChaosType =
  | 'NONE'
  | 'THIEF'
  | 'TROUBLEMAKER'
  | 'SOLO_KILLER'
  | 'BOSS_GHOST';

export type FloorStatus =
  | 'NORMAL'
  | 'BLACKOUT'
  | 'COMPROMISED'
  | 'POWER_NODE'
  | 'SECURITY_CAM'
  | 'VIP_LOUNGE';

export type CharacterRole =
  | 'ORDINARY_NPC'
  | 'CASE_GHOST'
  | 'CASE_CULPRIT'
  | 'CASE_WITNESS';

export type StoryCategory =
  | 'โศกนาฏกรรม'
  | 'อาชญากรรม'
  | 'วิญญาณอาฆาต'
  | 'คดีปริศนา';

export type EvidenceKind = 'ITEM' | 'TESTIMONY';

export interface StoryFragment {
  id: string;
  title: string;
  content: string;
  sourceHint: string;
}

export interface StoryCaseDefinition {
  caseId: string;
  caseCode: string;
  title: string;
  category: StoryCategory;
  packId?: string;
  victimOrGhostName: string;
  culpritName: string;
  culpritRoleNote: string;
  inspirationNote: string;
  shortTeaser: string;
  fulfillGoalText: string;
  fullResolutionSummary: string;
  liberationEpilogue: string;
  linkedPassengerTemplateIds: string[];
  retiredTemplateIdsOnClear: string[];
  linkedEventTemplateIds: string[];
  fragments: StoryFragment[];
}

export interface ShopPackDefinition {
  packId: string;
  title: string;
  subtitle: string;
  description: string;
  priceCredits: number;
  unlockedCaseIds: string[];
  unlockedTemplateIds: string[];
  highlightNames: string[];
}

export interface CollectionProgress {
  unlockedFragmentIds: string[];
  clearedCaseIds: string[];
  encounteredTemplateIds: string[];
  totalRunsCompleted: number;
  hotelCredits: number;
  purchasedPackIds: string[];
}

export interface LoreUnlockNotice {
  id: string;
  caseId: string;
  caseCode: string;
  caseTitle: string;
  fragmentTitle?: string;
  evidenceTitle?: string;
  evidenceKind?: EvidenceKind;
  isCaseCleared: boolean;
  epilogue?: string;
}

export interface Passenger {
  id: string;
  templateId: string;
  name: string;
  identifier: string;
  personality: string;
  publicIdentity: string;
  trueIdentity: string;
  characterRole?: CharacterRole;
  caseId?: string;
  storyFragmentIds?: string[];
  lootEvidenceId?: string;
  secondaryLootEvidenceId?: string;
  testimonyEvidenceId?: string;
  floorAppearing: number;
  requestedFloor: number;
  visualDescription: string;
  normalBehavior: string;
  suspiciousBehavior: string;
  portraitVariant: PortraitVariant;
  publicStatement: string;
  isDangerous: boolean;
  riskRating: RiskLevel;
  revealedRisk: boolean;
  hiddenTraits: string[];
  correctHandling: 'admit' | 'reject';
  inspectionClues: Clue[];
  inspectionIndex: number;
  questionResponses: string[];
  currentQuestionIndex: number;
  status: 'waiting' | 'admitted' | 'rejected' | 'delivered' | 'eliminated';
  admitSafetyEffect: number;
  rejectSafetyEffect: number;
  energyBonusOnAdmit?: number;
  energyBonusOnDeliver?: number;
  cabinTrait?: CabinTrait;
  cabinChaos?: CabinChaosType;
  admitLogText: string;
  rejectLogText: string;
  isMissionTarget?: boolean;
}

export interface EventChoice {
  text: string;
  energyCost: number;
  safetyEffect: number;
  resultLog: string;
  revealsClueText?: string;
  triggersFailureIfIgnored?: boolean;
}

export interface EventTriggerCondition {
  floor?: number;
  minTurn?: number;
  minPassengersInCabin?: number;
  maxEnergy?: number;
  maxSafety?: number;
  requireDangerousInCabin?: boolean;
}

export interface GameEvent {
  id: string;
  templateId: string;
  title: string;
  subtitle: string;
  description: string;
  triggerFloor?: number;
  triggerConditions?: EventTriggerCondition;
  choices: EventChoice[];
  resolved: boolean;
  isCritical?: boolean;
  relatedClueText?: string;
  followUpText?: string;
  incompatibleWith?: string[];
  caseId?: string;
  evidenceId?: string;
}

export type MissionType =
  | 'STANDARD_SHIFT'
  | 'SECURITY_PROTOCOL'
  | 'POWER_CONSERVATION'
  | 'PASSENGER_RESCUE'
  | 'INVESTIGATION';

export interface Mission {
  id: string;
  type: MissionType;
  title: string;
  description: string;
  primaryObjectiveText: string;
  optionalObjectiveText: string;
  optionalCompleted: boolean;
  failureConditionsText: string;
  completionConditionsText: string;
  rewardScore: number;
  targetPassengerId?: string;
  targetPassengerName?: string;
  requiredCluesCount?: number;
  minEnergyOnFinish?: number;
  maxDangerousAllowed?: number;
  requiredDeliveries?: number;
}

export interface FloorData {
  floorNumber: number;
  shortLabel: string;
  nameEn: string;
  nameTh: string;
  description: string;
  atmosphere: string;
  objective: string;
}

export interface GameSettings {
  textSpeed: 'slow' | 'normal' | 'fast';
  soundEnabled: boolean;
  soundVolume: number;
  textSize: 'small' | 'medium' | 'large';
}

export interface GameStats {
  totalInspected: number;
  totalQuestioned: number;
  admittedCount: number;
  rejectedCount: number;
  deliveredCount: number;
  dangerousAdmitted: number;
  innocentRejected: number;
  incorrectDecisions: number;
  cluesDiscovered: number;
  floorsTraveled: number;
  eventsResolved: number;
  startTime: number;
}

export type PerformanceGrade = 'S' | 'A' | 'B' | 'C' | 'D';

export interface ScoreBreakdown {
  missionCompletion: number;
  passengerHandling: number;
  cluesDiscovered: number;
  optionalObjective: number;
  safetyBonus: number;
  energyBonus: number;
  penalties: number;
  totalScore: number;
  grade: PerformanceGrade;
}

export interface GeneratedScenario {
  seed: string;
  runId: string;
  activeFloors: number[];
  finalShiftFloor: number;
  activeCaseId: string | null;
  activeCaseTitle: string | null;
  activeCaseWishText: string | null;
  passengers: Passenger[];
  scheduledEvents: GameEvent[];
  mission: Mission;
  floorStatuses: Record<number, FloorStatus>;
  validationPassed: boolean;
  validationErrors: string[];
  isFallback: boolean;
}

export interface GameState {
  version: number;
  seed: string;
  runId: string;
  gameStatus: GameStatus;
  currentScreen: ScreenMode;
  activeFloors: number[];
  finalShiftFloor: number;
  currentFloor: number;
  selectedFloor: number;
  energy: number;
  safety: number;
  elevatorCapacity: number;
  passengersInCabin: Passenger[];
  passengers: Passenger[];
  currentPassengerId: string | null;
  investigationLog: LogEntry[];
  completedFloors: number[];
  floorStatuses: Record<number, FloorStatus>;
  b1GeneratorUsed: boolean;
  soulBellUsed: boolean;
  earnedCredits: number;
  activeCaseId: string | null;
  activeCaseTitle: string | null;
  activeCaseWishText: string | null;
  activeCaseResolved: boolean;
  scheduledEvents: GameEvent[];
  resolvedEventIds: string[];
  currentEvent: GameEvent | null;
  mission: Mission;
  discoveredClueIds: string[];
  handledPassengerIds: string[];
  majorIncidents: string[];
  turnCount: number;
  shiftProgress: { current: number; total: number };
  stats: GameStats;
  scoreBreakdown: ScoreBreakdown | null;
  endingReason: string | null;
  criticalDecisionCause: string | null;
  endingRank: PerformanceGrade | 'F' | null;
  settings: GameSettings;
  isDoorOpen: boolean;
  isMoving: boolean;
  isFallbackScenario?: boolean;
  recentLoreNotice?: LoreUnlockNotice | null;
}

export const ALL_FLOORS = [0, 1, 2, 3, 4, 5] as const;
export const FULL_FLOOR_RANGE = [-1, 0, 1, 2, 3, 4, 5, 6] as const;
export const FLOOR_MIN = -1;
export const FLOOR_MAX = 6;
export const FINAL_SHIFT_FLOOR = 5;

export const CURRENT_SAVE_VERSION = 6;
export const INITIAL_ENERGY = 100;
export const INITIAL_SAFETY = 100;
export const MAX_CAPACITY = 4;

export const ENERGY_COSTS = {
  INSPECT: 10,
  QUESTION: 5,
  TRAVEL_PER_FLOOR: 3,
  EMERGENCY_SYSTEM: 15,
  B1_GENERATOR_GAIN: 25,
} as const;

export const SAFETY_THRESHOLDS = {
  WARNING: 30,
  CRITICAL: 15,
} as const;

export const ENERGY_THRESHOLDS = {
  WARNING: 25,
  CRITICAL: 10,
} as const;
