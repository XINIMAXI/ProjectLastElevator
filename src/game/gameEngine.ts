import {
  formatFloorLabel,
  formatFloorRangeLabel,
  getFloorData,
} from '../data/floors';
import {
  ALL_FLOORS,
  CollectionProgress,
  CURRENT_SAVE_VERSION,
  ENERGY_COSTS,
  FLOOR_MAX,
  FLOOR_MIN,
  FloorStatus,
  GameState,
  INITIAL_ENERGY,
  INITIAL_SAFETY,
  MAX_CAPACITY,
  Passenger,
} from '../types/game';
import { getEligibleEvent } from './eventSystem';
import { createLogEntry } from './passengerSystem';
import { applySafetyDelta, canAfford, deductEnergy } from './resourceSystem';
import { generateScenario } from './scenarioGenerator';
import { calculateScore } from './scoringSystem';
import { applyWinLossOutcome } from './winLossEvaluator';

export function createInitialState(
  autoStart = false,
  customSeed?: string,
  collection?: CollectionProgress
): GameState {
  const scenario = generateScenario(customSeed, collection);
  const passengers = scenario.passengers;
  const initialFloorPassenger = passengers.find(
    (p) => p.floorAppearing === 1 && p.status === 'waiting'
  );
  const shaftLabel = formatFloorRangeLabel(scenario.activeFloors);

  const initialLogs = [
    createLogEntry(
      1,
      'SYSTEM',
      `ลิฟต์หมายเลข 4 เริ่มกะดึก (02:00 น.) — เปิดทำการ ${scenario.activeFloors.length} ชั้น (${shaftLabel}) [SEED: ${scenario.seed}]`,
      `รหัสกะ: ${scenario.runId}`
    ),
    createLogEntry(
      2,
      'WARNING',
      `ภารกิจกะนี้: ${scenario.mission.title} — ${scenario.mission.primaryObjectiveText}`,
      scenario.activeCaseTitle
        ? `วิญญาณ/คดีประจำกะ: ${scenario.activeCaseTitle} (${scenario.activeCaseWishText})`
        : 'คืนนี้ไร้คดีอาถรรพ์ — เป็นกะปกติเน้นบริการแขกโรงแรม'
    ),
    createLogEntry(
      3,
      'PASSENGER',
      `พบผู้โดยสารรออยู่ที่ชั้น 1: [${initialFloorPassenger?.identifier || 'ไม่มี'}]`,
      initialFloorPassenger?.publicStatement
    ),
  ];

  return {
    version: CURRENT_SAVE_VERSION,
    seed: scenario.seed,
    runId: scenario.runId,
    gameStatus: autoStart ? 'PLAYING' : 'MENU',
    currentScreen: autoStart ? 'GAME' : 'TITLE',
    activeFloors: scenario.activeFloors,
    finalShiftFloor: scenario.finalShiftFloor,
    currentFloor: 1,
    selectedFloor: 1,
    energy: INITIAL_ENERGY,
    safety: INITIAL_SAFETY,
    elevatorCapacity: MAX_CAPACITY,
    passengersInCabin: [],
    passengers,
    currentPassengerId: initialFloorPassenger ? initialFloorPassenger.id : null,
    investigationLog: initialLogs,
    completedFloors: [1],
    floorStatuses: { ...scenario.floorStatuses },
    b1GeneratorUsed: false,
    soulBellUsed: false,
    earnedCredits: 0,
    activeCaseId: scenario.activeCaseId,
    activeCaseTitle: scenario.activeCaseTitle,
    activeCaseWishText: scenario.activeCaseWishText,
    activeCaseResolved: false,
    scheduledEvents: scenario.scheduledEvents,
    resolvedEventIds: [],
    currentEvent: null,
    mission: scenario.mission,
    discoveredClueIds: [],
    handledPassengerIds: [],
    majorIncidents: [],
    turnCount: 3,
    shiftProgress: { current: 0, total: passengers.length },
    stats: {
      totalInspected: 0,
      totalQuestioned: 0,
      admittedCount: 0,
      rejectedCount: 0,
      deliveredCount: 0,
      dangerousAdmitted: 0,
      innocentRejected: 0,
      incorrectDecisions: 0,
      cluesDiscovered: 0,
      floorsTraveled: 0,
      eventsResolved: 0,
      startTime: Date.now(),
    },
    scoreBreakdown: null,
    endingReason: null,
    criticalDecisionCause: null,
    endingRank: null,
    settings: {
      textSpeed: 'normal',
      soundEnabled: true,
      soundVolume: 75,
      textSize: 'medium',
    },
    isDoorOpen: true,
    isMoving: false,
    isFallbackScenario: scenario.isFallback,
    recentLoreNotice: null,
  };
}

export function travelToFloor(state: GameState, targetFloor: number): GameState {
  if (state.gameStatus !== 'PLAYING') return state;

  const activeFloors =
    state.activeFloors && state.activeFloors.length > 0
      ? state.activeFloors
      : [...ALL_FLOORS];
  const targetLabel = formatFloorLabel(targetFloor);
  const currentLabel = formatFloorLabel(state.currentFloor);

  if (state.currentEvent) {
    const blockedLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      'ต้องจัดการเหตุการณ์ฉุกเฉินตรงหน้าให้เสร็จสิ้นก่อนเคลื่อนที่ลิฟต์!'
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, blockedLog],
    };
  }

  if (targetFloor === state.currentFloor) {
    const sameFloorLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      `ลิฟต์จอดอยู่ที่${currentLabel}อยู่แล้ว ไม่จำเป็นต้องเคลื่อนที่`
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, sameFloorLog],
    };
  }

  if (
    targetFloor < FLOOR_MIN ||
    targetFloor > FLOOR_MAX ||
    !activeFloors.includes(targetFloor)
  ) {
    const invalidFloorLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      `ไม่สามารถไปยัง${targetLabel}ได้ (คืนนี้เปิดทำการเฉพาะชั้น ${formatFloorRangeLabel(
        activeFloors
      )})`
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, invalidFloorLog],
    };
  }

  const targetFloorStatus: FloorStatus = state.floorStatuses[targetFloor] || 'NORMAL';
  const blackoutSurcharge = targetFloorStatus === 'BLACKOUT' ? 2 : 0;
  const distance = Math.abs(targetFloor - state.currentFloor);
  const cost = distance * ENERGY_COSTS.TRAVEL_PER_FLOOR + blackoutSurcharge;

  if (!canAfford(state.energy, cost)) {
    const noEnergyLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      `พลังงานไม่เพียงพอสำหรับการเคลื่อนที่ไปยัง${targetLabel} (ต้องการ ${cost} พลังงาน${
        blackoutSurcharge > 0 ? ' รวมค่าไฟสำรองชั้นไฟดับ +2' : ''
      } แต่มีเพียง ${state.energy})`
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, noEnergyLog],
    };
  }

  let nextEnergy = deductEnergy(state.energy, cost);
  let nextSafety = state.safety;
  let newlyDeliveredInnocent = 0;
  let newlyEarnedCredits = 0;

  const extraTransitLogs = [];
  const nextFloorStatuses: Record<number, FloorStatus> = { ...state.floorStatuses };
  const nextIncidents = [...state.majorIncidents];

  // Clear blackout once visited
  if (targetFloorStatus === 'BLACKOUT') {
    nextFloorStatuses[targetFloor] = 'NORMAL';
    extraTransitLogs.push(
      createLogEntry(
        state.turnCount + 1,
        'WARNING',
        `${targetLabel}อยู่ในสภาพไฟดับ! ระบบลิฟต์ดึงไฟฉุกเฉิน +2 พลังงานเพื่อเปิดทางเข้าชั้น`
      )
    );
  }

  // Compromised floor hazard
  if (targetFloorStatus === 'COMPROMISED') {
    nextSafety = applySafetyDelta(nextSafety, -5);
    extraTransitLogs.push(
      createLogEntry(
        state.turnCount + 1,
        'CRITICAL',
        `${targetLabel}ถูกสิ่งแปลกปลอมคุกคามอยู่! ไออาถรรพ์แทรกซึมเข้าลิฟต์ (ความปลอดภัย -5)`
      )
    );
  }

  // Cabin transit interaction: Cabin Chaos (BOSS_GHOST, SOLO_KILLER, THIEF, TROUBLEMAKER) + standard dangerous drain
  const protectorsInCabin = state.passengersInCabin.filter(
    (p) => !p.isDangerous && p.cabinTrait === 'PROTECTOR'
  );
  const hasProtector = protectorsInCabin.length > 0;
  const eliminatedIds = new Set<string>();
  const chaosHandledIds = new Set<string>();
  let criticalDecisionCause = state.criticalDecisionCause;

  // 1) BOSS_GHOST: Threatens the entire cabin unless PROTECTOR shields the ride
  const bossGhostsInCabin = state.passengersInCabin.filter(
    (p) => p.cabinChaos === 'BOSS_GHOST'
  );
  for (const boss of bossGhostsInCabin) {
    chaosHandledIds.add(boss.id);
    if (hasProtector) {
      extraTransitLogs.push(
        createLogEntry(
          state.turnCount + 1,
          'SYSTEM',
          `[${protectorsInCabin[0].name}] กางแนวป้องกันสกัดกั้นพลังผีบอส [${boss.name}] ไม่ให้สังหารคนทั้งลิฟต์ได้หวุดหวิด!`
        )
      );
    } else {
      nextSafety = applySafetyDelta(nextSafety, -50);
      const innocentVictims = state.passengersInCabin.filter(
        (p) => !p.isDangerous && !eliminatedIds.has(p.id)
      );
      innocentVictims.forEach((v) => eliminatedIds.add(v.id));
      nextIncidents.push(
        `บอสผี [${boss.name}] อาละวาดกลืนกินห้องโดยสาร (-50 ความปลอดภัย${
          innocentVictims.length > 0 ? `, เสียชีวิต ${innocentVictims.length} ราย` : ''
        })`
      );
      criticalDecisionCause = `ปล่อยให้บอสผี [${boss.name}] อาละวาดในลิฟต์จนเกิดโศกนาฏกรรมทั้งห้องโดยสาร`;
      extraTransitLogs.push(
        createLogEntry(
          state.turnCount + 1,
          'CRITICAL',
          `⚠ อันตรายวิกฤตทั้งลิฟต์! บอสผี [${boss.name}] อาละวาดระหว่างเดินทาง! ความปลอดภัย -50${
            innocentVictims.length > 0
              ? ` และผู้โดยสาร ${innocentVictims.length} รายถูกสังหารในลิฟต์!`
              : ''
          }`
        )
      );
    }
  }

  // 2) SOLO_KILLER: Eliminates 1 innocent passenger in cabin if unprotected
  const soloKillersInCabin = state.passengersInCabin.filter(
    (p) => p.cabinChaos === 'SOLO_KILLER' && !eliminatedIds.has(p.id)
  );
  for (const killer of soloKillersInCabin) {
    if (hasProtector) {
      chaosHandledIds.add(killer.id);
      extraTransitLogs.push(
        createLogEntry(
          state.turnCount + 1,
          'SYSTEM',
          `[${protectorsInCabin[0].name}] คุมเชิงฆาตกร [${killer.name}] ในลิฟต์ไว้ได้ตลอดทาง ไม่มีผู้โดยสารตกเป็นเหยื่อ!`
        )
      );
    } else {
      const victim = state.passengersInCabin.find(
        (p) =>
          !p.isDangerous &&
          p.cabinTrait !== 'PROTECTOR' &&
          !eliminatedIds.has(p.id)
      );
      if (victim) {
        chaosHandledIds.add(killer.id);
        eliminatedIds.add(victim.id);
        nextSafety = applySafetyDelta(nextSafety, -25);
        nextIncidents.push(
          `ฆาตกร [${killer.name}] สังหาร [${victim.name}] ภายในห้องโดยสาร (-25 ความปลอดภัย)`
        );
        criticalDecisionCause = `ปล่อยให้ฆาตกร [${killer.name}] สังหาร [${victim.name}] ในลิฟต์`;
        extraTransitLogs.push(
          createLogEntry(
            state.turnCount + 1,
            'CRITICAL',
            `☠ โศกนาฏกรรมในลิฟต์! ฆาตกร [${killer.name}] ลงมือสังหาร [${victim.name}] ระหว่างเคลื่อนที่! (ความปลอดภัย -25)`
          )
        );
      }
    }
  }

  // 3) THIEF: Drains Energy & Safety unless PROTECTOR stops them
  const thievesInCabin = state.passengersInCabin.filter(
    (p) => p.cabinChaos === 'THIEF' && !eliminatedIds.has(p.id)
  );
  for (const thief of thievesInCabin) {
    chaosHandledIds.add(thief.id);
    if (hasProtector) {
      extraTransitLogs.push(
        createLogEntry(
          state.turnCount + 1,
          'SYSTEM',
          `[${protectorsInCabin[0].name}] จับตามิจฉาชีพ [${thief.name}] ไม่ให้ล้วงกระเป๋าและตัดสายไฟได้!`
        )
      );
    } else {
      nextEnergy = deductEnergy(nextEnergy, 5);
      nextSafety = applySafetyDelta(nextSafety, -6);
      extraTransitLogs.push(
        createLogEntry(
          state.turnCount + 1,
          'WARNING',
          `💸 [${thief.name}] อาศัยความมืดล้วงทรัพย์สินและลักต่อไฟสำรองในลิฟต์! (พลังงาน -5, ความปลอดภัย -6)`
        )
      );
    }
  }

  // 4) TROUBLEMAKER: Innocent noisy/drunk guests lower safety slightly unless calmed by PROTECTOR
  const troublemakersInCabin = state.passengersInCabin.filter(
    (p) => p.cabinChaos === 'TROUBLEMAKER' && !eliminatedIds.has(p.id)
  );
  for (const trouble of troublemakersInCabin) {
    if (!hasProtector) {
      nextSafety = applySafetyDelta(nextSafety, -4);
      extraTransitLogs.push(
        createLogEntry(
          state.turnCount + 1,
          'WARNING',
          `📢 [${trouble.name}] ก่อความปั่นป่วนและโวยวายระหว่างเดินทาง! (ความปลอดภัย -4)`
        )
      );
    }
  }

  // 5) Remaining standard dangerous passengers
  const remainingDangerous = state.passengersInCabin.filter(
    (p) => p.isDangerous && !chaosHandledIds.has(p.id) && !eliminatedIds.has(p.id)
  );
  if (remainingDangerous.length > 0) {
    if (hasProtector) {
      extraTransitLogs.push(
        createLogEntry(
          state.turnCount + 1,
          'SYSTEM',
          `[${protectorsInCabin[0].name}] คอยสกัดกั้นแรงอาฆาตจากสิ่งแปลกปลอมในลิฟต์ไว้ได้ระหว่างเดินทาง! (ไม่เสียความปลอดภัย)`
        )
      );
    } else {
      const transitPenalty = remainingDangerous.length * 5;
      nextSafety = applySafetyDelta(nextSafety, -transitPenalty);
      extraTransitLogs.push(
        createLogEntry(
          state.turnCount + 1,
          'WARNING',
          `มีสิ่งแปลกปลอม ${remainingDangerous.length} ตนอยู่ในห้องโดยสารระหว่างเคลื่อนที่! ความปลอดภัย -${transitPenalty}`
        )
      );
    }
  }

  // Deliver surviving passengers in cabin whose requestedFloor === targetFloor
  const stayingInCabin: Passenger[] = [];
  const deliveredLogs = [];

  for (const p of state.passengersInCabin) {
    if (eliminatedIds.has(p.id)) {
      continue;
    }
    if (p.requestedFloor === targetFloor) {
      if (p.isDangerous) {
        nextSafety = applySafetyDelta(nextSafety, -10);
        nextFloorStatuses[targetFloor] = 'COMPROMISED';
        nextIncidents.push(
          `สิ่งแปลกปลอม [${p.name}] ลงลิฟต์ที่${targetLabel} ทำให้ชั้นถูกคุกคาม`
        );
        deliveredLogs.push(
          createLogEntry(
            state.turnCount + 2,
            'CRITICAL',
            `[${p.name}] ก้าวออกจากลิฟต์สู่${targetLabel} ทิ้งรอยคำสาปไว้ทั่วชั้น! (ความปลอดภัย -10, ${targetLabel}ถูกคุกคาม)`
          )
        );
      } else {
        newlyDeliveredInnocent++;
        newlyEarnedCredits += 10;
        const safetyReward =
          p.cabinTrait === 'VIP' || p.cabinTrait === 'PROTECTOR' ? 8 : 5;
        nextSafety = applySafetyDelta(nextSafety, safetyReward);

        const energyReward = p.energyBonusOnDeliver ?? 0;
        if (energyReward > 0) {
          nextEnergy = Math.min(100, nextEnergy + energyReward);
        }

        deliveredLogs.push(
          createLogEntry(
            state.turnCount + 2,
            'SYSTEM',
            `ส่งผู้โดยสาร [${p.name}] ถึง${targetLabel} ปลอดภัย! ความปลอดภัย +${safetyReward}, ค่าบริการ +10฿${
              energyReward > 0 ? `, พลังงาน +${energyReward}` : ''
            }`
          )
        );
      }
    } else {
      stayingInCabin.push(p);
    }
  }

  // VIP_LOUNGE bonus when delivering at least 1 innocent guest here
  if (targetFloorStatus === 'VIP_LOUNGE' && newlyDeliveredInnocent > 0) {
    newlyEarnedCredits += 15;
    nextEnergy = Math.min(100, nextEnergy + 8);
    nextFloorStatuses[targetFloor] = 'NORMAL';
    deliveredLogs.push(
      createLogEntry(
        state.turnCount + 2,
        'SYSTEM',
        `🥂 โซนรับรอง VIP ${targetLabel}: แขกมอบทิปพิเศษ +15฿ และกาแฟอุ่นฟื้นพลังงาน +8%`
      )
    );
  }

  // Update delivered & eliminated passenger status in master list
  let updatedPassengers = state.passengers.map((p) => {
    if (eliminatedIds.has(p.id)) {
      return { ...p, status: 'eliminated' as const };
    }
    if (
      p.requestedFloor === targetFloor &&
      state.passengersInCabin.some((c) => c.id === p.id)
    ) {
      return { ...p, status: 'delivered' as const };
    }
    return p;
  });

  const floorInfo = getFloorData(targetFloor);
  const travelLog = createLogEntry(
    state.turnCount + 2,
    'SYSTEM',
    `ลิฟต์เคลื่อนที่จาก${currentLabel} ถึง ${
      floorInfo?.nameTh || targetLabel
    } สำเร็จ`,
    `ใช้พลังงาน -${cost}`
  );

  const completedFloors = state.completedFloors.includes(targetFloor)
    ? state.completedFloors
    : [...state.completedFloors, targetFloor];

  // Find next waiting passenger on the destination floor
  let nextWaiting = updatedPassengers.find(
    (p) => p.floorAppearing === targetFloor && p.status === 'waiting'
  );

  let nextDiscoveredClueIds = [...state.discoveredClueIds];
  let camScanLog = null;

  // SECURITY_CAM floor perk: automatically free-scans 1 unrevealed clue on the first waiting guest
  if (targetFloorStatus === 'SECURITY_CAM' && nextWaiting) {
    const clueIdx = nextWaiting.inspectionClues.findIndex((c) => !c.revealed);
    if (clueIdx !== -1) {
      const scannedClue = nextWaiting.inspectionClues[clueIdx];
      const updatedClues = nextWaiting.inspectionClues.map((c, idx) =>
        idx === clueIdx ? { ...c, revealed: true } : c
      );
      const nextIdx = Math.max(nextWaiting.inspectionIndex, clueIdx + 1);
      const scannedWaiting: Passenger = {
        ...nextWaiting,
        inspectionClues: updatedClues,
        inspectionIndex: nextIdx,
        revealedRisk:
          nextWaiting.revealedRisk ||
          scannedClue.isSuspicious ||
          updatedClues.every((c) => c.revealed),
      };
      nextWaiting = scannedWaiting;
      updatedPassengers = updatedPassengers.map((p) =>
        p.id === scannedWaiting.id ? scannedWaiting : p
      );
      if (!nextDiscoveredClueIds.includes(scannedClue.id)) {
        nextDiscoveredClueIds = [...nextDiscoveredClueIds, scannedClue.id];
      }
      nextFloorStatuses[targetFloor] = 'NORMAL';
      camScanLog = createLogEntry(
        state.turnCount + 3,
        'INVESTIGATION',
        `📹 กล้องวงจรปิด${targetLabel} สแกน [${scannedWaiting.identifier}] อัตโนมัติฟรี: ${scannedClue.title} — ${scannedClue.description}`,
        `${scannedClue.source} · ความมั่นใจ${scannedClue.confidence}`
      );
    }
  }

  let passengerNoticeLog = null;
  if (nextWaiting) {
    passengerNoticeLog = createLogEntry(
      state.turnCount + 3,
      'PASSENGER',
      `พบผู้โดยสารรออยู่ที่${targetLabel}: [${nextWaiting.identifier}]`,
      nextWaiting.publicStatement
    );
  }

  // Check deterministic event trigger against intermediate state
  const preEventState: GameState = {
    ...state,
    currentFloor: targetFloor,
    energy: nextEnergy,
    safety: nextSafety,
    floorStatuses: nextFloorStatuses,
    passengersInCabin: stayingInCabin,
    passengers: updatedPassengers,
    turnCount: state.turnCount + 4,
  };

  let triggeredEvent = null;
  const potentialEvent = getEligibleEvent(preEventState, targetFloor);
  if (potentialEvent) {
    const shouldTrigger =
      potentialEvent.triggerFloor === targetFloor ||
      potentialEvent.triggerConditions?.requireDangerousInCabin ||
      (state.turnCount + targetFloor) % 2 === 0;
    if (shouldTrigger) {
      triggeredEvent = potentialEvent;
    }
  }

  let eventNoticeLog = null;
  if (triggeredEvent) {
    eventNoticeLog = createLogEntry(
      state.turnCount + 4,
      'EVENT',
      `เกิดเหตุการณ์ฉุกเฉิน: ${triggeredEvent.title}`,
      triggeredEvent.subtitle
    );
  }

  const allLogs = [
    ...state.investigationLog,
    travelLog,
    ...extraTransitLogs,
    ...deliveredLogs,
    ...(passengerNoticeLog ? [passengerNoticeLog] : []),
    ...(camScanLog ? [camScanLog] : []),
    ...(eventNoticeLog ? [eventNoticeLog] : []),
  ];

  let nextState: GameState = {
    ...state,
    currentFloor: targetFloor,
    selectedFloor: targetFloor,
    energy: nextEnergy,
    safety: nextSafety,
    earnedCredits: (state.earnedCredits || 0) + newlyEarnedCredits,
    passengersInCabin: stayingInCabin,
    passengers: updatedPassengers,
    discoveredClueIds: nextDiscoveredClueIds,
    currentPassengerId: nextWaiting ? nextWaiting.id : null,
    completedFloors,
    floorStatuses: nextFloorStatuses,
    currentEvent: triggeredEvent,
    majorIncidents: nextIncidents,
    criticalDecisionCause,
    turnCount: state.turnCount + 5,
    investigationLog: allLogs,
    stats: {
      ...state.stats,
      deliveredCount: state.stats.deliveredCount + newlyDeliveredInnocent,
      floorsTraveled: state.stats.floorsTraveled + distance,
      cluesDiscovered: nextDiscoveredClueIds.length,
    },
    isMoving: false,
    isDoorOpen: true,
  };

  nextState = evaluateGameState(nextState);
  return nextState;
}

export function ringSoulBell(state: GameState): GameState {
  if (state.gameStatus !== 'PLAYING') return state;

  if (state.soulBellUsed) {
    const warnLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      'ระฆังทองเหลืองถูกสั่นไปแล้วในกะนี้ (ใช้ได้ฟรี 1 ครั้งต่อกะ)'
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, warnLog],
    };
  }

  if (state.currentEvent) {
    const blockedLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      'ต้องจัดการเหตุการณ์ฉุกเฉินตรงหน้าให้เสร็จก่อนสั่นระฆังทองเหลือง'
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, blockedLog],
    };
  }

  const nextSafety = applySafetyDelta(state.safety, 10);
  const currentWaiting = state.passengers.find(
    (p) => p.id === state.currentPassengerId && p.status === 'waiting'
  );
  const dangerNearby =
    Boolean(currentWaiting?.isDangerous) ||
    state.passengersInCabin.some((p) => p.isDangerous);
  const caseResonance =
    Boolean(state.activeCaseId) &&
    ((currentWaiting?.caseId && currentWaiting.caseId === state.activeCaseId) ||
      state.passengersInCabin.some((p) => p.caseId === state.activeCaseId));

  let bellText =
    '🔔 สั่นระฆังทองเหลืองประจำลิฟต์: เสียงกังวานใสสงบนิ่ง รอบบริเวณไร้ไออาถรรพ์ผิดปกติ (ความปลอดภัย +10%)';
  if (dangerNearby) {
    bellText =
      '🔔 สั่นระฆังทองเหลืองประจำลิฟต์: เสียงระฆังแตกพร่าสั่นสะท้าน! ตรวจพบสิ่งผิดปกติหรือเจตนาร้ายอยู่ใกล้ตัวคุณ (ความปลอดภัย +10%)';
  }
  if (caseResonance) {
    bellText += ' · วิญญาณประจำคดีสั่นไหวตอบรับเสียงระฆัง!';
  }

  const bellLog = createLogEntry(
    state.turnCount + 1,
    dangerNearby ? 'WARNING' : 'SYSTEM',
    bellText,
    'ใช้งานระฆังฟรี 1 ครั้ง/กะ'
  );

  const nextState: GameState = {
    ...state,
    safety: nextSafety,
    soulBellUsed: true,
    turnCount: state.turnCount + 1,
    investigationLog: [...state.investigationLog, bellLog],
  };

  return evaluateGameState(nextState);
}

export function activateB1Generator(state: GameState): GameState {
  if (state.gameStatus !== 'PLAYING') return state;

  if (state.currentFloor !== 0) {
    const warnLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      'ต้องนำลิฟต์ลงมาจอดที่ชั้น B1 ก่อนจึงจะดึงไฟจากเครื่องปั่นไฟสำรองได้'
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, warnLog],
    };
  }

  if (state.b1GeneratorUsed) {
    const usedLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      'เครื่องปั่นไฟสำรองชั้น B1 ถูกดึงพลังงานเต็มขีดจำกัดไปแล้วในกะนี้'
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, usedLog],
    };
  }

  if (state.currentEvent) {
    const eventLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      'ต้องจัดการเหตุการณ์ฉุกเฉินก่อนเปิดเครื่องปั่นไฟสำรอง B1'
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, eventLog],
    };
  }

  const nextEnergy = Math.min(100, state.energy + ENERGY_COSTS.B1_GENERATOR_GAIN);
  const gained = nextEnergy - state.energy;

  const genLog = createLogEntry(
    state.turnCount + 1,
    'SYSTEM',
    `สับคัตเอาต์เครื่องปั่นไฟดีเซลชั้น B1 สำเร็จ! ฟื้นฟูพลังงานลิฟต์ +${gained}% (ใช้งานได้ 1 ครั้งต่อกะ)`,
    `พลังงาน +${gained}%`
  );

  let nextState: GameState = {
    ...state,
    energy: nextEnergy,
    b1GeneratorUsed: true,
    floorStatuses: {
      ...state.floorStatuses,
      0: 'NORMAL',
    },
    turnCount: state.turnCount + 1,
    investigationLog: [...state.investigationLog, genLog],
  };

  nextState = evaluateGameState(nextState);
  return nextState;
}

export function useEmergencySystem(state: GameState): GameState {
  if (state.gameStatus !== 'PLAYING') return state;

  if (!canAfford(state.energy, ENERGY_COSTS.EMERGENCY_SYSTEM)) {
    const noEnergyLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      `พลังงานไม่เพียงพอสำหรับเปิดระบบฉุกเฉิน (ต้องการ ${ENERGY_COSTS.EMERGENCY_SYSTEM} พลังงาน)`
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, noEnergyLog],
    };
  }

  const nextEnergy = deductEnergy(state.energy, ENERGY_COSTS.EMERGENCY_SYSTEM);
  const nextSafety = applySafetyDelta(state.safety, +15);

  const clearedEvent = state.currentEvent;
  const nextScheduled = clearedEvent
    ? state.scheduledEvents.map((e) =>
        e.id === clearedEvent.id ? { ...e, resolved: true } : e
      )
    : state.scheduledEvents;
  const nextResolvedIds =
    clearedEvent && !state.resolvedEventIds.includes(clearedEvent.id)
      ? [...state.resolvedEventIds, clearedEvent.id]
      : state.resolvedEventIds;

  const emergencyLog = createLogEntry(
    state.turnCount + 1,
    'SYSTEM',
    'ระบบฉุกเฉินทำงาน: รีเซ็ตเบรกไฮดรอลิก แผ่คลื่นล้างสัญญาณรบกวนอาถรรพ์ และปรับสมดุลความดัน',
    'ความปลอดภัย +15, พลังงาน -15'
  );

  let nextState: GameState = {
    ...state,
    energy: nextEnergy,
    safety: nextSafety,
    currentEvent: null,
    scheduledEvents: nextScheduled,
    resolvedEventIds: nextResolvedIds,
    turnCount: state.turnCount + 1,
    investigationLog: [...state.investigationLog, emergencyLog],
    stats: {
      ...state.stats,
      eventsResolved: state.stats.eventsResolved + (clearedEvent ? 1 : 0),
    },
  };

  nextState = evaluateGameState(nextState);
  return nextState;
}

export function evaluateGameState(state: GameState): GameState {
  return applyWinLossOutcome(state);
}

export function calculateEndingRank(state: GameState): 'S' | 'A' | 'B' | 'C' | 'D' | 'F' {
  if (state.gameStatus === 'LOST' || state.safety <= 0 || state.energy <= 0) {
    return 'F';
  }
  const score = calculateScore(state, state.gameStatus === 'WON');
  return score.grade;
}
