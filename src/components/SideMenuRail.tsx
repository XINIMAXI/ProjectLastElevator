import React from 'react';
import { BookOpen, Volume2, VolumeX, Settings, Home, HelpCircle } from 'lucide-react';
import { CollectionProgress, GameState } from '../types/game';

interface SideMenuRailProps {
  state: GameState;
  collection: CollectionProgress;
  onOpenArchive: () => void;
  onToggleSound: () => void;
  onOpenSettings: () => void;
  onOpenCredits: () => void;
  onMainMenu: () => void;
}

export const SideMenuRail: React.FC<SideMenuRailProps> = ({
  state,
  collection,
  onOpenArchive,
  onToggleSound,
  onOpenSettings,
  onOpenCredits,
  onMainMenu,
}) => {
  return (
    <aside
      aria-label="แถบเมนูหลักด้านซ้าย"
      className="w-[58px] sm:w-[68px] md:w-[164px] shrink-0 h-full bg-[#111620] border-r-2 border-[#1C2430] p-1 sm:p-1.5 md:p-2.5 flex flex-col justify-between gap-2 select-none font-mono"
    >
      {/* Top Menu Group */}
      <div className="space-y-1.5">
        <div className="hidden md:flex items-center justify-between px-1 pb-1 border-b border-[#1C2430] text-[10px] text-[#8994A5] uppercase tracking-wider">
          <span>เมนู</span>
          <span className="text-[#D8A34B] font-bold">CAR #4</span>
        </div>

        {/* Lore Archive & Shop */}
        <button
          type="button"
          onClick={onOpenArchive}
          title="แฟ้มคดี & ร้านค้าตัวละคร"
          aria-label="เปิดแฟ้มคดีและร้านค้าตัวละคร"
          className="w-full min-h-[48px] py-1.5 px-1 md:px-2 bg-[#142921] hover:bg-[#1E3B30] border border-[#70A88A] text-[#E4E7ED] flex flex-col md:flex-row items-center md:justify-between justify-center gap-0.5 md:gap-1.5 transition-all active:scale-[0.98]"
        >
          <span className="flex flex-col md:flex-row items-center gap-0.5 md:gap-1.5 min-w-0">
            <BookOpen className="w-4 h-4 text-[#70A88A] shrink-0" />
            <span className="text-[9px] md:text-xs font-bold leading-none md:leading-normal">
              <span className="md:hidden">แฟ้ม</span>
              <span className="hidden md:inline">แฟ้ม/ร้านค้า</span>
            </span>
          </span>
          <span className="text-[9px] md:text-[10px] text-[#D8A34B] font-bold leading-none shrink-0">
            {collection.hotelCredits}฿
          </span>
        </button>

        {/* Sound Toggle */}
        <button
          type="button"
          onClick={onToggleSound}
          title={state.settings.soundEnabled ? 'ปิดเสียง' : 'เปิดเสียง'}
          aria-label={state.settings.soundEnabled ? 'ปิดเสียง' : 'เปิดเสียง'}
          className="w-full min-h-[42px] py-1.5 px-1 md:px-2 bg-[#141923] hover:bg-[#1C2430] border border-[#1C2430] text-[#8994A5] hover:text-[#E4E7ED] flex flex-col md:flex-row items-center md:justify-start justify-center gap-0.5 md:gap-2 transition-all active:scale-[0.98]"
        >
          {state.settings.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-[#70A88A] shrink-0" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#D64B4B] shrink-0" />
          )}
          <span className="text-[9px] md:text-xs font-semibold leading-none md:leading-normal">
            <span className="md:hidden">เสียง</span>
            <span className="hidden md:inline">
              {state.settings.soundEnabled ? 'เสียง: เปิด' : 'เสียง: ปิด'}
            </span>
          </span>
        </button>

        {/* Settings */}
        <button
          type="button"
          onClick={onOpenSettings}
          title="ตั้งค่า"
          aria-label="เปิดหน้าต่างการตั้งค่า"
          className="w-full min-h-[42px] py-1.5 px-1 md:px-2 bg-[#141923] hover:bg-[#1C2430] border border-[#1C2430] text-[#8994A5] hover:text-[#E4E7ED] flex flex-col md:flex-row items-center md:justify-start justify-center gap-0.5 md:gap-2 transition-all active:scale-[0.98]"
        >
          <Settings className="w-4 h-4 shrink-0" />
          <span className="text-[9px] md:text-xs font-semibold leading-none md:leading-normal">
            ตั้งค่า
          </span>
        </button>

        {/* Rules / Credits */}
        <button
          type="button"
          onClick={onOpenCredits}
          title="กติกาและเครดิต"
          aria-label="เปิดหน้าต่างกติกาและเครดิต"
          className="w-full min-h-[42px] py-1.5 px-1 md:px-2 bg-[#141923] hover:bg-[#1C2430] border border-[#1C2430] text-[#8994A5] hover:text-[#E4E7ED] flex flex-col md:flex-row items-center md:justify-start justify-center gap-0.5 md:gap-2 transition-all active:scale-[0.98]"
        >
          <HelpCircle className="w-4 h-4 text-[#8FA8DF] shrink-0" />
          <span className="text-[9px] md:text-xs font-semibold leading-none md:leading-normal">
            กติกา
          </span>
        </button>
      </div>

      {/* Bottom Menu Group: Main Menu */}
      <div className="pt-1.5 border-t border-[#1C2430]">
        <button
          type="button"
          onClick={onMainMenu}
          title="กลับสู่หน้าเมนูหลัก"
          aria-label="กลับสู่หน้าเมนูหลัก"
          className="w-full min-h-[42px] py-1.5 px-1 md:px-2 bg-[#141923] hover:bg-[#1C2430] border border-[#1C2430] text-[#D8A34B] hover:text-[#E4E7ED] flex flex-col md:flex-row items-center md:justify-start justify-center gap-0.5 md:gap-2 transition-all active:scale-[0.98]"
        >
          <Home className="w-4 h-4 shrink-0" />
          <span className="text-[9px] md:text-xs font-semibold leading-none md:leading-normal">
            <span className="md:hidden">เมนู</span>
            <span className="hidden md:inline">กลับเมนูหลัก</span>
          </span>
        </button>
      </div>
    </aside>
  );
};
