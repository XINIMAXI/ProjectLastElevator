import { Clue } from '../types/game';
import { ClueBlueprint } from '../data/passengerTemplates';
import { SeededRandom } from './random';

function interpolateText(
  template: string,
  targetFloor: number,
  roomNumber: string
): string {
  const floorLabel = targetFloor === 0 ? 'B1' : String(targetFloor);
  return template
    .replace(/\{targetFloor\}/g, floorLabel)
    .replace(/\{roomNumber\}/g, roomNumber);
}

export function generatePassengerClues(
  passengerId: string,
  blueprints: ClueBlueprint[],
  targetFloor: number,
  roomNumber: string,
  rng: SeededRandom
): Clue[] {
  // Shuffle order slightly on larger clue pools while keeping all critical clues
  const ordered = blueprints.length > 2 ? rng.shuffle(blueprints) : [...blueprints];

  return ordered.map((bp, idx) => ({
    id: `clue_${passengerId}_${idx + 1}`,
    title: bp.title,
    description: interpolateText(bp.description, targetFloor, roomNumber),
    revealed: false,
    isSuspicious: bp.isSuspicious,
    source: bp.source,
    confidence: bp.confidence,
    linkedFact: bp.linkedFact,
    relatedPassengerId: passengerId,
  }));
}

export function generateQuestionResponses(
  templates: string[],
  targetFloor: number,
  roomNumber: string
): string[] {
  return templates.map((t) => interpolateText(t, targetFloor, roomNumber));
}

export function generatePublicStatement(
  template: string,
  targetFloor: number,
  roomNumber: string
): string {
  return interpolateText(template, targetFloor, roomNumber);
}
