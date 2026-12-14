import { ENERGY_COSTS, GameState, LogEntry, Passenger } from '../types/game';
import { applySafetyDelta, canAfford, deductEnergy } from './resourceSystem';
import { applyWinLossOutcome } from './winLossEvaluator';

export function createLogEntry(
  sequence: number,
  type: LogEntry['type'],
  text: string,
  details?: string
): LogEntry {
  const hours = String(2 + Math.floor(sequence / 10)).padStart(2, '0');
  const minutes = String((sequence * 7) % 60).padStart(2, '0');
  const seconds = String((sequence * 19) % 60).padStart(2, '0');
  const timestamp = `${hours}:${minutes}:${seconds}`;

  return {
    id: `log_${sequence}_${type}_${Math.random().toString(36).substring(2, 6)}`,
    sequence,
    timestamp,
    type,
    text,
    details,
  };
}

export function getCurrentPassenger(state: GameState): Passenger | null {
  if (!state.currentPassengerId) return null;
  return state.passengers.find((p) => p.id === state.currentPassengerId) || null;
}

export function inspectPassenger(state: GameState): GameState {
  if (state.gameStatus !== 'PLAYING') return state;
  const current = getCurrentPassenger(state);
  if (!current || current.status !== 'waiting') {
    return state;
  }

  // Prevent repeated inspection exploit if all clues on this passenger are already revealed
  const hasMoreClues = current.inspectionClues.some((c) => !c.revealed);
  if (!hasMoreClues) {
    const doneLog = createLogEntry(
      state.turnCount + 1,
      'SYSTEM',
      `[${current.identifier}] ถูกตรวจค้นครบทุกจุดแล้ว (ไม่มีเบาะแสเพิ่มเติม)`
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, doneLog],
    };
  }

  if (!canAfford(state.energy, ENERGY_COSTS.INSPECT)) {
    const errorLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      'พลังงานไม่เพียงพอสำหรับการตรวจค้นอย่างละเอียด (ต้องการ 10 พลังงาน)'
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, errorLog],
    };
  }

  const nextEnergy = deductEnergy(state.energy, ENERGY_COSTS.INSPECT);
  let revealedClueId: string | null = null;
  let clueRevealedText: string | null = null;
  let clueSourceLabel: string | null = null;
  let hasSuspiciousClue = false;

  const updatedClues = current.inspectionClues.map((c, idx) => {
    if (idx === current.inspectionIndex && !c.revealed) {
      revealedClueId = c.id;
      clueRevealedText = `${c.title}: ${c.description}`;
      clueSourceLabel = `${c.source} · ความมั่นใจ${c.confidence}`;
      if (c.isSuspicious) hasSuspiciousClue = true;
      return { ...c, revealed: true };
    }
    return c;
  });

  const nextIndex = Math.min(
    current.inspectionClues.length,
    current.inspectionIndex + (clueRevealedText ? 1 : 0)
  );

  const updatedPassenger: Passenger = {
    ...current,
    inspectionClues: updatedClues,
    inspectionIndex: nextIndex,
    revealedRisk: current.revealedRisk || hasSuspiciousClue || nextIndex >= current.inspectionClues.length,
  };

  const updatedPassengers = state.passengers.map((p) =>
    p.id === current.id ? updatedPassenger : p
  );

  // Deduplicated clue tracking
  const isNewClue =
    revealedClueId !== null && !state.discoveredClueIds.includes(revealedClueId);
  const nextDiscoveredClueIds = isNewClue
    ? [...state.discoveredClueIds, revealedClueId!]
    : state.discoveredClueIds;

  const logText = clueRevealedText
    ? `ผลการตรวจสอบ [${current.identifier}]: ${clueRevealedText}`
    : `ตรวจสอบ [${current.identifier}] เพิ่มเติม: ไม่พบหลักฐานทางกายภาพใหม่`;

  const newLog = createLogEntry(
    state.turnCount + 1,
    'INVESTIGATION',
    logText,
    clueSourceLabel || (clueRevealedText ? 'ตรวจค้นสำเร็จ' : 'ข้อมูลครบแล้ว')
  );

  const nextState: GameState = {
    ...state,
    energy: nextEnergy,
    turnCount: state.turnCount + 1,
    passengers: updatedPassengers,
    discoveredClueIds: nextDiscoveredClueIds,
    investigationLog: [...state.investigationLog, newLog],
    stats: {
      ...state.stats,
      totalInspected: state.stats.totalInspected + 1,
      cluesDiscovered: nextDiscoveredClueIds.length,
    },
  };

  return applyWinLossOutcome(nextState);
}

export function questionPassenger(state: GameState): GameState {
  if (state.gameStatus !== 'PLAYING') return state;
  const current = getCurrentPassenger(state);
  if (!current || current.status !== 'waiting') {
    return state;
  }

  // Prevent infinite energy drain on exhausted dialogue
  if (current.currentQuestionIndex >= current.questionResponses.length) {
    const doneLog = createLogEntry(
      state.turnCount + 1,
      'PASSENGER',
      `${current.name} ก้มหน้านิ่ง ไม่ตอบสนองต่อคำถามเพิ่มเติม`
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, doneLog],
    };
  }

  if (!canAfford(state.energy, ENERGY_COSTS.QUESTION)) {
    const errorLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      'พลังงานไม่เพียงพอสำหรับการซักถามผ่านอินเตอร์คอม (ต้องการ 5 พลังงาน)'
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, errorLog],
    };
  }

  const nextEnergy = deductEnergy(state.energy, ENERGY_COSTS.QUESTION);
  const responseText = current.questionResponses[current.currentQuestionIndex];
  const nextQIndex = current.currentQuestionIndex + 1;

  const updatedPassenger: Passenger = {
    ...current,
    currentQuestionIndex: nextQIndex,
  };

  const updatedPassengers = state.passengers.map((p) =>
    p.id === current.id ? updatedPassenger : p
  );

  const newLog = createLogEntry(
    state.turnCount + 1,
    'PASSENGER',
    `ซักถาม [${current.identifier}]: ${responseText}`,
    `คำถาม ${nextQIndex}/${current.questionResponses.length}`
  );

  const nextState: GameState = {
    ...state,
    energy: nextEnergy,
    turnCount: state.turnCount + 1,
    passengers: updatedPassengers,
    investigationLog: [...state.investigationLog, newLog],
    stats: {
      ...state.stats,
      totalQuestioned: state.stats.totalQuestioned + 1,
    },
  };

  return applyWinLossOutcome(nextState);
}

export function admitPassenger(state: GameState): GameState {
  if (state.gameStatus !== 'PLAYING') return state;
  const current = getCurrentPassenger(state);
  if (!current || current.status !== 'waiting') {
    return state;
  }

  // Prevent duplicate handling
  if (state.handledPassengerIds.includes(current.id)) {
    return state;
  }

  if (state.passengersInCabin.length >= state.elevatorCapacity) {
    const fullLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      `ลิฟต์เต็มความจุแล้ว (${state.passengersInCabin.length}/${state.elevatorCapacity}) ไม่สามารถรับผู้โดยสารเพิ่มได้`
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, fullLog],
    };
  }

  const nextSafety = applySafetyDelta(state.safety, current.admitSafetyEffect);
  let nextEnergy = state.energy;
  if (current.energyBonusOnAdmit) {
    nextEnergy = Math.min(100, state.energy + current.energyBonusOnAdmit);
  }

  const admittedPassenger: Passenger = {
    ...current,
    status: 'admitted',
  };

  const updatedCabin = [...state.passengersInCabin, admittedPassenger];
  const updatedPassengers = state.passengers.map((p) =>
    p.id === current.id ? admittedPassenger : p
  );

  const decisionLog = createLogEntry(
    state.turnCount + 1,
    'DECISION',
    `ตัดสินใจ: อนุญาตให้ [${current.name} (${current.identifier})] เข้าสู่ลิฟต์`
  );

  const effectLog = createLogEntry(
    state.turnCount + 2,
    current.isDangerous ? 'CRITICAL' : 'SYSTEM',
    current.admitLogText,
    `ความปลอดภัย: ${current.admitSafetyEffect >= 0 ? '+' : ''}${current.admitSafetyEffect}${
      current.energyBonusOnAdmit ? `, พลังงาน +${current.energyBonusOnAdmit}` : ''
    }`
  );

  const extraLogs: LogEntry[] = [];
  const nextIncidents = [...state.majorIncidents];
  let criticalCause = state.criticalDecisionCause;

  if (current.isDangerous) {
    nextIncidents.push(
      `รับสิ่งแปลกปลอม [${current.name} - ${current.trueIdentity}] เข้าลิฟต์ (ความปลอดภัย ${current.admitSafetyEffect})`
    );
    criticalCause = `อนุญาตให้ [${current.name}] ซึ่งเป็นสิ่งแปลกปลอมเข้าสู่ห้องโดยสาร`;

    if (
      state.mission.type === 'SECURITY_PROTOCOL' &&
      state.stats.dangerousAdmitted + 1 === (state.mission.maxDangerousAllowed ?? 1)
    ) {
      extraLogs.push(
        createLogEntry(
          state.turnCount + 3,
          'WARNING',
          `คำเตือนมาตรการความปลอดภัย: รับผู้ต้องสงสัยแล้ว ${state.stats.dangerousAdmitted + 1}/${state.mission.maxDangerousAllowed} ราย หากพลาดอีกครั้งภารกิจจะล้มเหลว!`
        )
      );
    }
  }

  const nextWaiting = updatedPassengers.find(
    (p) => p.floorAppearing === state.currentFloor && p.status === 'waiting'
  );

  const tipCredits = !current.isDangerous && current.cabinTrait === 'VIP' ? 5 : 0;

  const nextState: GameState = {
    ...state,
    safety: nextSafety,
    energy: nextEnergy,
    earnedCredits: (state.earnedCredits || 0) + tipCredits,
    passengersInCabin: updatedCabin,
    passengers: updatedPassengers,
    handledPassengerIds: [...state.handledPassengerIds, current.id],
    majorIncidents: nextIncidents,
    criticalDecisionCause: criticalCause,
    currentPassengerId: nextWaiting ? nextWaiting.id : null,
    turnCount: state.turnCount + 2 + extraLogs.length,
    investigationLog: [...state.investigationLog, decisionLog, effectLog, ...extraLogs],
    shiftProgress: {
      ...state.shiftProgress,
      current: state.shiftProgress.current + 1,
    },
    stats: {
      ...state.stats,
      admittedCount: state.stats.admittedCount + 1,
      dangerousAdmitted:
        state.stats.dangerousAdmitted + (current.isDangerous ? 1 : 0),
      incorrectDecisions:
        state.stats.incorrectDecisions + (current.isDangerous ? 1 : 0),
    },
  };

  return applyWinLossOutcome(nextState);
}

export function rejectPassenger(state: GameState): GameState {
  if (state.gameStatus !== 'PLAYING') return state;
  const current = getCurrentPassenger(state);
  if (!current || current.status !== 'waiting') {
    return state;
  }

  // Prevent duplicate handling
  if (state.handledPassengerIds.includes(current.id)) {
    return state;
  }

  const nextSafety = applySafetyDelta(state.safety, current.rejectSafetyEffect);

  const rejectedPassenger: Passenger = {
    ...current,
    status: 'rejected',
  };

  const updatedPassengers = state.passengers.map((p) =>
    p.id === current.id ? rejectedPassenger : p
  );

  const decisionLog = createLogEntry(
    state.turnCount + 1,
    'DECISION',
    `ตัดสินใจ: ปฏิเสธไม่ให้ [${current.name} (${current.identifier})] เข้าสู่ลิฟต์`
  );

  const effectLog = createLogEntry(
    state.turnCount + 2,
    current.isDangerous ? 'SYSTEM' : 'WARNING',
    current.rejectLogText,
    `ผลกระทบ: ความปลอดภัย ${current.rejectSafetyEffect >= 0 ? '+' : ''}${current.rejectSafetyEffect}`
  );

  const nextIncidents = [...state.majorIncidents];
  let criticalCause = state.criticalDecisionCause;

  if (!current.isDangerous) {
    nextIncidents.push(
      `ปฏิเสธแขกผู้บริสุทธิ์ [${current.name}] นอกลิฟต์ (ความปลอดภัย ${current.rejectSafetyEffect})`
    );
    if (current.isMissionTarget) {
      criticalCause = `ปฏิเสธเป้าหมายภารกิจคุ้มกัน [${current.name}]`;
    }
  } else {
    nextIncidents.push(
      `สกัดกั้น [${current.name} - ${current.trueIdentity}] ไว้ได้สำเร็จ`
    );
  }

  const nextWaiting = updatedPassengers.find(
    (p) => p.floorAppearing === state.currentFloor && p.status === 'waiting'
  );

  const rejectBonusCredits = current.isDangerous ? 15 : 0;

  const nextState: GameState = {
    ...state,
    safety: nextSafety,
    earnedCredits: (state.earnedCredits || 0) + rejectBonusCredits,
    passengers: updatedPassengers,
    handledPassengerIds: [...state.handledPassengerIds, current.id],
    majorIncidents: nextIncidents,
    criticalDecisionCause: criticalCause,
    currentPassengerId: nextWaiting ? nextWaiting.id : null,
    turnCount: state.turnCount + 2,
    investigationLog: [...state.investigationLog, decisionLog, effectLog],
    shiftProgress: {
      ...state.shiftProgress,
      current: state.shiftProgress.current + 1,
    },
    stats: {
      ...state.stats,
      rejectedCount: state.stats.rejectedCount + 1,
      innocentRejected:
        state.stats.innocentRejected + (!current.isDangerous ? 1 : 0),
      incorrectDecisions:
        state.stats.incorrectDecisions + (!current.isDangerous ? 1 : 0),
    },
  };

  return applyWinLossOutcome(nextState);
}
