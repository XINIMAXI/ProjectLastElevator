import { useState, useEffect, useCallback, useRef } from 'react';
import { CollectionProgress, GameSettings, GameState, LoreUnlockNotice } from '../types/game';
import {
  activateB1Generator,
  createInitialState,
  ringSoulBell,
  travelToFloor,
  useEmergencySystem,
} from '../game/gameEngine';
import {
  inspectPassenger,
  questionPassenger,
  admitPassenger,
  rejectPassenger,
  getCurrentPassenger,
  createLogEntry,
} from '../game/passengerSystem';
import { resolveEventChoice } from '../game/eventSystem';
import {
  hasSavedGameInStorage,
  loadGameFromStorage,
  saveGameToStorage,
  clearSavedGameFromStorage,
  checkAndHandleLegacyV1Save,
} from './useSave';
import {
  applyFragmentUnlock,
  getNextUndiscoveredFragmentId,
  loadCollectionFromStorage,
  resolveCaseInShift,
  saveCollectionToStorage,
  useCollection,
} from './useCollection';
import { sounds } from '../game/soundSystem';

function attachLoreNoticeToState(
  nextState: GameState,
  notice: LoreUnlockNotice | null,
  markActiveCaseCleared = false
): GameState {
  if (!notice && !markActiveCaseCleared) return nextState;

  let updatedState: GameState = nextState;
  if (markActiveCaseCleared && !nextState.activeCaseResolved) {
    updatedState = {
      ...nextState,
      activeCaseResolved: true,
      earnedCredits: (nextState.earnedCredits || 0) + 60,
      safety: Math.min(100, nextState.safety + 8),
    };
  }

  if (!notice) return updatedState;

  let logTitle = '';
  let logDetails = notice.caseTitle;

  if (notice.isCaseCleared) {
    logTitle = `★ สมปรารถนา & ปลดปล่อยสำเร็จ: [${notice.caseCode}] ${notice.caseTitle} (+60฿, ความปลอดภัย +8)`;
    logDetails = notice.epilogue || notice.caseTitle;
  } else {
    logTitle = `บันทึกแฟ้มกะดึก [${notice.caseCode}]: ปลดล็อคเบาะแส "${notice.fragmentTitle}"`;
  }

  const loreLog = createLogEntry(
    updatedState.turnCount + 1,
    'LORE',
    logTitle,
    logDetails
  );

  return {
    ...updatedState,
    turnCount: updatedState.turnCount + 1,
    investigationLog: [...updatedState.investigationLog, loreLog],
    recentLoreNotice: notice,
  };
}

function computeEndShiftCredits(state: GameState): number {
  const earnedInShift = state.earnedCredits || 0;
  if (state.gameStatus === 'WON') {
    const rankBonus =
      state.endingRank === 'S'
        ? 120
        : state.endingRank === 'A'
        ? 80
        : state.endingRank === 'B'
        ? 50
        : state.endingRank === 'C'
        ? 30
        : 15;
    return earnedInShift + 120 + rankBonus;
  }
  return Math.max(15, Math.floor(earnedInShift * 0.5) + state.stats.deliveredCount * 10);
}

export function useGame() {
  const {
    collection,
    setCollection,
    purchasePack,
    awardShiftOutcome,
    resetCollection,
  } = useCollection();

  const collectionRef = useRef<CollectionProgress>(collection);
  collectionRef.current = collection;

  const [state, setState] = useState<GameState>(() => {
    const initialCol =
      typeof window !== 'undefined' ? loadCollectionFromStorage() : collection;
    const urlParams =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search)
        : null;
    const autostart = urlParams?.get('autostart') === '1';
    const urlSeed = urlParams?.get('seed') || undefined;

    if (autostart) {
      return createInitialState(true, urlSeed, initialCol);
    }

    return createInitialState(false, urlSeed, initialCol);
  });

  const [selectedFloor, setSelectedFloor] = useState<number>(1);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showCredits, setShowCredits] = useState<boolean>(false);
  const [showArchive, setShowArchive] = useState<boolean>(false);
  const [hasSaveGame, setHasSaveGame] = useState<boolean>(false);
  const [legacyNotice, setLegacyNotice] = useState<string | null>(null);
  const [lastRunPayout, setLastRunPayout] = useState<number | null>(null);
  const recordedEndRunRef = useRef<string | null>(null);

  // Sync state to body dataset for accessibility and verification
  useEffect(() => {
    const bodyState = showArchive
      ? 'archive'
      : state.gameStatus === 'MENU'
      ? 'title'
      : state.gameStatus === 'WON' || state.gameStatus === 'LOST'
      ? 'gameover'
      : state.gameStatus === 'PAUSED'
      ? 'paused'
      : 'playing';
    document.body.dataset.state = bodyState;
  }, [state.gameStatus, showArchive]);

  // Award night shift credits and win counter once per runId
  useEffect(() => {
    if (
      (state.gameStatus === 'WON' || state.gameStatus === 'LOST') &&
      state.runId &&
      recordedEndRunRef.current !== state.runId
    ) {
      recordedEndRunRef.current = state.runId;
      const payout = computeEndShiftCredits(state);
      setLastRunPayout(payout);
      awardShiftOutcome(payout, state.gameStatus === 'WON');
    }
  }, [state, awardShiftOutcome]);

  // Check saved game and legacy save migration on mount
  useEffect(() => {
    const notice = checkAndHandleLegacyV1Save();
    if (notice) {
      setLegacyNotice(notice);
    }
    setHasSaveGame(hasSavedGameInStorage());
  }, []);

  // Autosave game whenever state changes in PLAYING mode
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    if (state.gameStatus === 'PLAYING') {
      saveGameToStorage(state);
      setHasSaveGame(true);
    }
  }, [state]);

  // Ambient sound management
  useEffect(() => {
    if (state.gameStatus === 'PLAYING' && state.settings.soundEnabled) {
      sounds.startCabinHum(state.settings.soundVolume / 100);
    } else {
      sounds.stopCabinHum();
    }
    return () => {
      sounds.stopCabinHum();
    };
  }, [state.gameStatus, state.settings.soundEnabled, state.settings.soundVolume]);

  const playSfx = useCallback((action: () => void) => {
    if (stateRef.current.settings.soundEnabled) {
      action();
    }
  }, []);

  // Synchronously updates persistent fragment / encountered tracking
  const commitCollectionDiscovery = useCallback(
    (
      caseId?: string,
      templateId?: string,
      unlockLoreFragment = true
    ): LoreUnlockNotice | null => {
      const currentCol = collectionRef.current;
      const fragId = unlockLoreFragment
        ? getNextUndiscoveredFragmentId(currentCol, caseId)
        : undefined;
      const { nextProgress, notice } = applyFragmentUnlock(
        currentCol,
        unlockLoreFragment ? caseId : undefined,
        fragId,
        templateId
      );
      if (nextProgress !== currentCol) {
        collectionRef.current = nextProgress;
        saveCollectionToStorage(nextProgress);
        setCollection(nextProgress);
      }
      return notice;
    },
    [setCollection]
  );

  // Permanently liberates/clears the active Case in-shift when player fulfills its condition
  const commitCaseLiberation = useCallback(
    (
      caseId: string | undefined,
      templateId?: string
    ): { notice: LoreUnlockNotice | null; liberated: boolean } => {
      if (!caseId) return { notice: null, liberated: false };
      const currentCol = collectionRef.current;
      const { nextProgress, notice, newlyCleared } = resolveCaseInShift(
        currentCol,
        caseId,
        templateId
      );
      if (nextProgress !== currentCol) {
        collectionRef.current = nextProgress;
        saveCollectionToStorage(nextProgress);
        setCollection(nextProgress);
      }
      return { notice, liberated: newlyCleared || currentCol.clearedCaseIds.includes(caseId) };
    },
    [setCollection]
  );

  const startNewGame = useCallback(
    (customSeed?: string) => {
      clearSavedGameFromStorage();
      const prevSettings = stateRef.current.settings;
      const fresh = createInitialState(true, customSeed, collectionRef.current);
      fresh.settings = { ...prevSettings };
      recordedEndRunRef.current = null;
      setLastRunPayout(null);
      setState(fresh);
      setSelectedFloor(fresh.currentFloor);
      setShowArchive(false);
      setHasSaveGame(false);
      setLegacyNotice(null);
      playSfx(() => sounds.playBell(fresh.settings.soundVolume / 100));
    },
    [playSfx]
  );

  const replaySameSeed = useCallback(() => {
    const currentSeed = stateRef.current.seed;
    startNewGame(currentSeed);
  }, [startNewGame]);

  const continueGame = useCallback(() => {
    const { state: saved, legacyMigratedNotice } = loadGameFromStorage();
    if (legacyMigratedNotice) {
      setLegacyNotice(legacyMigratedNotice);
    }
    if (saved) {
      recordedEndRunRef.current = null;
      setLastRunPayout(null);
      setState(saved);
      setSelectedFloor(saved.currentFloor);
      setShowArchive(false);
      playSfx(() => sounds.playDoorServo(saved.settings.soundVolume / 100));
    }
  }, [playSfx]);

  const handleInspect = useCallback(() => {
    const currentState = stateRef.current;
    const passenger = getCurrentPassenger(currentState);
    const hasRemainingClues =
      passenger !== null && passenger.inspectionClues.some((c) => !c.revealed);
    const canAffordInspect = currentState.energy >= 10;

    const shouldUnlockFragment =
      Boolean(passenger?.caseId) &&
      hasRemainingClues &&
      canAffordInspect &&
      passenger!.inspectionIndex === 0;

    const notice = passenger
      ? commitCollectionDiscovery(
          passenger.caseId,
          passenger.templateId,
          shouldUnlockFragment
        )
      : null;

    setState((prev) => {
      const next = attachLoreNoticeToState(inspectPassenger(prev), notice);
      playSfx(() => sounds.playTypewriter(next.settings.soundVolume / 100));
      return next;
    });
  }, [commitCollectionDiscovery, playSfx]);

  const handleQuestion = useCallback(() => {
    const currentState = stateRef.current;
    const passenger = getCurrentPassenger(currentState);
    const hasQuestionsLeft =
      passenger !== null &&
      passenger.currentQuestionIndex < passenger.questionResponses.length;
    const canAffordQuestion = currentState.energy >= 5;

    const shouldUnlockFragment =
      Boolean(passenger?.caseId) &&
      hasQuestionsLeft &&
      canAffordQuestion &&
      passenger!.currentQuestionIndex === 0;

    const notice = passenger
      ? commitCollectionDiscovery(
          passenger.caseId,
          passenger.templateId,
          shouldUnlockFragment
        )
      : null;

    setState((prev) => {
      const next = attachLoreNoticeToState(questionPassenger(prev), notice);
      playSfx(() => sounds.playClick(next.settings.soundVolume / 100));
      return next;
    });
  }, [commitCollectionDiscovery, playSfx]);

  const handleAdmit = useCallback(() => {
    const currentState = stateRef.current;
    const passenger = getCurrentPassenger(currentState);
    const canFit = currentState.passengersInCabin.length < currentState.elevatorCapacity;
    const isCorrectAdmit = passenger ? !passenger.isDangerous : false;

    const notice =
      passenger && canFit
        ? commitCollectionDiscovery(
            passenger.caseId,
            passenger.templateId,
            Boolean(passenger.caseId && isCorrectAdmit)
          )
        : null;

    setState((prev) => {
      const next = attachLoreNoticeToState(admitPassenger(prev), notice);
      playSfx(() => {
        sounds.playDoorServo(next.settings.soundVolume / 100);
        if (getCurrentPassenger(prev)?.isDangerous) {
          sounds.playWarning(next.settings.soundVolume / 100);
        }
      });
      return next;
    });
  }, [commitCollectionDiscovery, playSfx]);

  const handleReject = useCallback(() => {
    const currentState = stateRef.current;
    const passenger = getCurrentPassenger(currentState);
    const isCorrectReject = passenger ? passenger.isDangerous : false;
    const matchesActiveCase = Boolean(
      passenger &&
        isCorrectReject &&
        passenger.caseId &&
        (!currentState.activeCaseId || passenger.caseId === currentState.activeCaseId)
    );

    let notice: LoreUnlockNotice | null = null;
    let liberated = false;
    if (passenger) {
      if (matchesActiveCase && passenger.caseId) {
        const res = commitCaseLiberation(passenger.caseId, passenger.templateId);
        notice = res.notice;
        liberated = res.liberated;
      } else {
        notice = commitCollectionDiscovery(
          passenger.caseId,
          passenger.templateId,
          Boolean(passenger.caseId && isCorrectReject)
        );
      }
    }

    setState((prev) => {
      const next = attachLoreNoticeToState(
        rejectPassenger(prev),
        notice,
        liberated
      );
      playSfx(() => sounds.playDoorServo(next.settings.soundVolume / 100));
      return next;
    });
  }, [commitCaseLiberation, commitCollectionDiscovery, playSfx]);

  const handleTravel = useCallback(
    (targetFloor: number) => {
      const currentState = stateRef.current;
      const deliveredWitness = currentState.passengersInCabin.find(
        (p) => p.requestedFloor === targetFloor && !p.isDangerous && p.caseId
      );

      let notice: LoreUnlockNotice | null = null;
      let liberated = false;
      if (deliveredWitness && deliveredWitness.caseId) {
        const matchesActiveCase =
          !currentState.activeCaseId ||
          deliveredWitness.caseId === currentState.activeCaseId;
        if (matchesActiveCase) {
          const res = commitCaseLiberation(
            deliveredWitness.caseId,
            deliveredWitness.templateId
          );
          notice = res.notice;
          liberated = res.liberated;
        } else {
          notice = commitCollectionDiscovery(
            deliveredWitness.caseId,
            deliveredWitness.templateId,
            true
          );
        }
      }

      setState((prev) => {
        const traveled = travelToFloor(prev, targetFloor);
        const next = attachLoreNoticeToState(traveled, notice, liberated);
        playSfx(() => {
          sounds.playTravelMotor(next.settings.soundVolume / 100);
          setTimeout(() => {
            sounds.playBell(next.settings.soundVolume / 100);
          }, 400);
        });
        setSelectedFloor(targetFloor);
        return next;
      });
    },
    [commitCaseLiberation, commitCollectionDiscovery, playSfx]
  );

  const handleEmergency = useCallback(() => {
    setState((prev) => {
      const next = useEmergencySystem(prev);
      playSfx(() => sounds.playWarning(next.settings.soundVolume / 100));
      return next;
    });
  }, [playSfx]);

  const handleRingSoulBell = useCallback(() => {
    setState((prev) => {
      const next = ringSoulBell(prev);
      playSfx(() => sounds.playBell(next.settings.soundVolume / 100));
      return next;
    });
  }, [playSfx]);

  const handleActivateB1Generator = useCallback(() => {
    setState((prev) => {
      const next = activateB1Generator(prev);
      playSfx(() => sounds.playBell(next.settings.soundVolume / 100));
      return next;
    });
  }, [playSfx]);

  const handleEventChoice = useCallback(
    (choiceIndex: number) => {
      const currentState = stateRef.current;
      const evt = currentState.currentEvent;
      const choice = evt?.choices[choiceIndex];
      const canAffordChoice = choice
        ? choice.energyCost === 0 || currentState.energy >= choice.energyCost
        : false;
      const shouldResolveCase = Boolean(
        evt?.caseId && canAffordChoice && (choice?.safetyEffect ?? 0) >= 0
      );

      let notice: LoreUnlockNotice | null = null;
      let liberated = false;
      if (shouldResolveCase && evt?.caseId) {
        const res = commitCaseLiberation(evt.caseId, undefined);
        notice = res.notice;
        liberated = res.liberated;
      }

      setState((prev) => {
        const next = attachLoreNoticeToState(
          resolveEventChoice(prev, choiceIndex),
          notice,
          liberated
        );
        playSfx(() => sounds.playClick(next.settings.soundVolume / 100));
        return next;
      });
    },
    [commitCaseLiberation, playSfx]
  );

  const dismissLoreNotice = useCallback(() => {
    setState((prev) => ({
      ...prev,
      recentLoreNotice: null,
    }));
  }, []);

  const updateSettings = useCallback((newSettings: Partial<GameSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...newSettings,
      },
    }));
  }, []);

  const toggleSound = useCallback(() => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        soundEnabled: !prev.settings.soundEnabled,
      },
    }));
  }, []);

  const returnToMainMenu = useCallback(() => {
    setShowArchive(false);
    setState((prev) => ({
      ...prev,
      gameStatus: 'MENU',
      currentScreen: 'TITLE',
    }));
    setHasSaveGame(hasSavedGameInStorage());
  }, []);

  // Keyboard shortcut listener (skip when typing in an input)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (state.gameStatus === 'MENU' && !showSettings && !showCredits && !showArchive) {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          startNewGame();
        }
      } else if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (showArchive) {
          setShowArchive(false);
        } else {
          setShowSettings((s) => !s);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [state.gameStatus, showSettings, showCredits, showArchive, startNewGame]);

  const currentPassenger = getCurrentPassenger(state);

  return {
    state,
    collection,
    lastRunPayout,
    selectedFloor,
    setSelectedFloor,
    currentPassenger,
    showSettings,
    setShowSettings,
    showCredits,
    setShowCredits,
    showArchive,
    setShowArchive,
    hasSaveGame,
    legacyNotice,
    dismissLegacyNotice: () => setLegacyNotice(null),
    dismissLoreNotice,
    purchasePack,
    resetCollection,
    startNewGame,
    replaySameSeed,
    continueGame,
    handleInspect,
    handleQuestion,
    handleAdmit,
    handleReject,
    handleTravel,
    handleEmergency,
    handleRingSoulBell,
    handleActivateB1Generator,
    handleEventChoice,
    updateSettings,
    toggleSound,
    returnToMainMenu,
  };
}
