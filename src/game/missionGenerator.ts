import { formatFloorLabel, formatFloorRangeLabel } from '../data/floors';
import {
  ALL_FLOORS,
  FINAL_SHIFT_FLOOR,
  Mission,
  MissionType,
  Passenger,
} from '../types/game';
import { SeededRandom } from './random';

const MISSION_TYPES: { item: MissionType; weight: number }[] = [
  { item: 'STANDARD_SHIFT', weight: 22 },
  { item: 'SECURITY_PROTOCOL', weight: 20 },
  { item: 'POWER_CONSERVATION', weight: 18 },
  { item: 'PASSENGER_RESCUE', weight: 20 },
  { item: 'INVESTIGATION', weight: 20 },
];

export function generateMission(
  passengers: Passenger[],
  rng: SeededRandom,
  forcedType?: MissionType,
  activeFloors: number[] = [...ALL_FLOORS],
  finalShiftFloor: number = FINAL_SHIFT_FLOOR
): Mission {
  const innocentPassengers = passengers.filter((p) => !p.isDangerous);
  const dangerousPassengers = passengers.filter((p) => p.isDangerous);
  const totalClues = passengers.reduce(
    (sum, p) => sum + p.inspectionClues.length,
    0
  );

  let type: MissionType = forcedType || rng.pickWeighted(MISSION_TYPES);

  if (type === 'PASSENGER_RESCUE' && innocentPassengers.length === 0) {
    type = 'STANDARD_SHIFT';
  }
  if (type === 'INVESTIGATION' && totalClues < 4) {
    type = 'STANDARD_SHIFT';
  }

  const missionId = `MSN-${rng.nextInt(100, 999)}`;
  const finalLabel = formatFloorLabel(finalShiftFloor);
  const rangeLabel = formatFloorRangeLabel(activeFloors);
  const floorCount = activeFloors.length;

  const optionalPool: string[] = [
    'รักษาความปลอดภัยหลังจบกะให้สูงกว่า 70%',
    'ค้นพบเบาะแสเพิ่มเติมอย่างน้อย 5 จุด',
    'ปฏิเสธผู้โดยสารอันตรายได้ทั้งหมดโดยไม่พลาด',
  ];
  const optionalObjectiveText = rng.pick(optionalPool);

  switch (type) {
    case 'SECURITY_PROTOCOL': {
      const maxDangerousAllowed = dangerousPassengers.length >= 2 ? 1 : 0;
      return {
        id: missionId,
        type,
        title: 'มาตรการรักษาความปลอดภัยเข้มงวด (Security Protocol)',
        description:
          'คืนนี้ตรวจพบสัญญาณสิ่งแปลกปลอมแฝงตัวทั่วทุกชั้น จงคัดกรองผู้โดยสารอย่างเข้มงวดและควบคุมความปลอดภัยให้ได้',
        primaryObjectiveText: `คัดกรองผู้โดยสารทั้งหมด เยี่ยมครบชั้น ${rangeLabel} รับสิ่งอันตรายได้ไม่เกิน ${maxDangerousAllowed} ราย และจบกะที่${finalLabel}`,
        optionalObjectiveText,
        optionalCompleted: false,
        failureConditionsText: `รับผู้โดยสารอันตรายเกิน ${maxDangerousAllowed} ราย หรือความปลอดภัย/พลังงานหมด`,
        completionConditionsText: `ดำเนินการผู้โดยสารทั้งหมดครบ เยี่ยมครบ ${floorCount} ชั้น และอยู่บน${finalLabel}`,
        rewardScore: 400,
        maxDangerousAllowed,
      };
    }

    case 'POWER_CONSERVATION': {
      const minEnergyOnFinish = 15;
      return {
        id: missionId,
        type,
        title: 'แผนประหยัดพลังงานฉุกเฉิน (Power Conservation)',
        description:
          'เครื่องปั่นไฟสำรองของโรงแรมมีขีดจำกัด จงวางแผนเส้นทางผ่านชั้น B1 และตรวจค้นเฉพาะจุดที่จำเป็น',
        primaryObjectiveText: `ปฏิบัติภารกิจครบชั้น ${rangeLabel} จัดการผู้โดยสารทั้งหมด และจบกะที่${finalLabel} โดยเหลือพลังงานอย่างน้อย ${minEnergyOnFinish}%`,
        optionalObjectiveText,
        optionalCompleted: false,
        failureConditionsText:
          'พลังงานเหลือ 0% หรือจบกะโดยพลังงานต่ำกว่าเกณฑ์ที่กำหนด',
        completionConditionsText: `จบกะที่${finalLabel} พร้อมพลังงาน >= ${minEnergyOnFinish}%`,
        rewardScore: 400,
        minEnergyOnFinish,
      };
    }

    case 'PASSENGER_RESCUE': {
      const target = rng.pick(innocentPassengers);
      target.isMissionTarget = true;
      const appearLabel = formatFloorLabel(target.floorAppearing);
      const destLabel = formatFloorLabel(target.requestedFloor);
      return {
        id: missionId,
        type,
        title: `ภารกิจคุ้มกันแขกสำคัญ (${target.name})`,
        description: `ได้รับแจ้งด่วนให้ช่วยเหลือ [${target.name} - ${target.identifier}] จาก${appearLabel} ไปส่งที่${destLabel} อย่างปลอดภัย`,
        primaryObjectiveText: `รับและส่ง [${target.name}] ถึง${destLabel} ให้สำเร็จ เยี่ยมครบ ${floorCount} ชั้น และจบกะที่${finalLabel}`,
        optionalObjectiveText,
        optionalCompleted: false,
        failureConditionsText: `ปฏิเสธหรือทำอันตรายต่อ [${target.name}] หรือความปลอดภัย/พลังงานหมด`,
        completionConditionsText: `ส่ง [${target.name}] สำเร็จ เคลียร์ผู้โดยสารครบ และอยู่บน${finalLabel}`,
        rewardScore: 400,
        targetPassengerId: target.id,
        targetPassengerName: target.name,
      };
    }

    case 'INVESTIGATION': {
      const requiredCluesCount = Math.min(
        totalClues,
        Math.max(4, Math.min(6, Math.ceil(passengers.length * 0.55)))
      );
      return {
        id: missionId,
        type,
        title: 'ภารกิจสืบสวนเจาะลึก (Deep Investigation)',
        description:
          'ฝ่ายบริหารต้องการหลักฐานเหตุการณ์ผิดปกติในคืนนี้ จงใช้ระบบตรวจค้นเก็บข้อมูลเบาะแสให้ครบตามเป้าก่อนปิดกะ',
        primaryObjectiveText: `ค้นพบเบาะแสอย่างน้อย ${requiredCluesCount} จุด จัดการผู้โดยสารทั้งหมด และจบกะที่${finalLabel}`,
        optionalObjectiveText,
        optionalCompleted: false,
        failureConditionsText:
          'พลังงานหมดก่อนเก็บหลักฐานครบ หรือความปลอดภัยลดลงเหลือ 0%',
        completionConditionsText: `พบเบาะแส >= ${requiredCluesCount} จุด เคลียร์ผู้โดยสารครบ และอยู่บน${finalLabel}`,
        rewardScore: 400,
        requiredCluesCount,
      };
    }

    case 'STANDARD_SHIFT':
    default: {
      const requiredDeliveries = Math.max(
        2,
        Math.min(innocentPassengers.length, Math.ceil(innocentPassengers.length * 0.55))
      );
      return {
        id: missionId,
        type: 'STANDARD_SHIFT',
        title: 'ปฏิบัติหน้าที่กะดึกมาตรฐาน (Standard Shift)',
        description:
          'ควบคุมลิฟต์รับส่งแขกในกะดึกให้ปลอดภัย ปฏิเสธผู้แอบอ้าง และนำผู้โดยสารที่แท้จริงส่งถึงชั้นปลายทาง',
        primaryObjectiveText: `ส่งผู้โดยสารบริสุทธิ์อย่างน้อย ${requiredDeliveries} คน เคลียร์ทุกชั้น (${rangeLabel}) และปิดกะที่${finalLabel}`,
        optionalObjectiveText,
        optionalCompleted: false,
        failureConditionsText:
          'ความปลอดภัยหรือพลังงานลดลงเหลือ 0%',
        completionConditionsText: `ส่งผู้โดยสาร >= ${requiredDeliveries} คน เคลียร์ผู้โดยสารครบ และอยู่บน${finalLabel}`,
        rewardScore: 400,
        requiredDeliveries,
      };
    }
  }
}
