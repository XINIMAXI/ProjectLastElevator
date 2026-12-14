import React, { useState } from 'react';
import {
  Play,
  RotateCcw,
  Settings,
  Award,
  Hash,
  AlertCircle,
  X,
  BookOpen,
  Coins,
} from 'lucide-react';
import { CollectionProgress, FULL_FLOOR_RANGE } from '../types/game';
import { formatFloorShort } from '../data/floors';
import { STORY_CASES } from '../data/storyCases';

interface MainMenuProps {
  hasSaveGame: boolean;
  collection: CollectionProgress;
  legacyNotice?: string | null;
  onDismissNotice?: () => void;
  onNewGame: (customSeed?: string) => void;
  onContinue: () => void;
  onOpenArchive: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({
  hasSaveGame,
  collection,
  legacyNotice,
  onDismissNotice,
  onNewGame,
  onContinue,
  onOpenArchive,
  onOpenSettings,
  onOpenCredits,
}) => {
  const [showSeedInput, setShowSeedInput] = useState(false);
  const [customSeed, setCustomSeed] = useState('');

  const handleStartClick = () => {
    const trimmed = customSeed.trim();
    onNewGame(trimmed.length > 0 ? trimmed : undefined);
  };

  const clearedCount = collection.clearedCaseIds.length;

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-between p-4 sm:p-6 text-[#E4E7ED] select-none font-mono overflow-y-auto">
      {/* Legacy Save Migration Notice */}
      {legacyNotice && (
        <div
          role="status"
          className="w-full max-w-md mb-2 p-2.5 bg-[#2E2413] border border-[#D8A34B] text-xs text-[#E4E7ED] flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 text-[#D8A34B] flex-shrink-0 mt-0.5" />
          <p className="flex-1 leading-snug">{legacyNotice}</p>
          {onDismissNotice && (
            <button
              type="button"
              onClick={onDismissNotice}
              aria-label="ปิดการแจ้งเตือน"
              className="text-[#8994A5] hover:text-[#E4E7ED]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      )}

      {/* Top Retro Hotel Header & Elevator Indicator */}
      <div className="w-full flex flex-col items-center pt-1 sm:pt-2">
        <div className="flex items-center gap-2 px-3 py-1 bg-[#141923] border border-[#2C384D] mb-2">
          <div className="w-2 h-2 rounded-full bg-[#A8323E] animate-ping" />
          <span className="text-[10px] tracking-widest text-[#8994A5] uppercase font-bold">
            HOTEL GRAND NOCTURNE · ELEVATOR CAR #4
          </span>
        </div>

        <div className="text-center my-1 sm:my-2">
          <div className="inline-block px-2 py-0.5 bg-[#A8323E]/20 border border-[#A8323E] text-[#E87A82] text-[10px] tracking-widest uppercase mb-1.5 font-bold">
            UPDATE V0.6 · VARIABLE SHAFTS & SHOP
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#E4E7ED] tracking-wider mb-1">
            THE LAST ELEVATOR
          </h1>
          <p className="text-sm sm:text-base font-bold text-[#D8A34B] tracking-wide">
            ลิฟต์เที่ยวสุดท้าย
          </p>
          <p className="text-xs text-[#8994A5] mt-1 max-w-[360px] mx-auto leading-relaxed">
            สุ่มจำนวนชั้น (4–8 ชั้น) ปลดปล่อยดวงวิญญาณให้สมปรารถนาในกะดึก รับเงินรางวัลเพื่อซื้อตัวละครและคดีใหม่
          </p>
        </div>

        {/* Vintage Pixel Elevator Gate Centerpiece */}
        <div className="w-80 h-28 bg-[#0E121B] border-2 border-[#242E40] relative p-2 my-2 shadow-[0_0_20px_rgba(0,0,0,0.8)] flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#1C2430] pb-1.5 px-1">
            <span className="text-[9px] text-[#8994A5]">SHAFT</span>
            <div className="flex gap-0.5">
              {FULL_FLOOR_RANGE.map((f) => (
                <span
                  key={f}
                  className={`px-1 h-5 min-w-[20px] flex items-center justify-center text-[9px] font-bold border ${
                    f === 1
                      ? 'bg-[#D8A34B] text-[#090B10] border-[#D8A34B] shadow-[0_0_8px_rgba(216,163,75,0.7)]'
                      : 'bg-[#090B10] text-[#8994A5]/50 border-[#1C2430]'
                  }`}
                >
                  {formatFloorShort(f)}
                </span>
              ))}
            </div>
          </div>

          <div className="flex-1 relative mx-2 my-1 border border-[#1C2430] bg-[#141A25] flex overflow-hidden">
            <div className="w-1/2 h-full bg-[#18202D] border-r border-[#2C384D] flex items-center justify-end pr-1">
              <div className="w-1.5 h-8 bg-[#090B10]" />
            </div>
            <div className="w-1/2 h-full bg-[#18202D] border-l border-[#2C384D] flex items-center justify-start pl-1">
              <div className="w-1.5 h-8 bg-[#090B10]" />
            </div>
          </div>

          <div className="flex items-center justify-between px-2 pt-1 border-t border-[#1C2430] text-[9px] text-[#8994A5]">
            <span className="flex items-center gap-1 text-[#70A88A] font-bold">
              <Coins className="w-3 h-3 text-[#D8A34B]" />
              เงินสะสม: {collection.hotelCredits}฿
            </span>
            <span className="text-[#D8A34B]">
              ปลดปล่อย {clearedCount}/{STORY_CASES.length} คดี
            </span>
          </div>
        </div>
      </div>

      {/* Menu Actions */}
      <div className="w-full max-w-[310px] space-y-2 my-2">
        {/* New Game */}
        <button
          type="button"
          data-start="true"
          onClick={handleStartClick}
          aria-label="เริ่มกะใหม่ (NEW GAME)"
          className="w-full py-3 px-4 bg-[#D8A34B] hover:bg-[#E8B55C] text-[#090B10] font-bold text-sm border-2 border-[#D8A34B] flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(216,163,75,0.3)] transition-all active:scale-[0.98]"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>เริ่มกะใหม่ (NEW GAME)</span>
        </button>

        {/* Continue */}
        <button
          type="button"
          onClick={onContinue}
          disabled={!hasSaveGame}
          aria-label="เล่นต่อจากบันทึกเดิม (CONTINUE)"
          className={`w-full py-2.5 px-4 font-bold text-xs border-2 flex items-center justify-center gap-2 transition-all ${
            hasSaveGame
              ? 'bg-[#1C2430] hover:bg-[#242E40] border-[#2C384D] text-[#E4E7ED] active:scale-[0.98]'
              : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/30 cursor-not-allowed'
          }`}
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#70A88A]" />
          <span>เล่นต่อจากบันทึกเดิม (CONTINUE)</span>
        </button>

        {/* Lore & Shop Collection */}
        <button
          type="button"
          onClick={onOpenArchive}
          aria-label="เปิดแฟ้มคดีและร้านค้าตัวละคร"
          className="w-full py-2.5 px-4 bg-[#142921] hover:bg-[#1E3B30] border-2 border-[#70A88A] text-[#E4E7ED] text-xs font-bold flex items-center justify-between gap-2 transition-all active:scale-[0.98]"
        >
          <span className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#70A88A]" />
            <span>แฟ้มคดี & ร้านค้าตัวละคร</span>
          </span>
          <span className="px-1.5 py-0.5 bg-[#090B10] border border-[#70A88A]/50 text-[10px] text-[#D8A34B]">
            {collection.hotelCredits}฿ · {clearedCount}/{STORY_CASES.length}
          </span>
        </button>

        {/* Optional Custom Seed Toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowSeedInput((s) => !s)}
            aria-expanded={showSeedInput}
            aria-label="ระบุรหัส Seed ด้วยตนเอง"
            className="w-full py-1.5 px-4 bg-[#0E131C] hover:bg-[#1C2430] border border-[#1C2430] text-[#8994A5] hover:text-[#D8A34B] text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-all"
          >
            <Hash className="w-3 h-3 text-[#D8A34B]" />
            <span>{showSeedInput ? 'ซ่อนช่องกรอก Seed' : 'กำหนดรหัส Seed เอง (Optional)'}</span>
          </button>

          {showSeedInput && (
            <div className="mt-1.5 p-2 bg-[#141923] border border-[#2C384D] space-y-1">
              <label htmlFor="custom-seed-input" className="block text-[10px] text-[#8994A5]">
                กรอกรหัส Seed เพื่อเล่นด่านซ้ำหรือท้าทาย:
              </label>
              <input
                id="custom-seed-input"
                type="text"
                value={customSeed}
                onChange={(e) => setCustomSeed(e.target.value)}
                placeholder="เช่น NOCT-4821 (ว่างไว้เพื่อสุ่มใหม่)"
                className="w-full px-2 py-1 bg-[#090B10] border border-[#1C2430] text-xs text-[#E4E7ED] placeholder-[#8994A5]/40 focus:outline-none focus:border-[#D8A34B]"
              />
            </div>
          )}
        </div>

        {/* Settings & Credits */}
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onOpenSettings}
            aria-label="การตั้งค่า (SETTINGS)"
            className="w-full py-2 px-2 bg-[#141923] hover:bg-[#1C2430] border border-[#2C384D] text-[#8994A5] hover:text-[#E4E7ED] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
          >
            <Settings className="w-3.5 h-3.5" />
            <span>ตั้งค่า</span>
          </button>

          <button
            type="button"
            onClick={onOpenCredits}
            aria-label="เครดิตและกฎ (CREDITS)"
            className="w-full py-2 px-2 bg-[#141923] hover:bg-[#1C2430] border border-[#2C384D] text-[#8994A5] hover:text-[#E4E7ED] text-xs font-semibold flex items-center justify-center gap-1.5 transition-all"
          >
            <Award className="w-3.5 h-3.5" />
            <span>กติกา/เครดิต</span>
          </button>
        </div>
      </div>

      {/* Control Hint Footer */}
      <footer className="text-center text-[10px] text-[#8994A5]/70 pb-1">
        <span>กด Space หรือ Enter เพื่อเริ่มเล่น · หน้าจอควบคุมแบบจอเดียวพร้อมเมนูฝั่งซ้าย</span>
      </footer>
    </div>
  );
};
