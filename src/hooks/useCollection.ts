import { useState, useCallback } from 'react';
import { SHOP_PACKS } from '../data/shopPacks';
import { STORY_CASES } from '../data/storyCases';
import {
  CollectionProgress,
  LoreUnlockNotice,
} from '../types/game';

const COLLECTION_KEY = 'THE_LAST_ELEVATOR_COLLECTION_V1';

const DEFAULT_COLLECTION: CollectionProgress = {
  unlockedFragmentIds: [],
  clearedCaseIds: [],
  encounteredTemplateIds: [],
  totalRunsCompleted: 0,
  hotelCredits: 0,
  purchasedPackIds: [],
};

export function loadCollectionFromStorage(
  storage: Pick<Storage, 'getItem'> = localStorage
): CollectionProgress {
  try {
    const raw = storage.getItem(COLLECTION_KEY);
    if (!raw) return { ...DEFAULT_COLLECTION };
    const parsed = JSON.parse(raw) as Partial<CollectionProgress>;
    return {
      unlockedFragmentIds: Array.isArray(parsed.unlockedFragmentIds)
        ? parsed.unlockedFragmentIds
        : [],
      clearedCaseIds: Array.isArray(parsed.clearedCaseIds)
        ? parsed.clearedCaseIds
        : [],
      encounteredTemplateIds: Array.isArray(parsed.encounteredTemplateIds)
        ? parsed.encounteredTemplateIds
        : [],
      totalRunsCompleted:
        typeof parsed.totalRunsCompleted === 'number'
          ? parsed.totalRunsCompleted
          : 0,
      hotelCredits:
        typeof parsed.hotelCredits === 'number' ? parsed.hotelCredits : 0,
      purchasedPackIds: Array.isArray(parsed.purchasedPackIds)
        ? parsed.purchasedPackIds
        : [],
    };
  } catch {
    return { ...DEFAULT_COLLECTION };
  }
}

export function saveCollectionToStorage(
  progress: CollectionProgress,
  storage: Pick<Storage, 'setItem'> = localStorage
): boolean {
  try {
    storage.setItem(COLLECTION_KEY, JSON.stringify(progress));
    return true;
  } catch {
    return false;
  }
}

export function clearCollectionFromStorage(
  storage: Pick<Storage, 'removeItem'> = localStorage
): void {
  try {
    storage.removeItem(COLLECTION_KEY);
  } catch {
    // ignore
  }
}

export function applyFragmentUnlock(
  progress: CollectionProgress,
  caseId: string | undefined,
  fragmentId: string | undefined,
  templateId?: string
): { nextProgress: CollectionProgress; notice: LoreUnlockNotice | null } {
  const nextEncountered =
    templateId && !progress.encounteredTemplateIds.includes(templateId)
      ? [...progress.encounteredTemplateIds, templateId]
      : progress.encounteredTemplateIds;

  if (!caseId || !fragmentId) {
    return {
      nextProgress:
        nextEncountered !== progress.encounteredTemplateIds
          ? { ...progress, encounteredTemplateIds: nextEncountered }
          : progress,
      notice: null,
    };
  }

  const storyCase = STORY_CASES.find((c) => c.caseId === caseId);
  if (!storyCase) {
    return {
      nextProgress:
        nextEncountered !== progress.encounteredTemplateIds
          ? { ...progress, encounteredTemplateIds: nextEncountered }
          : progress,
      notice: null,
    };
  }

  const alreadyUnlocked = progress.unlockedFragmentIds.includes(fragmentId);
  const nextUnlocked = alreadyUnlocked
    ? progress.unlockedFragmentIds
    : [...progress.unlockedFragmentIds, fragmentId];

  const fragmentObj = storyCase.fragments.find((f) => f.id === fragmentId);
  const notice: LoreUnlockNotice | null =
    !alreadyUnlocked && fragmentObj
      ? {
          id: `lore_${caseId}_${fragmentId}_${Date.now()}`,
          caseId: storyCase.caseId,
          caseCode: storyCase.caseCode,
          caseTitle: storyCase.title,
          fragmentTitle: fragmentObj.title,
          isCaseCleared: false,
        }
      : null;

  return {
    nextProgress: {
      ...progress,
      unlockedFragmentIds: nextUnlocked,
      encounteredTemplateIds: nextEncountered,
    },
    notice,
  };
}

export function resolveCaseInShift(
  progress: CollectionProgress,
  caseId: string | undefined,
  templateId?: string
): { nextProgress: CollectionProgress; notice: LoreUnlockNotice | null; newlyCleared: boolean } {
  const nextEncountered =
    templateId && !progress.encounteredTemplateIds.includes(templateId)
      ? [...progress.encounteredTemplateIds, templateId]
      : progress.encounteredTemplateIds;

  if (!caseId) {
    return {
      nextProgress:
        nextEncountered !== progress.encounteredTemplateIds
          ? { ...progress, encounteredTemplateIds: nextEncountered }
          : progress,
      notice: null,
      newlyCleared: false,
    };
  }

  const storyCase = STORY_CASES.find((c) => c.caseId === caseId);
  if (!storyCase) {
    return {
      nextProgress: progress,
      notice: null,
      newlyCleared: false,
    };
  }

  const alreadyCleared = progress.clearedCaseIds.includes(caseId);
  const allFragIds = storyCase.fragments.map((f) => f.id);
  const mergedFragments = Array.from(
    new Set([...progress.unlockedFragmentIds, ...allFragIds])
  );
  const nextCleared = alreadyCleared
    ? progress.clearedCaseIds
    : [...progress.clearedCaseIds, caseId];

  const nextProgress: CollectionProgress = {
    ...progress,
    unlockedFragmentIds: mergedFragments,
    clearedCaseIds: nextCleared,
    encounteredTemplateIds: nextEncountered,
  };

  const notice: LoreUnlockNotice | null = !alreadyCleared
    ? {
        id: `cleared_${caseId}_${Date.now()}`,
        caseId: storyCase.caseId,
        caseCode: storyCase.caseCode,
        caseTitle: storyCase.title,
        isCaseCleared: true,
        epilogue: storyCase.liberationEpilogue,
      }
    : null;

  return {
    nextProgress,
    notice,
    newlyCleared: !alreadyCleared,
  };
}

export function buyShopPack(
  progress: CollectionProgress,
  packId: string
): { success: boolean; message: string; nextProgress: CollectionProgress } {
  const pack = SHOP_PACKS.find((p) => p.packId === packId);
  if (!pack) {
    return { success: false, message: 'ไม่พบแพ็กที่ต้องการ', nextProgress: progress };
  }
  if (progress.purchasedPackIds.includes(packId)) {
    return { success: false, message: 'คุณปลดล็อคแพ็กนี้แล้ว', nextProgress: progress };
  }
  if (progress.hotelCredits < pack.priceCredits) {
    return {
      success: false,
      message: `เงินรางวัลไม่พอ (ต้องการ ${pack.priceCredits}฿ แต่มี ${progress.hotelCredits}฿)`,
      nextProgress: progress,
    };
  }

  return {
    success: true,
    message: `ซื้อ [${pack.title}] สำเร็จ! ตัวละครและคดีใหม่พร้อมสุ่มเจอในกะถัดไปแล้ว`,
    nextProgress: {
      ...progress,
      hotelCredits: progress.hotelCredits - pack.priceCredits,
      purchasedPackIds: [...progress.purchasedPackIds, packId],
    },
  };
}

export function getNextUndiscoveredFragmentId(
  progress: CollectionProgress,
  caseId: string | undefined
): string | undefined {
  if (!caseId) return undefined;
  const storyCase = STORY_CASES.find((c) => c.caseId === caseId);
  if (!storyCase) return undefined;
  const next = storyCase.fragments.find(
    (f) => !progress.unlockedFragmentIds.includes(f.id)
  );
  return next?.id;
}

export function getRetiredTemplateIds(progress: CollectionProgress): Set<string> {
  const retired = new Set<string>();
  for (const caseId of progress.clearedCaseIds) {
    const c = STORY_CASES.find((sc) => sc.caseId === caseId);
    if (c) {
      c.retiredTemplateIdsOnClear.forEach((tid) => retired.add(tid));
    }
  }
  return retired;
}

export function useCollection() {
  const [collection, setCollection] = useState<CollectionProgress>(() =>
    typeof window !== 'undefined'
      ? loadCollectionFromStorage()
      : { ...DEFAULT_COLLECTION }
  );

  const purchasePack = useCallback(
    (packId: string) => {
      const res = buyShopPack(collection, packId);
      if (res.success) {
        saveCollectionToStorage(res.nextProgress);
        setCollection(res.nextProgress);
      }
      return res;
    },
    [collection]
  );

  const awardShiftOutcome = useCallback(
    (creditsToAdd: number, isWin: boolean) => {
      setCollection((prev) => {
        const next: CollectionProgress = {
          ...prev,
          hotelCredits: prev.hotelCredits + Math.max(0, creditsToAdd),
          totalRunsCompleted: isWin
            ? prev.totalRunsCompleted + 1
            : prev.totalRunsCompleted,
        };
        saveCollectionToStorage(next);
        return next;
      });
    },
    []
  );

  const resetCollection = useCallback(() => {
    clearCollectionFromStorage();
    setCollection({ ...DEFAULT_COLLECTION });
  }, []);

  return {
    collection,
    setCollection,
    purchasePack,
    awardShiftOutcome,
    resetCollection,
  };
}
