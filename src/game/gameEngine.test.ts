import test from 'node:test';
import assert from 'node:assert/strict';
import {
  activateB1Generator,
  createInitialState,
  ringSoulBell,
  travelToFloor,
  useEmergencySystem,
  evaluateGameState,
} from './gameEngine';
import {
  clampResource,
  deductEnergy,
  applySafetyDelta,
  canAfford,
} from './resourceSystem';
import {
  inspectPassenger,
  questionPassenger,
  getCurrentPassenger,
} from './passengerSystem';
import { generateScenario } from './scenarioGenerator';
import { validateScenario } from './scenarioValidator';
import { isEventConditionMet } from './eventGenerator';
import { calculateScore } from './scoringSystem';
import { loadGameFromStorage, saveGameToStorage } from '../hooks/useSave';
import { PACK_ONLY_CASE_IDS, PACK_ONLY_TEMPLATE_IDS } from '../data/shopPacks';
import { STORY_CASES } from '../data/storyCases';
import {
  buyShopPack,
  getRetiredTemplateIds,
  resolveCaseInShift,
} from '../hooks/useCollection';
import {
  CollectionProgress,
  ENERGY_COSTS,
  GameEvent,
  GameState,
} from '../types/game';

function createMockStorage(initial: Record<string, string> = {}) {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (k: string) => (store.has(k) ? store.get(k)! : null),
    setItem: (k: string, v: string) => {
      store.set(k, v);
    },
    removeItem: (k: string) => {
      store.delete(k);
    },
  };
}

test('1. New runs generate different seeds', () => {
  const s1 = createInitialState(true);
  const s2 = createInitialState(true);
  assert.ok(s1.seed.length > 0);
  assert.ok(s2.seed.length > 0);
  assert.notEqual(s1.seed, s2.seed);
});

test('2 & 12. Same seed reconstructs identical scenario (Replay Same Seed)', () => {
  const s1 = generateScenario('TEST-SEED-404');
  const s2 = generateScenario('TEST-SEED-404');

  assert.equal(s1.seed, s2.seed);
  assert.equal(s1.runId, s2.runId);
  assert.equal(s1.mission.type, s2.mission.type);
  assert.equal(s1.mission.title, s2.mission.title);
  assert.equal(s1.passengers.length, s2.passengers.length);
  assert.deepEqual(s1.floorStatuses, s2.floorStatuses);
  assert.deepEqual(
    s1.passengers.map((p) => ({
      id: p.id,
      name: p.name,
      isDangerous: p.isDangerous,
      floorAppearing: p.floorAppearing,
      requestedFloor: p.requestedFloor,
    })),
    s2.passengers.map((p) => ({
      id: p.id,
      name: p.name,
      isDangerous: p.isDangerous,
      floorAppearing: p.floorAppearing,
      requestedFloor: p.requestedFloor,
    }))
  );
  assert.deepEqual(
    s1.scheduledEvents.map((e) => e.templateId),
    s2.scheduledEvents.map((e) => e.templateId)
  );
});

test('3. Different seeds generate different passenger combinations, missions, and shaft sizes across 6-11 passengers', () => {
  const combinations = new Set<string>();
  const missionTypes = new Set<string>();
  const appearedVariants = new Set<string>();
  const shaftSizes = new Set<number>();

  for (let i = 0; i < 30; i++) {
    const sc = generateScenario(`DIFF-SEED-${i}`);
    assert.ok(sc.passengers.length >= 6 && sc.passengers.length <= 11);
    shaftSizes.add(sc.activeFloors.length);
    combinations.add(sc.passengers.map((p) => `${p.templateId}:${p.isDangerous}`).join(','));
    missionTypes.add(sc.mission.type);
    sc.passengers.forEach((p) => appearedVariants.add(p.portraitVariant));
  }
  assert.ok(combinations.size > 15, `Expected diverse passenger combinations, got ${combinations.size}`);
  assert.ok(missionTypes.size >= 4, `Expected diverse mission types, got ${missionTypes.size}`);
  assert.ok(appearedVariants.size >= 12, `Expected diverse character variants, got ${appearedVariants.size}`);
  assert.ok(shaftSizes.size >= 3, `Expected variable shaft sizes (4-8 floors), got ${[...shaftSizes].join(',')}`);
});

test('4. ScenarioValidator rejects impossible scenarios', () => {
  const base = generateScenario('VALID-BASE-1');

  // Empty passengers
  const rEmpty = validateScenario([], base.scheduledEvents, base.mission);
  assert.equal(rEmpty.valid, false);

  // Duplicate templateId
  const dupPassengers = [...base.passengers];
  dupPassengers[1] = { ...dupPassengers[0], id: 'dup_2' };
  const rDup = validateScenario(dupPassengers, base.scheduledEvents, base.mission);
  assert.equal(rDup.valid, false);

  // Same appearing and destination floor
  const badDest = base.passengers.map((p, i) =>
    i === 0 ? { ...p, requestedFloor: p.floorAppearing } : p
  );
  const rBadDest = validateScenario(badDest, base.scheduledEvents, base.mission);
  assert.equal(rBadDest.valid, false);

  // Mutually incompatible events
  const evtA: GameEvent = {
    ...base.scheduledEvents[0],
    templateId: 'THE_FLICKERING_LIGHT',
    incompatibleWith: ['POWER_FAILURE'],
  };
  const evtB: GameEvent = {
    ...base.scheduledEvents[1],
    templateId: 'POWER_FAILURE',
    incompatibleWith: ['THE_FLICKERING_LIGHT'],
  };
  const rConflict = validateScenario(
    base.passengers,
    [evtA, evtB, base.scheduledEvents[2], base.scheduledEvents[3]],
    base.mission
  );
  assert.equal(rConflict.valid, false);
});

test('5. Critical dangerous passengers always have discoverable suspicious clues', () => {
  for (let i = 0; i < 50; i++) {
    const sc = generateScenario(`CLUE-CHECK-${i}`);
    const dangerous = sc.passengers.filter((p) => p.isDangerous);
    assert.ok(dangerous.length >= 2);
    for (const p of dangerous) {
      assert.ok(p.inspectionClues.length >= 2);
      assert.ok(p.inspectionClues.some((c) => c.isSuspicious));
    }
  }
});

test('6. Events respect their trigger conditions', () => {
  const state = createInitialState(true, 'EVT-TEST-1');
  const evtFloor4Only: GameEvent = {
    id: 'e_f4',
    templateId: 'TEST_F4',
    title: 'F4',
    subtitle: 'F4',
    description: 'F4',
    triggerConditions: { floor: 4, minTurn: 5 },
    choices: [],
    resolved: false,
  };

  assert.equal(isEventConditionMet(evtFloor4Only, state, 1), false);
  assert.equal(isEventConditionMet(evtFloor4Only, state, 4), false); // turnCount is 3 < 5

  const laterState: GameState = { ...state, turnCount: 6 };
  assert.equal(isEventConditionMet(evtFloor4Only, laterState, 4), true);
  assert.equal(isEventConditionMet(evtFloor4Only, laterState, 3), false);

  const resolvedEvt = { ...evtFloor4Only, resolved: true };
  assert.equal(isEventConditionMet(resolvedEvt, laterState, 4), false);
});

test('7 & 8. Energy and safety calculations are clamped and accurate', () => {
  assert.equal(clampResource(125), 100);
  assert.equal(clampResource(-10), 0);
  assert.equal(deductEnergy(100, 10), 90);
  assert.equal(applySafetyDelta(80, -25), 55);
  assert.equal(canAfford(10, 10), true);
  assert.equal(canAfford(9, 10), false);

  let state = createInitialState(true, 'RES-CALC-1');
  const startE = state.energy;
  state = inspectPassenger(state);
  assert.equal(state.energy, startE - ENERGY_COSTS.INSPECT);

  state = questionPassenger(state);
  assert.equal(state.energy, startE - ENERGY_COSTS.INSPECT - ENERGY_COSTS.QUESTION);

  state.safety = 60;
  state = useEmergencySystem(state);
  assert.equal(state.safety, 75);
});

test('9. Win conditions do NOT trigger merely by reaching finalShiftFloor and evaluate dynamic shaft mission accurately', () => {
  let state = createInitialState(true, 'WIN-CHECK-1');
  // Merely traveling to finalShiftFloor without processing passengers or visiting all activeFloors MUST NOT win
  state = travelToFloor(state, state.finalShiftFloor);
  assert.notEqual(state.gameStatus, 'WON');

  // Now simulate completing all activeFloors cleanly
  state.currentEvent = null;
  state.completedFloors = [...state.activeFloors];
  state.currentFloor = state.finalShiftFloor;
  state.passengersInCabin = [];
  state.energy = 50;
  state.safety = 80;
  state.passengers = state.passengers.map((p) => ({
    ...p,
    status: p.isDangerous ? ('rejected' as const) : ('delivered' as const),
  }));
  state.discoveredClueIds = state.passengers.flatMap((p) =>
    p.inspectionClues.map((c) => c.id)
  );
  state.stats.deliveredCount = state.passengers.filter((p) => !p.isDangerous).length;
  state.stats.dangerousAdmitted = 0;

  state = evaluateGameState(state);
  assert.equal(state.gameStatus, 'WON');
  assert.ok(state.scoreBreakdown);
  assert.ok(state.scoreBreakdown!.totalScore > 400);
});

test('10. Loss conditions evaluate correctly for safety=0, energy=0, and mission breaches', () => {
  // Safety = 0
  let s1 = createInitialState(true, 'LOSS-1');
  s1.safety = 0;
  s1 = evaluateGameState(s1);
  assert.equal(s1.gameStatus, 'LOST');

  // Energy = 0
  let s2 = createInitialState(true, 'LOSS-2');
  s2.energy = 0;
  s2 = evaluateGameState(s2);
  assert.equal(s2.gameStatus, 'LOST');

  // PASSENGER_RESCUE: rejecting target fails mission
  let s3 = createInitialState(true, 'LOSS-3');
  const innocent = s3.passengers.find((p) => !p.isDangerous)!;
  s3.mission = {
    ...s3.mission,
    type: 'PASSENGER_RESCUE',
    targetPassengerId: innocent.id,
    targetPassengerName: innocent.name,
  };
  s3.passengers = s3.passengers.map((p) =>
    p.id === innocent.id ? { ...p, status: 'rejected' as const } : p
  );
  s3 = evaluateGameState(s3);
  assert.equal(s3.gameStatus, 'LOST');
});

test('11. Play Again generates a completely new run state and seed', () => {
  const run1 = createInitialState(true);
  const run2 = createInitialState(true);
  assert.notEqual(run1.seed, run2.seed);
  assert.notEqual(run1.runId, run2.runId);
  assert.equal(run2.turnCount, 3);
  assert.equal(run2.energy, 100);
});

test('13 & 14. Save/load preserves V4 state and safely archives legacy V1/V2/V3 saves', () => {
  const state = createInitialState(true, 'SAVE-PRESERVE-99');
  const modified = inspectPassenger(state);

  const mockStore = createMockStorage();
  assert.equal(saveGameToStorage(modified, mockStore), true);

  const loaded = loadGameFromStorage(mockStore);
  assert.ok(loaded.state);
  assert.equal(loaded.state!.seed, 'SAVE-PRESERVE-99');
  assert.equal(loaded.state!.energy, 90);
  assert.equal(loaded.state!.passengers.length, modified.passengers.length);
  assert.equal(loaded.state!.mission.id, modified.mission.id);
  assert.deepEqual(loaded.state!.floorStatuses, modified.floorStatuses);

  // V0.3 legacy save archiving
  const legacyV3Store = createMockStorage({
    THE_LAST_ELEVATOR_SAVE_V3: JSON.stringify({
      version: 3,
      seed: 'OLD-V3-SEED',
      energy: 60,
      safety: 80,
      passengers: [],
      scheduledEvents: [],
      mission: {},
    }),
  });
  const legacyResult = loadGameFromStorage(legacyV3Store);
  assert.equal(legacyResult.state, null);
  assert.ok(legacyResult.legacyMigratedNotice);
  assert.ok(legacyV3Store.getItem('THE_LAST_ELEVATOR_SAVE_V3_BACKUP'));
  assert.equal(legacyV3Store.getItem('THE_LAST_ELEVATOR_SAVE_V3'), null);
});

test('15. Repeated actions cannot exploit scoring or resources', () => {
  let state = createInitialState(true, 'ANTI-EXPLOIT-1');
  const p = getCurrentPassenger(state)!;
  const numClues = p.inspectionClues.length;

  for (let i = 0; i < numClues; i++) {
    state = inspectPassenger(state);
  }
  const energyAfterValidInspects = state.energy;
  const clueCountAfterValidInspects = state.discoveredClueIds.length;

  state = inspectPassenger(state);
  state = inspectPassenger(state);

  assert.equal(state.energy, energyAfterValidInspects);
  assert.equal(state.discoveredClueIds.length, clueCountAfterValidInspects);

  const score1 = calculateScore(state, true);
  assert.ok(score1.totalScore >= 0 && score1.totalScore <= 1000);
});

test('16. Stress test: 150 generated scenarios all pass ScenarioValidator without fallback', () => {
  for (let i = 0; i < 150; i++) {
    const sc = generateScenario(`STRESS-RUN-${i}`);
    assert.equal(sc.validationPassed, true, `Scenario ${i} failed validation`);
    assert.equal(
      sc.isFallback,
      false,
      `Scenario ${i} unexpectedly fell back: ${sc.validationErrors.join('; ')}`
    );
    const recheck = validateScenario(
      sc.passengers,
      sc.scheduledEvents,
      sc.mission,
      sc.activeFloors
    );
    assert.equal(recheck.valid, true, `Recheck failed for ${i}: ${recheck.errors.join('; ')}`);
  }
});

test('17. V0.3: 6-floor travel, Blackout surcharge clearing, and B1 Auxiliary Generator (once per shift)', () => {
  let state = createInitialState(true, 'B1-GEN-TEST');
  state.activeFloors = [0, 1, 2, 3, 4, 5];
  state.finalShiftFloor = 5;
  state.scheduledEvents = []; // isolate travel/generator mechanics
  state.floorStatuses = {
    0: 'POWER_NODE',
    1: 'NORMAL',
    2: 'BLACKOUT',
    3: 'NORMAL',
    4: 'NORMAL',
    5: 'NORMAL',
  };

  // Blackout floor 2 adds +2 energy surcharge (1 step * 3 + 2 = 5) and clears to NORMAL
  const energyBeforeF2 = state.energy;
  state = travelToFloor(state, 2);
  assert.equal(state.currentFloor, 2);
  assert.equal(state.energy, energyBeforeF2 - (ENERGY_COSTS.TRAVEL_PER_FLOOR + 2));
  assert.equal(state.floorStatuses[2], 'NORMAL');

  // Cannot trigger B1 generator while not at Floor 0
  const eBeforeInvalidGen = state.energy;
  state = activateB1Generator(state);
  assert.equal(state.energy, eBeforeInvalidGen);
  assert.equal(state.b1GeneratorUsed, false);

  // Travel down to B1 (Floor 0): distance 2 * 3 = 6 E
  state = travelToFloor(state, 0);
  assert.equal(state.currentFloor, 0);
  const eAtB1 = state.energy;

  // Activate B1 generator once (+25E)
  state = activateB1Generator(state);
  assert.equal(state.b1GeneratorUsed, true);
  assert.equal(state.energy, Math.min(100, eAtB1 + ENERGY_COSTS.B1_GENERATOR_GAIN));

  // Second attempt is blocked
  const eAfterFirstGen = state.energy;
  state = activateB1Generator(state);
  assert.equal(state.energy, eAfterFirstGen);
});

test('18. V0.3: Cabin Protector shields dangerous transit drain, and delivering dangerous passenger compromises floor', () => {
  const base = createInitialState(true, 'CABIN-SYNERGY-1');
  base.activeFloors = [0, 1, 2, 3, 4, 5];
  base.finalShiftFloor = 5;
  base.scheduledEvents = [];
  base.floorStatuses = {
    0: 'POWER_NODE',
    1: 'NORMAL',
    2: 'NORMAL',
    3: 'NORMAL',
    4: 'NORMAL',
    5: 'NORMAL',
  };

  const dangerousPassenger = {
    ...base.passengers[0],
    id: 'test_danger',
    isDangerous: true,
    requestedFloor: 4,
    status: 'admitted' as const,
  };
  const protectorPassenger = {
    ...base.passengers[1],
    id: 'test_protector',
    isDangerous: false,
    cabinTrait: 'PROTECTOR' as const,
    requestedFloor: 5,
    status: 'admitted' as const,
  };

  // Case A: Dangerous passenger WITHOUT Protector drains -5 safety in transit
  let unshielded: GameState = {
    ...base,
    safety: 90,
    passengersInCabin: [dangerousPassenger],
  };
  unshielded = travelToFloor(unshielded, 3);
  assert.equal(unshielded.safety, 85);

  // Case B: Dangerous passenger WITH Protector loses 0 safety in transit
  let shielded: GameState = {
    ...base,
    safety: 90,
    passengersInCabin: [dangerousPassenger, protectorPassenger],
  };
  shielded = travelToFloor(shielded, 3);
  assert.equal(shielded.safety, 90);

  // Delivering dangerous passenger to Floor 4 deals -10 safety & compromises Floor 4
  shielded = travelToFloor(shielded, 4);
  assert.equal(shielded.floorStatuses[4], 'COMPROMISED');
  assert.equal(shielded.safety, 80); // 90 - 10 (delivery curse, transit shielded by protector)

  // Revisiting compromised Floor 4 deals -5 safety hazard
  shielded = travelToFloor(shielded, 2);
  shielded = travelToFloor(shielded, 4);
  assert.equal(shielded.safety, 75);
});

test('19. V0.6: Variable elevator shafts (4 to 8 floors) & dynamic win evaluation on 4-floor and 8-floor shafts', () => {
  const seenFloorCounts = new Set<number>();
  let saw8Floor = false;
  let saw4Floor = false;

  for (let i = 0; i < 60; i++) {
    const sc = generateScenario(`SHAFT-TEST-${i}`);
    assert.ok(sc.activeFloors.length >= 4 && sc.activeFloors.length <= 8);
    seenFloorCounts.add(sc.activeFloors.length);
    if (sc.activeFloors.length === 8) {
      saw8Floor = true;
      assert.equal(sc.activeFloors.includes(-1), true);
      assert.equal(sc.finalShiftFloor, 6);
    }
    if (sc.activeFloors.length === 4) {
      saw4Floor = true;
      assert.equal(sc.finalShiftFloor, 3);
    }
  }
  assert.ok(seenFloorCounts.size >= 4, `Expected 4+ distinct shaft configurations, got ${seenFloorCounts.size}`);
  assert.ok(saw4Floor && saw8Floor, 'Expected both 4-floor (B1-3F) and 8-floor (B2-6F) shafts to appear');

  // Verify dynamic win on a 4-floor shaft (finalShiftFloor = 3)
  let shortState = createInitialState(true, 'SHORT-SHAFT-WIN');
  shortState.activeFloors = [0, 1, 2, 3];
  shortState.finalShiftFloor = 3;
  shortState.completedFloors = [0, 1, 2, 3];
  shortState.currentFloor = 3;
  shortState.currentEvent = null;
  shortState.passengersInCabin = [];
  shortState.energy = 60;
  shortState.safety = 90;
  shortState.passengers = shortState.passengers.map((p) => ({
    ...p,
    status: p.isDangerous ? ('rejected' as const) : ('delivered' as const),
  }));
  shortState.discoveredClueIds = shortState.passengers.flatMap((p) =>
    p.inspectionClues.map((c) => c.id)
  );
  shortState.stats.deliveredCount = shortState.passengers.filter((p) => !p.isDangerous).length;
  shortState.stats.dangerousAdmitted = 0;
  shortState = evaluateGameState(shortState);
  assert.equal(shortState.gameStatus, 'WON');
});

test('20. V0.6: Chill shifts (0 cases) vs Single-Case shifts (max 1 case) and Starter pack gating', () => {
  const freshCollection: CollectionProgress = {
    unlockedFragmentIds: [],
    clearedCaseIds: [],
    encounteredTemplateIds: [],
    totalRunsCompleted: 0,
    hotelCredits: 0,
    purchasedPackIds: [],
  };

  let chillRuns = 0;
  let caseRuns = 0;

  for (let i = 0; i < 40; i++) {
    const sc = generateScenario(`CHILL-OR-CASE-${i}`, freshCollection);
    assert.equal(sc.isFallback, false);

    if (sc.activeCaseId === null) {
      chillRuns++;
      // Chill runs have zero case-bound passengers
      for (const p of sc.passengers) {
        assert.equal(p.caseId, undefined, `Chill run unexpectedly spawned case passenger ${p.templateId}`);
      }
    } else {
      caseRuns++;
      assert.equal(PACK_ONLY_CASE_IDS.has(sc.activeCaseId), false, `Pack-only case ${sc.activeCaseId} leaked before purchase`);
      const caseIdsInRun = new Set(sc.passengers.map((p) => p.caseId).filter(Boolean));
      assert.ok(caseIdsInRun.size <= 1, 'Expected at most 1 haunting case per run');
      assert.equal(caseIdsInRun.has(sc.activeCaseId), true, 'Expected activeCaseId passenger to spawn in run');
    }

    for (const p of sc.passengers) {
      assert.equal(
        PACK_ONLY_TEMPLATE_IDS.has(p.templateId),
        false,
        `Locked shop template ${p.templateId} leaked on fresh collection`
      );
    }
  }

  assert.ok(chillRuns >= 5, `Expected chill/ordinary shifts to spawn (~35%), got ${chillRuns}/40`);
  assert.ok(caseRuns >= 15, `Expected single-case shifts to spawn (~65%), got ${caseRuns}/40`);
});

test('21. V0.6: In-run liberation retires ghost permanently, Shop packs unlock new characters/cases, and all-cleared runs stay valid', () => {
  let progress: CollectionProgress = {
    unlockedFragmentIds: [],
    clearedCaseIds: [],
    encounteredTemplateIds: [],
    totalRunsCompleted: 0,
    hotelCredits: 120,
    purchasedPackIds: [],
  };

  // Liberate CASE_01 directly from in-run action
  const libRes = resolveCaseInShift(progress, 'CASE_01', 'wet_suit');
  assert.equal(libRes.newlyCleared, true);
  assert.ok(libRes.notice?.isCaseCleared);
  progress = libRes.nextProgress;
  assert.equal(progress.clearedCaseIds.includes('CASE_01'), true);
  assert.equal(getRetiredTemplateIds(progress).has('wet_suit'), true);

  // Buying a 190B pack with 120B fails cleanly
  const tooPoor = buyShopPack(progress, 'pack_neon_midnight');
  assert.equal(tooPoor.success, false);
  assert.equal(tooPoor.nextProgress.hotelCredits, 120);

  // Add credits and buy pack_neon_midnight (190B -> unlocks CASE_09, CASE_10, tarot_reader, ghost_dj)
  progress = { ...progress, hotelCredits: 250 };
  const bought = buyShopPack(progress, 'pack_neon_midnight');
  assert.equal(bought.success, true);
  progress = bought.nextProgress;
  assert.equal(progress.hotelCredits, 60);
  assert.equal(progress.purchasedPackIds.includes('pack_neon_midnight'), true);

  // Verify wet_suit never spawns after liberation and newly unlocked templates CAN spawn
  const seenAfter = new Set<string>();
  for (let i = 0; i < 45; i++) {
    const sc = generateScenario(`SHOP-UNLOCK-${i}`, progress);
    for (const p of sc.passengers) {
      assert.notEqual(p.templateId, 'wet_suit', 'Retired ghost wet_suit spawned after liberation!');
      seenAfter.add(p.templateId);
    }
  }
  assert.ok(
    ['tarot_reader', 'ghost_dj', 'pale_twin', 'reporter'].some((id) => seenAfter.has(id)),
    'Expected purchased pack templates to appear in procedural pool'
  );

  // Even when ALL 14 cases are cleared, 50 runs still pass cleanly
  const allCleared: CollectionProgress = {
    unlockedFragmentIds: STORY_CASES.flatMap((c) => c.fragments.map((f) => f.id)),
    clearedCaseIds: STORY_CASES.map((c) => c.caseId),
    encounteredTemplateIds: [],
    totalRunsCompleted: 14,
    hotelCredits: 500,
    purchasedPackIds: ['pack_nightlife_chaos', 'pack_neon_midnight', 'pack_archive_heist', 'pack_grand_conspiracy'],
  };
  const retired = getRetiredTemplateIds(allCleared);
  for (let i = 0; i < 50; i++) {
    const sc = generateScenario(`ALL-CLEARED-V6-${i}`, allCleared);
    assert.equal(sc.validationPassed, true);
    assert.equal(sc.isFallback, false);
    for (const p of sc.passengers) {
      assert.equal(retired.has(p.templateId), false, `Retired template ${p.templateId} leaked`);
    }
  }
});

test('22. V0.6: SECURITY_CAM auto-scans clue, VIP_LOUNGE grants +15B/+8E bonus, and ringSoulBell heals +10 safety once per shift', () => {
  let state = createInitialState(true, 'GIZMO-PERK-TEST');
  state.activeFloors = [0, 1, 2, 3, 4, 5];
  state.finalShiftFloor = 5;
  state.scheduledEvents = [];
  state.floorStatuses = {
    0: 'POWER_NODE',
    1: 'NORMAL',
    2: 'SECURITY_CAM',
    3: 'VIP_LOUNGE',
    4: 'NORMAL',
    5: 'NORMAL',
  };

  // Ensure a waiting guest exists on floor 2 with unrevealed clues
  const f2Guest = {
    ...state.passengers[0],
    id: 'cam_guest',
    floorAppearing: 2,
    requestedFloor: 4,
    status: 'waiting' as const,
    inspectionClues: state.passengers[0].inspectionClues.map((c) => ({
      ...c,
      revealed: false,
    })),
  };
  const vipGuest = {
    ...state.passengers[1],
    id: 'vip_guest',
    isDangerous: false,
    cabinTrait: undefined,
    energyBonusOnDeliver: 0,
    floorAppearing: 1,
    requestedFloor: 3,
    status: 'admitted' as const,
  };
  state.passengers = [f2Guest, vipGuest, ...state.passengers.slice(2)];
  state.passengersInCabin = [vipGuest];

  // Travel to SECURITY_CAM floor 2 -> auto reveals 1 clue on cam_guest free & clears status
  state = travelToFloor(state, 2);
  const scannedGuest = state.passengers.find((p) => p.id === 'cam_guest')!;
  assert.equal(scannedGuest.inspectionClues.some((c) => c.revealed), true);
  assert.equal(state.floorStatuses[2], 'NORMAL');

  // Travel to VIP_LOUNGE floor 3 -> delivers vipGuest (+10B base + 15B VIP lounge = +25B, +8E bonus)
  const eBeforeVip = state.energy;
  const creditsBeforeVip = state.earnedCredits;
  state = travelToFloor(state, 3);
  assert.equal(state.earnedCredits, creditsBeforeVip + 25);
  assert.equal(state.energy, Math.min(100, eBeforeVip - ENERGY_COSTS.TRAVEL_PER_FLOOR + 8));
  assert.equal(state.floorStatuses[3], 'NORMAL');

  // Soul Bell: free +10 safety once per shift
  state.safety = 70;
  state = ringSoulBell(state);
  assert.equal(state.safety, 80);
  assert.equal(state.soulBellUsed, true);

  // Second ringSoulBell call is blocked
  state = ringSoulBell(state);
  assert.equal(state.safety, 80);
});

test('23. V0.5: SOLO_KILLER eliminates 1 unprotected cabin passenger unless PROTECTOR shields ride', () => {
  const base = createInitialState(true, 'SOLO-KILLER-TEST');
  base.activeFloors = [0, 1, 2, 3, 4, 5];
  base.finalShiftFloor = 5;
  base.scheduledEvents = [];
  base.floorStatuses = {
    0: 'POWER_NODE',
    1: 'NORMAL',
    2: 'NORMAL',
    3: 'NORMAL',
    4: 'NORMAL',
    5: 'NORMAL',
  };

  const killer = {
    ...base.passengers[0],
    id: 'test_killer',
    name: 'ฆาตกรซุ่มเงียบ',
    isDangerous: true,
    cabinChaos: 'SOLO_KILLER' as const,
    requestedFloor: 5,
    status: 'admitted' as const,
  };
  const victim = {
    ...base.passengers[1],
    id: 'test_victim',
    name: 'เหยื่อผู้บริสุทธิ์',
    isDangerous: false,
    cabinTrait: undefined,
    requestedFloor: 5,
    status: 'admitted' as const,
  };
  const protector = {
    ...base.passengers[2],
    id: 'test_protector',
    name: 'ยามอาสา',
    isDangerous: false,
    cabinTrait: 'PROTECTOR' as const,
    requestedFloor: 5,
    status: 'admitted' as const,
  };

  // Unshielded: killer eliminates victim (-25 safety) and fails PASSENGER_RESCUE if target
  let unshielded: GameState = {
    ...base,
    safety: 90,
    passengers: [killer, victim],
    passengersInCabin: [killer, victim],
    mission: {
      ...base.mission,
      type: 'PASSENGER_RESCUE',
      targetPassengerId: victim.id,
      targetPassengerName: victim.name,
    },
  };
  unshielded = travelToFloor(unshielded, 2);
  assert.equal(unshielded.safety, 65);
  assert.equal(unshielded.gameStatus, 'LOST');
  const deadVictim = unshielded.passengers.find((p) => p.id === victim.id);
  assert.equal(deadVictim?.status, 'eliminated');

  // Shielded by PROTECTOR: 0 casualties, 0 safety drain
  let shielded: GameState = {
    ...base,
    safety: 90,
    passengers: [killer, victim, protector],
    passengersInCabin: [killer, victim, protector],
  };
  shielded = travelToFloor(shielded, 2);
  assert.equal(shielded.safety, 90);
  assert.equal(shielded.passengersInCabin.some((p) => p.id === victim.id), true);
});

test('24. V0.5: BOSS_GHOST, THIEF, and TROUBLEMAKER apply accurate cabin chaos penalties', () => {
  const base = createInitialState(true, 'CHAOS-TEST');
  base.activeFloors = [0, 1, 2, 3, 4, 5];
  base.finalShiftFloor = 5;
  base.scheduledEvents = [];
  base.floorStatuses = {
    0: 'POWER_NODE',
    1: 'NORMAL',
    2: 'NORMAL',
    3: 'NORMAL',
    4: 'NORMAL',
    5: 'NORMAL',
  };

  const boss = {
    ...base.passengers[0],
    id: 'test_boss',
    name: 'บอสผี',
    isDangerous: true,
    cabinChaos: 'BOSS_GHOST' as const,
    requestedFloor: 5,
    status: 'admitted' as const,
  };
  const innocentA = {
    ...base.passengers[1],
    id: 'test_inn_a',
    name: 'ผู้โดยสาร A',
    isDangerous: false,
    cabinTrait: undefined,
    requestedFloor: 5,
    status: 'admitted' as const,
  };
  const thief = {
    ...base.passengers[2],
    id: 'test_thief',
    name: 'นักล้วงกระเป๋า',
    isDangerous: true,
    cabinChaos: 'THIEF' as const,
    requestedFloor: 5,
    status: 'admitted' as const,
  };
  const troublemaker = {
    ...base.passengers[3],
    id: 'test_trouble',
    name: 'แขกเมาเสียงดัง',
    isDangerous: false,
    cabinTrait: undefined,
    cabinChaos: 'TROUBLEMAKER' as const,
    requestedFloor: 5,
    status: 'admitted' as const,
  };

  // BOSS_GHOST wipes unprotected cabin (-50 safety)
  let bossState: GameState = {
    ...base,
    safety: 90,
    passengers: [boss, innocentA],
    passengersInCabin: [boss, innocentA],
  };
  bossState = travelToFloor(bossState, 2);
  assert.equal(bossState.safety, 40);
  assert.equal(bossState.passengers.find((p) => p.id === innocentA.id)?.status, 'eliminated');

  // THIEF (-5E, -6S) + TROUBLEMAKER (-4S) without protector
  let pettyChaosState: GameState = {
    ...base,
    energy: 80,
    safety: 90,
    passengers: [thief, troublemaker],
    passengersInCabin: [thief, troublemaker],
  };
  pettyChaosState = travelToFloor(pettyChaosState, 2); // 1 step = -3E travel, -5E thief = 72E; -6S thief -4S troublemaker = 80S
  assert.equal(pettyChaosState.energy, 72);
  assert.equal(pettyChaosState.safety, 80);
});

