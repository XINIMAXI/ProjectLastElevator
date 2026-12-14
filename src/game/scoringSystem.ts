import { GameState, PerformanceGrade, ScoreBreakdown } from '../types/game';

export function clampScore(score: number): number {
  return Math.max(0, Math.min(1000, Math.round(score)));
}

export function getGradeFromScore(score: number): PerformanceGrade {
  if (score >= 850) return 'S';
  if (score >= 700) return 'A';
  if (score >= 550) return 'B';
  if (score >= 400) return 'C';
  return 'D';
}

export function evaluateOptionalObjective(state: GameState): boolean {
  const text = state.mission.optionalObjectiveText;
  if (text.includes('70%')) {
    return state.safety > 70;
  }
  if (text.includes('5 จุด')) {
    return state.discoveredClueIds.length >= 5;
  }
  if (text.includes('4 จุด')) {
    return state.discoveredClueIds.length >= 4;
  }
  if (text.includes('ปฏิเสธผู้โดยสารอันตรายได้ทั้งหมด')) {
    const totalDangerous = state.passengers.filter((p) => p.isDangerous).length;
    const rejectedDangerous = state.passengers.filter(
      (p) => p.isDangerous && p.status === 'rejected'
    ).length;
    return totalDangerous > 0 && rejectedDangerous === totalDangerous && state.stats.dangerousAdmitted === 0;
  }
  return state.safety >= 70 && state.stats.dangerousAdmitted === 0;
}

export function calculateScore(state: GameState, isWin: boolean): ScoreBreakdown {
  // 1. Mission completion (+400)
  const missionCompletion = isWin ? state.mission.rewardScore : 0;

  // 2. Successful passenger handling (+50 each, deduplicated via passenger status)
  let successfulHandled = 0;
  for (const p of state.passengers) {
    if (!p.isDangerous && p.status === 'delivered') {
      successfulHandled++;
    } else if (p.isDangerous && p.status === 'rejected') {
      successfulHandled++;
    }
  }
  const passengerHandling = successfulHandled * 50;

  // 3. Important clues discovered (+30 each, strictly from unique discoveredClueIds)
  const cluesDiscovered = state.discoveredClueIds.length * 30;

  // 4. Optional objective (+100 if won and objective satisfied)
  const optionalDone = isWin && evaluateOptionalObjective(state);
  const optionalObjective = optionalDone ? 100 : 0;

  // 5. Remaining safety & energy bonuses (only awarded on victory or partial credit)
  const safetyBonus = isWin ? Math.round(state.safety * 0.8) : 0;
  const energyBonus = isWin ? Math.round(state.energy * 0.8) : 0;

  // 6. Penalties for incorrect decisions
  const dangerousPenalty = state.stats.dangerousAdmitted * 80;
  const innocentRejectPenalty = state.stats.innocentRejected * 50;
  const penalties = dangerousPenalty + innocentRejectPenalty;

  const rawTotal =
    missionCompletion +
    passengerHandling +
    cluesDiscovered +
    optionalObjective +
    safetyBonus +
    energyBonus -
    penalties;

  const totalScore = clampScore(rawTotal);
  const grade = getGradeFromScore(totalScore);

  return {
    missionCompletion,
    passengerHandling,
    cluesDiscovered,
    optionalObjective,
    safetyBonus,
    energyBonus,
    penalties,
    totalScore,
    grade,
  };
}
