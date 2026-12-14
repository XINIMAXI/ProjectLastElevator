import { formatFloorLabel } from '../data/floors';
import {
  ALL_FLOORS,
  ENERGY_COSTS,
  FINAL_SHIFT_FLOOR,
  GameState,
} from '../types/game';
import { calculateScore, evaluateOptionalObjective } from './scoringSystem';

export interface WinEvaluationResult {
  isWin: boolean;
  reason?: string;
}

export interface LossEvaluationResult {
  isLoss: boolean;
  reason?: string;
  criticalDecisionCause?: string;
}

export function evaluateWinCondition(state: GameState): WinEvaluationResult {
  // Cannot win while an active unresolved event is blocking the system
  if (state.currentEvent !== null) {
    return { isWin: false };
  }

  const activeFloors =
    state.activeFloors && state.activeFloors.length > 0
      ? state.activeFloors
      : [...ALL_FLOORS];
  const finalFloor = state.finalShiftFloor ?? FINAL_SHIFT_FLOOR;

  // Must reach final shift destination floor
  if (state.currentFloor !== finalFloor) {
    return { isWin: false };
  }

  // Must have visited all active floors
  const allFloorsVisited = activeFloors.every((f) =>
    state.completedFloors.includes(f)
  );
  if (!allFloorsVisited) {
    return { isWin: false };
  }

  // All passengers must be processed (none waiting) and cabin must be emptied at destinations
  const allProcessed = state.passengers.every((p) => p.status !== 'waiting');
  if (!allProcessed || state.passengersInCabin.length > 0) {
    return { isWin: false };
  }

  const finalLabel = formatFloorLabel(finalFloor);
  const { mission, stats } = state;

  switch (mission.type) {
    case 'STANDARD_SHIFT': {
      const req = mission.requiredDeliveries ?? 2;
      if (stats.deliveredCount < req) {
        return { isWin: false };
      }
      return {
        isWin: true,
        reason: `เสร็จสิ้นกะดึกมาตรฐาน! คุณนำส่งผู้โดยสารบริสุทธิ์ถึงปลายทาง ${stats.deliveredCount} คน ตรวจครบทั้ง ${activeFloors.length} ชั้น และปิดสวิตช์ลิฟต์ที่${finalLabel}สำเร็จ`,
      };
    }

    case 'SECURITY_PROTOCOL': {
      const maxDanger = mission.maxDangerousAllowed ?? 1;
      if (stats.dangerousAdmitted > maxDanger) {
        return { isWin: false };
      }
      return {
        isWin: true,
        reason: `ปฏิบัติตามมาตรการความปลอดภัยสำเร็จ! คุณสกัดกั้นสิ่งแปลกปลอมไว้ได้และปิดกะที่${finalLabel}อย่างมั่นคง`,
      };
    }

    case 'POWER_CONSERVATION': {
      const minE = mission.minEnergyOnFinish ?? 15;
      if (state.energy < minE) {
        return { isWin: false };
      }
      return {
        isWin: true,
        reason: `แผนประหยัดพลังงานสำเร็จ! คุณควบคุมลิฟต์ครบทุกชั้นและปิดกะที่${finalLabel} โดยมีพลังงานคงเหลือ ${state.energy}%`,
      };
    }

    case 'PASSENGER_RESCUE': {
      const target = state.passengers.find(
        (p) => p.id === mission.targetPassengerId
      );
      if (!target || target.status !== 'delivered') {
        return { isWin: false };
      }
      return {
        isWin: true,
        reason: `ภารกิจคุ้มกันสำเร็จ! คุณนำส่ง [${target.name}] ถึง${formatFloorLabel(target.requestedFloor)} อย่างปลอดภัยและปิดกะดึกที่${finalLabel}เรียบร้อย`,
      };
    }

    case 'INVESTIGATION': {
      const reqClues = mission.requiredCluesCount ?? 4;
      if (state.discoveredClueIds.length < reqClues) {
        return { isWin: false };
      }
      return {
        isWin: true,
        reason: `ภารกิจสืบสวนเจาะลึกสำเร็จ! คุณรวบรวมเบาะแสสำคัญได้ ${state.discoveredClueIds.length} จุดและปิดกะดึกที่${finalLabel}สำเร็จ`,
      };
    }

    default:
      return {
        isWin: true,
        reason: `เสร็จสิ้นกะดึกและสับสวิตช์ปิดลิฟต์เที่ยวสุดท้ายที่${finalLabel}ได้สำเร็จ`,
      };
  }
}

export function evaluateLossCondition(state: GameState): LossEvaluationResult {
  // 1. Safety reaches 0
  if (state.safety <= 0) {
    return {
      isLoss: true,
      reason:
        'ความปลอดภัยลดลงเหลือ 0% — อาถรรพ์โรงแรมและสิ่งแปลกปลอมเข้าครอบงำระบบลิฟต์จนเกิดโศกนาฏกรรม',
      criticalDecisionCause:
        state.criticalDecisionCause ||
        'การรับผู้โดยสารอันตรายหรือรับมือเหตุฉุกเฉินผิดพลาดจนความปลอดภัยเป็นศูนย์',
    };
  }

  // 2. Mission-specific immediate failure conditions
  const { mission, stats } = state;

  if (mission.type === 'PASSENGER_RESCUE' && mission.targetPassengerId) {
    const target = state.passengers.find(
      (p) => p.id === mission.targetPassengerId
    );
    if (target && target.status === 'rejected') {
      return {
        isLoss: true,
        reason: `ภารกิจคุ้มกันล้มเหลว — คุณปฏิเสธ [${target.name}] ซึ่งเป็นเป้าหมายสำคัญที่ต้องช่วยเหลือ!`,
        criticalDecisionCause: `ตัดสินใจปฏิเสธไม่ให้ [${target.name}] ขึ้นลิฟต์`,
      };
    }
    if (target && target.status === 'eliminated') {
      return {
        isLoss: true,
        reason: `ภารกิจคุ้มกันล้มเหลว — [${target.name}] ถูกฆาตกรหรืออาถรรพ์สังหารภายในห้องโดยสารระหว่างเดินทาง!`,
        criticalDecisionCause: `ปล่อยให้เป้าหมายคุ้มกัน [${target.name}] ถูกสังหารในลิฟต์`,
      };
    }
  }

  if (mission.type === 'SECURITY_PROTOCOL') {
    const maxDanger = mission.maxDangerousAllowed ?? 1;
    if (stats.dangerousAdmitted > maxDanger) {
      return {
        isLoss: true,
        reason: `ละเมิดมาตรการความปลอดภัยร้ายแรง — คุณรับสิ่งแปลกปลอมเข้าลิฟต์เกินขีดจำกัด (${stats.dangerousAdmitted}/${maxDanger})`,
        criticalDecisionCause: `อนุญาตให้ผู้โดยสารอันตรายเข้าลิฟต์เกินกำหนด`,
      };
    }
  }

  // Check if STANDARD_SHIFT target becomes mathematically impossible
  if (mission.type === 'STANDARD_SHIFT') {
    const req = mission.requiredDeliveries ?? 2;
    const stillPossibleDeliveries =
      stats.deliveredCount +
      state.passengersInCabin.filter((p) => !p.isDangerous).length +
      state.passengers.filter((p) => p.status === 'waiting' && !p.isDangerous).length;
    if (stillPossibleDeliveries < req) {
      return {
        isLoss: true,
        reason: `ไม่สามารถทำยอดส่งผู้โดยสารให้ครบ ${req} คนได้อีกต่อไป (ปฏิเสธผู้บริสุทธิ์มากเกินไป)`,
        criticalDecisionCause: 'ปฏิเสธผู้โดยสารบริสุทธิ์จนไม่เหลือพอตามเป้าหมายกะดึก',
      };
    }
  }

  // Check if INVESTIGATION target becomes impossible
  if (mission.type === 'INVESTIGATION') {
    const reqClues = mission.requiredCluesCount ?? 4;
    const waitingPassengers = state.passengers.filter((p) => p.status === 'waiting');
    const remainingDiscoverableClues = waitingPassengers.reduce(
      (acc, p) => acc + p.inspectionClues.filter((c) => !c.revealed).length,
      0
    );
    if (state.discoveredClueIds.length + remainingDiscoverableClues < reqClues) {
      return {
        isLoss: true,
        reason: `ภารกิจสืบสวนล้มเหลว — ผู้โดยสารที่เหลือมีเบาะแสไม่พอที่จะเก็บให้ครบ ${reqClues} จุด`,
        criticalDecisionCause: 'ตัดสินใจรับ/ปฏิเสธผู้โดยสารก่อนสืบค้นเบาะแสให้เพียงพอ',
      };
    }
  }

  const activeFloors =
    state.activeFloors && state.activeFloors.length > 0
      ? state.activeFloors
      : [...ALL_FLOORS];
  const finalFloor = state.finalShiftFloor ?? FINAL_SHIFT_FLOOR;

  // Check if POWER_CONSERVATION failed at final finish state
  if (mission.type === 'POWER_CONSERVATION') {
    const minE = mission.minEnergyOnFinish ?? 15;
    const allProcessed =
      state.passengers.every((p) => p.status !== 'waiting') &&
      state.passengersInCabin.length === 0;
    const allFloorsVisited = activeFloors.every((f) =>
      state.completedFloors.includes(f)
    );
    if (
      allProcessed &&
      allFloorsVisited &&
      state.currentFloor === finalFloor &&
      state.currentEvent === null &&
      state.energy < minE
    ) {
      return {
        isLoss: true,
        reason: `แผนประหยัดพลังงานล้มเหลว — พลังงานคงเหลือ (${state.energy}%) ต่ำกว่าเกณฑ์ขั้นต่ำ ${minE}%`,
        criticalDecisionCause: 'ใช้พลังงานสิ้นเปลืองระหว่างการสืบสวนหรือเดินทางเกินจำเป็น',
      };
    }
  }

  // 3. Energy reaches 0
  if (state.energy <= 0) {
    return {
      isLoss: true,
      reason:
        'พลังงานระบบหมดสิ้น (0%) — มอเตอร์ลิฟต์ดับมืดสนิทและติดค้างอยู่กลางปล่องลิฟต์',
      criticalDecisionCause:
        state.criticalDecisionCause || `ใช้พลังงานหมดก่อนนำลิฟต์เข้าสู่ห้องควบคุม${formatFloorLabel(finalFloor)}`,
    };
  }

  // Softlock guard: if energy < TRAVEL_PER_FLOOR and player cannot recover energy on current floor
  const hasWaitingOnOtherFloor = state.passengers.some(
    (p) => p.status === 'waiting' && p.floorAppearing !== state.currentFloor
  );
  const hasCabinToDeliver = state.passengersInCabin.some(
    (p) => p.requestedFloor !== state.currentFloor
  );
  const needsToReachFinalFloor = state.currentFloor !== finalFloor;
  const needsMoreFloors = !activeFloors.every((f) =>
    state.completedFloors.includes(f)
  );
  const hasWaitingHere = state.passengers.some(
    (p) => p.status === 'waiting' && p.floorAppearing === state.currentFloor
  );
  const canUseB1GeneratorHere = state.currentFloor === 0 && !state.b1GeneratorUsed;

  if (
    state.energy < ENERGY_COSTS.TRAVEL_PER_FLOOR &&
    !hasWaitingHere &&
    !canUseB1GeneratorHere &&
    state.currentEvent === null &&
    (hasWaitingOnOtherFloor || hasCabinToDeliver || needsToReachFinalFloor || needsMoreFloors)
  ) {
    return {
      isLoss: true,
      reason: `พลังงานคงเหลือเพียง ${state.energy}% ไม่พอสำหรับเคลื่อนที่ลิฟต์ (ต้องการอย่างน้อย ${ENERGY_COSTS.TRAVEL_PER_FLOOR}%) ลิฟต์ไม่สามารถไปต่อได้`,
      criticalDecisionCause: 'บริหารพลังงานผิดพลาดจนไม่สามารถเคลื่อนที่สู่ชั้นเป้าหมาย',
    };
  }

  return { isLoss: false };
}

export function applyWinLossOutcome(state: GameState): GameState {
  const lossPreCheck = evaluateLossCondition(state);
  if (
    lossPreCheck.isLoss &&
    (state.safety <= 0 ||
      state.energy < 0 ||
      lossPreCheck.criticalDecisionCause?.includes('ปฏิเสธ') ||
      lossPreCheck.criticalDecisionCause?.includes('สังหาร') ||
      lossPreCheck.criticalDecisionCause?.includes('อันตราย'))
  ) {
    const score = calculateScore(state, false);
    return {
      ...state,
      gameStatus: 'LOST',
      endingReason: lossPreCheck.reason || 'ภารกิจกะดึกล้มเหลว',
      criticalDecisionCause:
        lossPreCheck.criticalDecisionCause || state.criticalDecisionCause,
      scoreBreakdown: score,
      endingRank: score.grade,
    };
  }

  const winCheck = evaluateWinCondition(state);
  if (winCheck.isWin) {
    const optionalDone = evaluateOptionalObjective(state);
    const updatedState: GameState = {
      ...state,
      mission: {
        ...state.mission,
        optionalCompleted: optionalDone,
      },
    };
    const score = calculateScore(updatedState, true);
    return {
      ...updatedState,
      gameStatus: 'WON',
      endingReason: winCheck.reason || 'เสร็จสิ้นกะดึกสำเร็จ',
      scoreBreakdown: score,
      endingRank: score.grade,
    };
  }

  if (lossPreCheck.isLoss) {
    const score = calculateScore(state, false);
    return {
      ...state,
      gameStatus: 'LOST',
      endingReason: lossPreCheck.reason || 'ภารกิจกะดึกล้มเหลว',
      criticalDecisionCause:
        lossPreCheck.criticalDecisionCause || state.criticalDecisionCause,
      scoreBreakdown: score,
      endingRank: score.grade,
    };
  }

  return state;
}
