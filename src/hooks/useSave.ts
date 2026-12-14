import { CURRENT_SAVE_VERSION, GameState } from '../types/game';

const SAVE_KEY_V4 = 'THE_LAST_ELEVATOR_SAVE_V4';
const SAVE_KEY_V3 = 'THE_LAST_ELEVATOR_SAVE_V3';
const SAVE_KEY_V3_BACKUP = 'THE_LAST_ELEVATOR_SAVE_V3_BACKUP';
const SAVE_KEY_V2 = 'THE_LAST_ELEVATOR_SAVE_V2';
const SAVE_KEY_V2_BACKUP = 'THE_LAST_ELEVATOR_SAVE_V2_BACKUP';
const SAVE_KEY_V1 = 'THE_LAST_ELEVATOR_SAVE_V1';
const SAVE_KEY_V1_BACKUP = 'THE_LAST_ELEVATOR_SAVE_V1_BACKUP';

export interface SaveLoadResult {
  state: GameState | null;
  legacyMigratedNotice: string | null;
}

export function saveGameToStorage(
  state: GameState,
  storage: Pick<Storage, 'setItem'> = localStorage
): boolean {
  try {
    const data = JSON.stringify(state);
    storage.setItem(SAVE_KEY_V4, data);
    return true;
  } catch (e) {
    console.error('Failed to save game to localStorage', e);
    return false;
  }
}

export function checkAndHandleLegacyV1Save(
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> = localStorage
): string | null {
  try {
    let notice: string | null = null;

    const v1Raw = storage.getItem(SAVE_KEY_V1);
    if (v1Raw) {
      const parsedV1 = JSON.parse(v1Raw);
      if (parsedV1 && parsedV1.version === 1) {
        if (!storage.getItem(SAVE_KEY_V1_BACKUP)) {
          storage.setItem(SAVE_KEY_V1_BACKUP, v1Raw);
        }
        storage.removeItem(SAVE_KEY_V1);
        notice =
          'ตรวจพบไฟล์บันทึกเวอร์ชัน V0.1 เดิม — ระบบได้สำรองข้อมูลเก่าไว้แล้ว และพร้อมเริ่มกะดึกใหม่ใน V0.6';
      }
    }

    const v2Raw = storage.getItem(SAVE_KEY_V2);
    if (v2Raw) {
      const parsedV2 = JSON.parse(v2Raw);
      if (parsedV2 && parsedV2.version === 2) {
        if (!storage.getItem(SAVE_KEY_V2_BACKUP)) {
          storage.setItem(SAVE_KEY_V2_BACKUP, v2Raw);
        }
        storage.removeItem(SAVE_KEY_V2);
        notice =
          'ตรวจพบไฟล์บันทึกเวอร์ชัน V0.2 เดิม — ระบบได้สำรองข้อมูลเก่าไว้แล้ว และพร้อมเริ่มกะดึกใหม่ใน V0.6';
      }
    }

    const v3Raw = storage.getItem(SAVE_KEY_V3);
    if (v3Raw) {
      const parsedV3 = JSON.parse(v3Raw);
      if (parsedV3 && parsedV3.version === 3) {
        if (!storage.getItem(SAVE_KEY_V3_BACKUP)) {
          storage.setItem(SAVE_KEY_V3_BACKUP, v3Raw);
        }
        storage.removeItem(SAVE_KEY_V3);
        notice =
          'ตรวจพบไฟล์บันทึกเวอร์ชัน V0.3 เดิม — ระบบได้สำรองข้อมูลเก่าไว้แล้ว และพร้อมสำหรับระบบกะดึก & ร้านค้า V0.6';
      }
    }

    return notice;
  } catch {
    return null;
  }
}

export function loadGameFromStorage(
  storage: Pick<Storage, 'getItem' | 'setItem' | 'removeItem'> = localStorage
): SaveLoadResult {
  try {
    const legacyNotice = checkAndHandleLegacyV1Save(storage);
    const data = storage.getItem(SAVE_KEY_V4);
    if (!data) {
      return { state: null, legacyMigratedNotice: legacyNotice };
    }

    const parsed = JSON.parse(data) as GameState;
    if (
      parsed &&
      parsed.version === CURRENT_SAVE_VERSION &&
      typeof parsed.seed === 'string' &&
      parsed.mission &&
      parsed.floorStatuses &&
      typeof parsed.b1GeneratorUsed === 'boolean' &&
      Array.isArray(parsed.passengers) &&
      Array.isArray(parsed.scheduledEvents) &&
      typeof parsed.energy === 'number'
    ) {
      return { state: parsed, legacyMigratedNotice: legacyNotice };
    }
    return { state: null, legacyMigratedNotice: legacyNotice };
  } catch (e) {
    console.error('Failed to load game from localStorage', e);
    return { state: null, legacyMigratedNotice: null };
  }
}

export function hasSavedGameInStorage(
  storage: Pick<Storage, 'getItem'> = localStorage
): boolean {
  try {
    const data = storage.getItem(SAVE_KEY_V4);
    if (!data) return false;
    const parsed = JSON.parse(data) as GameState;
    return !!(
      parsed &&
      parsed.version === CURRENT_SAVE_VERSION &&
      parsed.gameStatus === 'PLAYING' &&
      parsed.floorStatuses &&
      typeof parsed.seed === 'string'
    );
  } catch {
    return false;
  }
}

export function clearSavedGameFromStorage(
  storage: Pick<Storage, 'removeItem'> = localStorage
): void {
  try {
    storage.removeItem(SAVE_KEY_V4);
  } catch {
    // ignore
  }
}
