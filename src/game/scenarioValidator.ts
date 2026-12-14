import {
  ALL_FLOORS,
  ENERGY_COSTS,
  GameEvent,
  INITIAL_ENERGY,
  Mission,
  Passenger,
} from '../types/game';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateScenario(
  passengers: Passenger[],
  events: GameEvent[],
  mission: Mission,
  activeFloors: number[] = [...ALL_FLOORS]
): ValidationResult {
  const errors: string[] = [];
  const validFloorSet = new Set<number>(activeFloors);

  // 1. Passenger count check (6 to 11 scaling with shaft size)
  if (passengers.length < 6 || passengers.length > 11) {
    errors.push(`Invalid passenger count: ${passengers.length} (expected 6-11)`);
  }

  // 2. Duplicate templateIds check
  const templateIds = new Set<string>();
  for (const p of passengers) {
    if (templateIds.has(p.templateId)) {
      errors.push(`Duplicate passenger templateId: ${p.templateId}`);
    }
    templateIds.add(p.templateId);
  }

  // 3. Valid floors inside activeFloors and distinct destinations
  for (const p of passengers) {
    if (!validFloorSet.has(p.floorAppearing)) {
      errors.push(`Passenger ${p.id} has invalid appearing floor: ${p.floorAppearing}`);
    }
    if (!validFloorSet.has(p.requestedFloor)) {
      errors.push(`Passenger ${p.id} has invalid destination floor: ${p.requestedFloor}`);
    }
    if (p.floorAppearing === p.requestedFloor) {
      errors.push(`Passenger ${p.id} has same appearing and destination floor: ${p.floorAppearing}`);
    }
  }

  // 4. At least 1 passenger on Floor 1 (starting floor)
  if (!passengers.some((p) => p.floorAppearing === 1)) {
    errors.push('No passenger appears on Floor 1');
  }

  // 5. Danger balance (must have >= 2 dangerous and >= 3 innocent)
  const dangerous = passengers.filter((p) => p.isDangerous);
  const innocent = passengers.filter((p) => !p.isDangerous);
  if (dangerous.length < 2) {
    errors.push(`Scenario has too few dangerous passengers: ${dangerous.length} (expected >= 2)`);
  }
  if (innocent.length < 3) {
    errors.push(`Scenario has too few innocent passengers: ${innocent.length} (expected >= 3)`);
  }

  // 6. Clue availability for dangerous passengers
  for (const p of dangerous) {
    const suspiciousClues = p.inspectionClues.filter((c) => c.isSuspicious);
    if (p.inspectionClues.length < 2 || suspiciousClues.length < 1) {
      errors.push(
        `Dangerous passenger ${p.id} lacks sufficient discoverable suspicious clues`
      );
    }
  }

  // 7. Event count and compatibility check (4 to 7)
  if (events.length < 4 || events.length > 7) {
    errors.push(`Invalid event count: ${events.length} (expected 4-7)`);
  }
  const eventTemplateIds = new Set<string>();
  for (const evt of events) {
    if (eventTemplateIds.has(evt.templateId)) {
      errors.push(`Duplicate event templateId: ${evt.templateId}`);
    }
    eventTemplateIds.add(evt.templateId);
  }
  for (const evt of events) {
    if (evt.incompatibleWith) {
      for (const incId of evt.incompatibleWith) {
        if (eventTemplateIds.has(incId)) {
          errors.push(`Mutually incompatible events generated: ${evt.templateId} & ${incId}`);
        }
      }
    }
  }

  // 8. Mission feasibility accounting for full dynamic shaft sweep + generator reserve
  const totalClues = passengers.reduce((acc, p) => acc + p.inspectionClues.length, 0);
  const minFloor = Math.min(...activeFloors);
  const maxFloor = Math.max(...activeFloors);
  const minTravelSteps = (1 - minFloor) + (maxFloor - minFloor);
  const minTravelEnergy = minTravelSteps * ENERGY_COSTS.TRAVEL_PER_FLOOR;
  const maxAvailableEnergy = INITIAL_ENERGY + ENERGY_COSTS.B1_GENERATOR_GAIN;

  if (mission.type === 'PASSENGER_RESCUE') {
    const target = passengers.find((p) => p.id === mission.targetPassengerId);
    if (!target) {
      errors.push('PASSENGER_RESCUE mission target passenger not found');
    } else if (target.isDangerous) {
      errors.push('PASSENGER_RESCUE mission target cannot be dangerous');
    }
  } else if (mission.type === 'INVESTIGATION') {
    const req = mission.requiredCluesCount ?? 4;
    if (totalClues < req) {
      errors.push(`INVESTIGATION requires ${req} clues but only ${totalClues} exist`);
    }
    const minInspectEnergy = req * ENERGY_COSTS.INSPECT;
    if (minInspectEnergy + minTravelEnergy > maxAvailableEnergy) {
      errors.push(
        `INVESTIGATION minimum energy (${minInspectEnergy + minTravelEnergy}) exceeds available energy`
      );
    }
  } else if (mission.type === 'POWER_CONSERVATION') {
    const minEnd = mission.minEnergyOnFinish ?? 15;
    if (maxAvailableEnergy - minTravelEnergy * 2 < minEnd) {
      errors.push('POWER_CONSERVATION energy threshold is unachievable');
    }
  } else if (mission.type === 'STANDARD_SHIFT') {
    const reqDel = mission.requiredDeliveries ?? 2;
    if (reqDel > innocent.length) {
      errors.push(
        `STANDARD_SHIFT requires ${reqDel} deliveries but only ${innocent.length} innocent passengers exist`
      );
    }
  }

  // 9. Resource feasibility
  if (minTravelEnergy > INITIAL_ENERGY) {
    errors.push(`Insufficient initial energy to traverse ${activeFloors.length} floors`);
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
