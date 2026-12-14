import { EVENT_TEMPLATES, EventTemplate } from '../data/eventTemplates';
import { ALL_FLOORS, GameEvent, GameState } from '../types/game';
import { SeededRandom } from './random';

function remapEventFloor(
  desiredFloor: number | undefined,
  activeFloors: number[]
): number | undefined {
  if (desiredFloor === undefined) return undefined;
  if (activeFloors.includes(desiredFloor)) return desiredFloor;
  // Remap out-of-range floor cleanly to nearest valid floor inside activeFloors
  const sorted = [...activeFloors].sort((a, b) => a - b);
  if (desiredFloor > sorted[sorted.length - 1]) return sorted[sorted.length - 1];
  if (desiredFloor < sorted[0]) return sorted[0];
  return sorted[Math.floor(sorted.length / 2)];
}

export function generateEvents(
  rng: SeededRandom,
  activeFloors: number[] = [...ALL_FLOORS],
  activeCaseId: string | null = null
): GameEvent[] {
  const count = rng.nextInt(4, 6);
  const selected: EventTemplate[] = [];
  const usedIds = new Set<string>();
  const excludedIds = new Set<string>();

  // 1. If this run has an activeCaseId, include its signature Case Event first if available
  if (activeCaseId) {
    const caseEventPool = EVENT_TEMPLATES.filter((t) => t.caseId === activeCaseId);
    if (caseEventPool.length > 0) {
      const firstCaseEvt = rng.pick(caseEventPool);
      selected.push(firstCaseEvt);
      usedIds.add(firstCaseEvt.templateId);
      if (firstCaseEvt.incompatibleWith) {
        firstCaseEvt.incompatibleWith.forEach((id) => excludedIds.add(id));
      }
    }
  }

  // 2. Fill remaining slots with everyday ambient/hazard hotel events (not unrelated Case events)
  let attempts = 0;
  while (selected.length < count && attempts < 70) {
    attempts++;
    const pool = EVENT_TEMPLATES.filter(
      (t) =>
        !usedIds.has(t.templateId) &&
        !excludedIds.has(t.templateId) &&
        (!t.caseId || t.caseId === activeCaseId)
    );
    if (pool.length === 0) break;

    const picked = rng.pickWeighted(
      pool.map((item) => ({ item, weight: item.weight }))
    );

    const conflictsWithSelected = selected.some(
      (s) =>
        s.incompatibleWith?.includes(picked.templateId) ||
        picked.incompatibleWith?.includes(s.templateId)
    );
    if (conflictsWithSelected) continue;

    selected.push(picked);
    usedIds.add(picked.templateId);
    if (picked.incompatibleWith) {
      picked.incompatibleWith.forEach((id) => excludedIds.add(id));
    }
  }

  return selected.map((tpl, idx) => {
    const mappedFloor = remapEventFloor(tpl.triggerConditions.floor, activeFloors);
    return {
      id: `evt_${idx + 1}_${tpl.templateId}`,
      templateId: tpl.templateId,
      title: tpl.title,
      subtitle: tpl.subtitle,
      description: tpl.description,
      triggerFloor: mappedFloor,
      triggerConditions: {
        ...tpl.triggerConditions,
        floor: mappedFloor,
      },
      choices: tpl.choices.map((c) => ({ ...c })),
      resolved: false,
      isCritical: tpl.isCritical,
      relatedClueText: tpl.relatedClueText,
      followUpText: tpl.followUpText,
      incompatibleWith: tpl.incompatibleWith ? [...tpl.incompatibleWith] : undefined,
      caseId: tpl.caseId,
    };
  });
}

export function isEventConditionMet(
  event: GameEvent,
  state: GameState,
  targetFloor: number
): boolean {
  if (event.resolved) return false;
  if (state.resolvedEventIds.includes(event.id)) return false;

  const cond = event.triggerConditions;
  if (!cond) return true;

  if (cond.floor !== undefined && cond.floor !== targetFloor) return false;
  if (cond.minTurn !== undefined && state.turnCount < cond.minTurn) return false;
  if (
    cond.minPassengersInCabin !== undefined &&
    state.passengersInCabin.length < cond.minPassengersInCabin
  ) {
    return false;
  }
  if (cond.maxEnergy !== undefined && state.energy > cond.maxEnergy) return false;
  if (cond.maxSafety !== undefined && state.safety > cond.maxSafety) return false;
  if (
    cond.requireDangerousInCabin &&
    !state.passengersInCabin.some((p) => p.isDangerous)
  ) {
    return false;
  }

  return true;
}
