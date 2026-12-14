import { PASSENGER_TEMPLATES, PassengerTemplate } from '../data/passengerTemplates';
import { isTemplateUnlockedForPlayer } from '../data/shopPacks';
import { getStoryCaseById } from '../data/storyCases';
import { getRetiredTemplateIds } from '../hooks/useCollection';
import { ALL_FLOORS, CollectionProgress, Passenger } from '../types/game';
import {
  generatePassengerClues,
  generatePublicStatement,
  generateQuestionResponses,
} from './clueGenerator';
import { SeededRandom } from './random';

function pickValidRoomNumber(floor: number, rng: SeededRandom): string {
  switch (floor) {
    case -1:
      return `B2-0${rng.nextInt(1, 3)}`;
    case 0:
      return `B1-0${rng.nextInt(1, 4)}`;
    case 1:
      return `10${rng.nextInt(1, 4)}`;
    case 2:
      return `20${rng.nextInt(1, 8)}`;
    case 3:
      return `30${rng.nextInt(1, 8)}`;
    case 4:
      return `40${rng.nextInt(1, 6)}`;
    case 5:
      return `50${rng.nextInt(1, 4)}`;
    case 6:
    default:
      return `60${rng.nextInt(1, 3)}`;
  }
}

export function generatePassengers(
  rng: SeededRandom,
  collection?: CollectionProgress,
  activeFloors: number[] = [...ALL_FLOORS],
  activeCaseId: string | null = null
): Passenger[] {
  const floorCount = activeFloors.length;
  const count =
    floorCount <= 4
      ? rng.nextInt(6, 7)
      : floorCount === 5
      ? rng.nextInt(7, 8)
      : floorCount === 6
      ? rng.nextInt(8, 10)
      : rng.nextInt(9, 11);

  const retiredIds = collection ? getRetiredTemplateIds(collection) : new Set<string>();
  const highestFloor = Math.max(...activeFloors);

  // Eligible templates:
  // 1) Never spawn ghosts/culprits permanently retired after liberation.
  // 2) Must be unlocked (Starter Edition or purchased Shop Pack).
  const eligiblePool = PASSENGER_TEMPLATES.filter((t) => {
    if (retiredIds.has(t.templateId)) return false;
    if (!isTemplateUnlockedForPlayer(t.templateId, collection)) return false;
    return true;
  });

  // All ordinary NPCs + benign/hostile non-case-locked travelers
  const ordinaryPool = eligiblePool.filter(
    (t) => t.characterRole === 'ORDINARY_NPC'
  );

  // Key characters belonging ONLY to the selected activeCaseId for this run (if any)
  const activeCaseTemplates = activeCaseId
    ? eligiblePool.filter((t) => t.caseId === activeCaseId)
    : [];

  const selectedTemplates: PassengerTemplate[] = [];
  const usedTemplateIds = new Set<string>();

  // 1. Guarantee first passenger can appear on Floor 1 (prefer Ordinary NPC)
  const floor1Ordinary = ordinaryPool.filter(
    (t) => t.allowedAppearFloors.includes(1) || t.allowedAppearFloors.some((f) => activeFloors.includes(f))
  );
  const firstPool = floor1Ordinary.length > 0 ? floor1Ordinary : eligiblePool;
  const firstTemplate = rng.pickWeighted(
    firstPool.map((item) => ({ item, weight: item.weight }))
  );
  selectedTemplates.push(firstTemplate);
  usedTemplateIds.add(firstTemplate.templateId);

  // 2. If this run has an active Case, inject its key ghost/culprit/witness(es)
  for (const caseTpl of activeCaseTemplates) {
    if (selectedTemplates.length >= count) break;
    if (!usedTemplateIds.has(caseTpl.templateId)) {
      selectedTemplates.push(caseTpl);
      usedTemplateIds.add(caseTpl.templateId);
    }
  }

  // 3. Fill remaining slots with Ordinary NPCs (ensuring >= 2 dangerous-capable candidates)
  let safetyCounter = 0;
  while (selectedTemplates.length < count && safetyCounter < 80) {
    safetyCounter++;
    const dangerousCapableSelected = selectedTemplates.filter((t) =>
      t.modes.some((m) => m.isDangerous)
    ).length;

    const remainingOrdinary = ordinaryPool.filter(
      (t) => !usedTemplateIds.has(t.templateId)
    );
    const remainingNonCaseOrSafe = eligiblePool.filter(
      (t) =>
        !usedTemplateIds.has(t.templateId) &&
        (!t.caseId || t.caseId === activeCaseId)
    );

    let poolToUse: PassengerTemplate[];
    if (dangerousCapableSelected < 2) {
      const dangerPool = remainingNonCaseOrSafe.filter((t) =>
        t.modes.some((m) => m.isDangerous)
      );
      poolToUse =
        dangerPool.length > 0
          ? dangerPool
          : remainingOrdinary.length > 0
          ? remainingOrdinary
          : remainingNonCaseOrSafe;
    } else if (remainingOrdinary.length > 0) {
      poolToUse = remainingOrdinary;
    } else {
      poolToUse = remainingNonCaseOrSafe;
    }

    if (poolToUse.length === 0) break;

    const chosen = rng.pickWeighted(
      poolToUse.map((item) => ({ item, weight: item.weight }))
    );
    selectedTemplates.push(chosen);
    usedTemplateIds.add(chosen.templateId);
  }

  // Shuffle order after index 0
  const tailShuffled = rng.shuffle(selectedTemplates.slice(1));
  const orderedTemplates = [selectedTemplates[0], ...tailShuffled];

  // Track danger balance: guarantee >= 2 dangerous and >= 3 innocent
  let dangerousCount = 0;
  let innocentCount = 0;
  const maxDangerous = Math.max(2, Math.floor(orderedTemplates.length * 0.42));

  const passengers: Passenger[] = orderedTemplates.map((tpl, index) => {
    const id = `pass_${index + 1}_${tpl.templateId}`;
    const name = rng.pick(tpl.namePool);

    // Map appear floor strictly into activeFloors
    const validAppear = tpl.allowedAppearFloors.filter((f) =>
      activeFloors.includes(f)
    );
    const floorAppearing =
      index === 0
        ? 1
        : validAppear.length > 0
        ? rng.pick(validAppear)
        : rng.pick(activeFloors);

    // Map destination floor strictly into activeFloors != floorAppearing
    const validDest = tpl.allowedDestFloors.filter(
      (f) => activeFloors.includes(f) && f !== floorAppearing
    );
    const fallbackDest = activeFloors.filter((f) => f !== floorAppearing);
    const requestedFloor =
      validDest.length > 0
        ? rng.pick(validDest)
        : fallbackDest.length > 0
        ? rng.pick(fallbackDest)
        : floorAppearing === highestFloor
        ? 1
        : highestFloor;

    const availableModes = tpl.modes;
    let chosenMode = availableModes[0];

    if (availableModes.length > 1) {
      const dangerousModes = availableModes.filter((m) => m.isDangerous);
      const innocentModes = availableModes.filter((m) => !m.isDangerous);
      const slotsLeft = orderedTemplates.length - index;

      const guaranteedDangerAhead = orderedTemplates
        .slice(index + 1)
        .filter((t) => t.modes.length === 1 && t.modes[0].isDangerous).length;

      if (
        innocentCount < 3 &&
        slotsLeft <= 3 - innocentCount + 1 &&
        innocentModes.length > 0
      ) {
        chosenMode = rng.pick(innocentModes);
      } else if (
        dangerousCount + guaranteedDangerAhead < 2 &&
        dangerousModes.length > 0
      ) {
        chosenMode = rng.pick(dangerousModes);
      } else if (dangerousCount >= maxDangerous && innocentModes.length > 0) {
        chosenMode = rng.pick(innocentModes);
      } else if (
        tpl.characterRole === 'ORDINARY_NPC' &&
        innocentModes.length > 0 &&
        dangerousCount + guaranteedDangerAhead >= 2 &&
        rng.next() < 0.72
      ) {
        chosenMode = rng.pick(innocentModes);
      } else {
        chosenMode = rng.pick(availableModes);
      }
    }

    if (chosenMode.isDangerous) {
      dangerousCount++;
    } else {
      innocentCount++;
    }

    const roomNumber = pickValidRoomNumber(requestedFloor, rng);
    const clues = generatePassengerClues(
      id,
      chosenMode.clues,
      requestedFloor,
      roomNumber,
      rng
    );

    const publicStatement = generatePublicStatement(
      chosenMode.publicStatementTemplate,
      requestedFloor,
      roomNumber
    );

    const questionResponses = generateQuestionResponses(
      chosenMode.questionResponses,
      requestedFloor,
      roomNumber
    );

    const storyCase = tpl.caseId ? getStoryCaseById(tpl.caseId) : undefined;

    return {
      id,
      templateId: tpl.templateId,
      name,
      identifier: tpl.identifier,
      personality: tpl.personality,
      publicIdentity: tpl.publicIdentity,
      trueIdentity: chosenMode.trueIdentity,
      characterRole: tpl.characterRole,
      caseId: tpl.caseId,
      storyFragmentIds: storyCase ? storyCase.fragments.map((f) => f.id) : undefined,
      floorAppearing,
      requestedFloor,
      visualDescription: tpl.visualDescription,
      normalBehavior: chosenMode.normalBehavior,
      suspiciousBehavior: chosenMode.suspiciousBehavior,
      portraitVariant: tpl.portraitVariant,
      publicStatement,
      isDangerous: chosenMode.isDangerous,
      riskRating: chosenMode.riskRating,
      revealedRisk: false,
      hiddenTraits: [...chosenMode.hiddenTraits],
      correctHandling: chosenMode.isDangerous ? 'reject' : 'admit',
      inspectionClues: clues,
      inspectionIndex: 0,
      questionResponses,
      currentQuestionIndex: 0,
      status: 'waiting',
      admitSafetyEffect: chosenMode.admitSafetyEffect,
      rejectSafetyEffect: chosenMode.rejectSafetyEffect,
      energyBonusOnAdmit: chosenMode.energyBonusOnAdmit,
      energyBonusOnDeliver: chosenMode.energyBonusOnDeliver,
      cabinTrait: chosenMode.cabinTrait,
      cabinChaos: chosenMode.cabinChaos,
      admitLogText: chosenMode.admitLogText,
      rejectLogText: chosenMode.rejectLogText,
    };
  });

  return passengers;
}
