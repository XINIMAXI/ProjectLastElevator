import { GameEvent, GameState, LogEntry } from '../types/game';
import { isEventConditionMet } from './eventGenerator';
import { createLogEntry } from './passengerSystem';
import { applySafetyDelta, deductEnergy } from './resourceSystem';
import { applyWinLossOutcome } from './winLossEvaluator';

export function getEligibleEvent(
  state: GameState,
  targetFloor: number
): GameEvent | null {
  if (state.currentEvent) return null;

  const eligible = state.scheduledEvents.filter((evt) =>
    isEventConditionMet(evt, state, targetFloor)
  );

  if (eligible.length === 0) return null;

  // Deterministic selection from the run's scheduled events
  const index = (state.turnCount + targetFloor) % eligible.length;
  return eligible[index];
}

export function resolveEventChoice(
  state: GameState,
  choiceIndex: number
): GameState {
  if (!state.currentEvent || state.gameStatus !== 'PLAYING') return state;

  const event = state.currentEvent;
  const choice = event.choices[choiceIndex];
  if (!choice) return state;

  if (choice.energyCost > 0 && state.energy < choice.energyCost) {
    const warnLog = createLogEntry(
      state.turnCount + 1,
      'WARNING',
      `พลังงานไม่พอสำหรับตัวเลือกนี้ (ต้องการ ${choice.energyCost} พลังงาน)`
    );
    return {
      ...state,
      turnCount: state.turnCount + 1,
      investigationLog: [...state.investigationLog, warnLog],
    };
  }

  const nextEnergy = deductEnergy(state.energy, choice.energyCost);
  const nextSafety = applySafetyDelta(state.safety, choice.safetyEffect);

  const choiceLog = createLogEntry(
    state.turnCount + 1,
    'EVENT',
    `เหตุการณ์ [${event.title}]: คุณเลือก -> "${choice.text}"`
  );

  const resultLog = createLogEntry(
    state.turnCount + 2,
    choice.safetyEffect < 0 ? 'WARNING' : 'SYSTEM',
    choice.resultLog,
    `ผลกระทบ: ความปลอดภัย ${choice.safetyEffect >= 0 ? '+' : ''}${choice.safetyEffect}, พลังงาน -${choice.energyCost}`
  );

  const extraLogs: LogEntry[] = [];
  if (choice.revealsClueText) {
    extraLogs.push(
      createLogEntry(
        state.turnCount + 3,
        'INVESTIGATION',
        `ข้อมูลจากเหตุการณ์: ${choice.revealsClueText}`,
        'เบาะแสจากระบบสื่อสาร'
      )
    );
  }

  // Mark event resolved in scheduledEvents and resolvedEventIds
  const nextScheduledEvents = state.scheduledEvents.map((e) =>
    e.id === event.id ? { ...e, resolved: true } : e
  );
  const nextResolvedIds = state.resolvedEventIds.includes(event.id)
    ? state.resolvedEventIds
    : [...state.resolvedEventIds, event.id];

  const nextIncidents = [...state.majorIncidents];
  if (choice.safetyEffect < 0 || event.isCritical) {
    nextIncidents.push(
      `เหตุการณ์ [${event.title}] -> ความปลอดภัย ${choice.safetyEffect >= 0 ? '+' : ''}${choice.safetyEffect}`
    );
  }

  const nextState: GameState = {
    ...state,
    energy: nextEnergy,
    safety: nextSafety,
    currentEvent: null,
    scheduledEvents: nextScheduledEvents,
    resolvedEventIds: nextResolvedIds,
    majorIncidents: nextIncidents,
    criticalDecisionCause:
      nextSafety <= 0
        ? `รับมือเหตุการณ์ [${event.title}] จนความปลอดภัยหมดสิ้น`
        : state.criticalDecisionCause,
    turnCount: state.turnCount + 2 + extraLogs.length,
    investigationLog: [...state.investigationLog, choiceLog, resultLog, ...extraLogs],
    stats: {
      ...state.stats,
      eventsResolved: state.stats.eventsResolved + 1,
    },
  };

  return applyWinLossOutcome(nextState);
}
