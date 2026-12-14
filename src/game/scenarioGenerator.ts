import { PASSENGER_TEMPLATES } from '../data/passengerTemplates';
import { EVENT_TEMPLATES } from '../data/eventTemplates';
import { isCasePackUnlockedForPlayer } from '../data/shopPacks';
import { getStoryCaseById, STORY_CASES } from '../data/storyCases';
import {
  ALL_FLOORS,
  CollectionProgress,
  FINAL_SHIFT_FLOOR,
  FloorStatus,
  GeneratedScenario,
  GameEvent,
  Mission,
  Passenger,
} from '../types/game';
import {
  generatePassengerClues,
  generatePublicStatement,
  generateQuestionResponses,
} from './clueGenerator';
import { generateEvents } from './eventGenerator';
import { generateMission } from './missionGenerator';
import { generatePassengers } from './passengerGenerator';
import { generateRunId, generateSeedString, SeededRandom } from './random';
import { validateScenario } from './scenarioValidator';

const MAX_GENERATION_ATTEMPTS = 20;

const SHAFT_CONFIGURATIONS: number[][] = [
  [0, 1, 2, 3], // 4 floors (B1-3F) - Quick shift
  [0, 1, 2, 3, 4], // 5 floors (B1-4F) - Mid-rise
  [0, 1, 2, 3, 4, 5], // 6 floors (B1-5F) - Standard hotel
  [0, 1, 2, 3, 4, 5, 6], // 7 floors (B1-6F) - High-rise tower
  [-1, 0, 1, 2, 3, 4, 5, 6], // 8 floors (B2-6F) - Deep basement to penthouse
];

function generateInitialFloorStatuses(
  rng: SeededRandom,
  activeFloors: number[]
): Record<number, FloorStatus> {
  const statuses: Record<number, FloorStatus> = {};
  for (const f of activeFloors) {
    statuses[f] = f === 0 ? 'POWER_NODE' : 'NORMAL';
  }

  // Pick candidate upper floors (>= 2) for anomalies & perks
  const upperFloors = rng.shuffle(activeFloors.filter((f) => f >= 2));
  if (upperFloors.length >= 1) {
    statuses[upperFloors[0]] = 'BLACKOUT';
  }
  if (upperFloors.length >= 2 && activeFloors.length >= 5) {
    statuses[upperFloors[1]] = 'SECURITY_CAM';
  }
  if (upperFloors.length >= 3 && activeFloors.length >= 6) {
    statuses[upperFloors[2]] = 'VIP_LOUNGE';
  }
  if (upperFloors.length >= 4 && activeFloors.length >= 7 && rng.next() < 0.6) {
    statuses[upperFloors[3]] = 'BLACKOUT';
  }

  return statuses;
}

function selectActiveCaseForRun(
  rng: SeededRandom,
  collection?: CollectionProgress
): string | null {
  const clearedSet = new Set(collection?.clearedCaseIds ?? []);
  const unresolvedUnlocked = STORY_CASES.filter(
    (c) => !clearedSet.has(c.caseId) && isCasePackUnlockedForPlayer(c.caseId, collection)
  );
  if (unresolvedUnlocked.length === 0) return null;

  // ~65% chance to feature 1 haunting Case in this run; ~35% chance for a clean ordinary-NPC shift!
  if (rng.next() < 0.35) return null;
  return rng.pick(unresolvedUnlocked).caseId;
}

export function buildSafeFallbackScenario(seed: string): GeneratedScenario {
  const rng = new SeededRandom(`${seed}-FALLBACK`);
  const activeFloors = [...ALL_FLOORS];
  const fallbackTemplates = PASSENGER_TEMPLATES.slice(0, 9);

  const passengers: Passenger[] = fallbackTemplates.map((tpl, idx) => {
    const mode = tpl.modes[0];
    const id = `pass_${idx + 1}_${tpl.templateId}`;
    const floorAppearing = idx < 2 ? 1 : idx === 2 ? 0 : idx < 5 ? 2 : idx < 7 ? 3 : 4;
    const requestedFloor: number =
      floorAppearing === 0
        ? 2
        : floorAppearing === 1
        ? 3
        : idx === 4
        ? 0
        : floorAppearing === 2
        ? 4
        : 5;
    const room =
      requestedFloor === 0 ? `B1-0${(idx % 4) + 1}` : `${requestedFloor}0${(idx % 4) + 1}`;
    const storyCase = tpl.caseId ? getStoryCaseById(tpl.caseId) : undefined;

    return {
      id,
      templateId: tpl.templateId,
      name: tpl.namePool[0],
      identifier: tpl.identifier,
      personality: tpl.personality,
      publicIdentity: tpl.publicIdentity,
      trueIdentity: mode.trueIdentity,
      characterRole: tpl.characterRole,
      caseId: tpl.caseId,
      storyFragmentIds: storyCase ? storyCase.fragments.map((f) => f.id) : undefined,
      floorAppearing,
      requestedFloor,
      visualDescription: tpl.visualDescription,
      normalBehavior: mode.normalBehavior,
      suspiciousBehavior: mode.suspiciousBehavior,
      portraitVariant: tpl.portraitVariant,
      publicStatement: generatePublicStatement(
        mode.publicStatementTemplate,
        requestedFloor,
        room
      ),
      isDangerous: mode.isDangerous,
      riskRating: mode.riskRating,
      revealedRisk: false,
      hiddenTraits: [...mode.hiddenTraits],
      correctHandling: mode.isDangerous ? 'reject' : 'admit',
      inspectionClues: generatePassengerClues(
        id,
        mode.clues,
        requestedFloor,
        room,
        rng
      ),
      inspectionIndex: 0,
      questionResponses: generateQuestionResponses(
        mode.questionResponses,
        requestedFloor,
        room
      ),
      currentQuestionIndex: 0,
      status: 'waiting',
      admitSafetyEffect: mode.admitSafetyEffect,
      rejectSafetyEffect: mode.rejectSafetyEffect,
      energyBonusOnAdmit: mode.energyBonusOnAdmit,
      energyBonusOnDeliver: mode.energyBonusOnDeliver,
      cabinTrait: mode.cabinTrait,
      cabinChaos: mode.cabinChaos,
      admitLogText: mode.admitLogText,
      rejectLogText: mode.rejectLogText,
    };
  });

  const fallbackEvents: GameEvent[] = EVENT_TEMPLATES.slice(0, 5).map(
    (tpl, idx) => ({
      id: `evt_fb_${idx + 1}_${tpl.templateId}`,
      templateId: tpl.templateId,
      title: tpl.title,
      subtitle: tpl.subtitle,
      description: tpl.description,
      triggerFloor: tpl.triggerConditions.floor,
      triggerConditions: { ...tpl.triggerConditions },
      choices: tpl.choices.map((c) => ({ ...c })),
      resolved: false,
      isCritical: tpl.isCritical,
      caseId: tpl.caseId,
    })
  );

  const mission: Mission = generateMission(
    passengers,
    rng,
    'STANDARD_SHIFT',
    activeFloors,
    FINAL_SHIFT_FLOOR
  );

  return {
    seed,
    runId: generateRunId(seed),
    activeFloors,
    finalShiftFloor: FINAL_SHIFT_FLOOR,
    activeCaseId: null,
    activeCaseTitle: null,
    activeCaseWishText: null,
    passengers,
    scheduledEvents: fallbackEvents,
    mission,
    floorStatuses: {
      0: 'POWER_NODE',
      1: 'NORMAL',
      2: 'BLACKOUT',
      3: 'SECURITY_CAM',
      4: 'NORMAL',
      5: 'NORMAL',
    },
    validationPassed: true,
    validationErrors: [],
    isFallback: true,
  };
}

export function generateScenario(
  customSeed?: string,
  collection?: CollectionProgress
): GeneratedScenario {
  const baseSeed =
    customSeed && customSeed.trim().length > 0
      ? customSeed.trim().toUpperCase()
      : generateSeedString();

  let lastErrors: string[] = [];

  for (let attempt = 0; attempt < MAX_GENERATION_ATTEMPTS; attempt++) {
    const attemptSeed = attempt === 0 ? baseSeed : `${baseSeed}#${attempt}`;
    const rng = new SeededRandom(attemptSeed);

    const activeFloors = [...rng.pick(SHAFT_CONFIGURATIONS)];
    const finalShiftFloor = Math.max(...activeFloors);
    const activeCaseId = selectActiveCaseForRun(rng, collection);
    const activeCase = activeCaseId ? getStoryCaseById(activeCaseId) : undefined;

    const passengers = generatePassengers(rng, collection, activeFloors, activeCaseId);
    const scheduledEvents = generateEvents(rng, activeFloors, activeCaseId);
    const mission = generateMission(passengers, rng, undefined, activeFloors, finalShiftFloor);
    const floorStatuses = generateInitialFloorStatuses(rng, activeFloors);

    const validation = validateScenario(
      passengers,
      scheduledEvents,
      mission,
      activeFloors
    );
    if (validation.valid) {
      return {
        seed: baseSeed,
        runId: generateRunId(baseSeed),
        activeFloors,
        finalShiftFloor,
        activeCaseId,
        activeCaseTitle: activeCase?.title ?? null,
        activeCaseWishText: activeCase?.fulfillGoalText ?? null,
        passengers,
        scheduledEvents,
        mission,
        floorStatuses,
        validationPassed: true,
        validationErrors: [],
        isFallback: false,
      };
    }

    lastErrors = validation.errors;
  }

  const fallback = buildSafeFallbackScenario(baseSeed);
  fallback.validationErrors = lastErrors;
  return fallback;
}
