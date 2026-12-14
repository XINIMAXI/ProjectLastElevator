import React from 'react';
import { Shield, Zap, Users, Layers, Coins } from 'lucide-react';
import { ALL_FLOORS, GameState } from '../types/game';
import { formatFloorRangeLabel, formatFloorShort } from '../data/floors';
import { isLowEnergy, isLowSafety } from '../game/resourceSystem';

interface StatusBarProps {
  state: GameState;
}

export const StatusBar: React.FC<StatusBarProps> = ({ state }) => {
  const lowEnergy = isLowEnergy(state.energy);
  const lowSafety = isLowSafety(state.safety);
  const activeFloors =
    state.activeFloors && state.activeFloors.length > 0
      ? state.activeFloors
      : [...ALL_FLOORS];

  return (
    <header className="w-full shrink-0 bg-[#141923] border-b-2 border-[#1C2430] px-2 py-1 sm:py-1.5 text-[#E4E7ED] select-none">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        {/* Left Pills: Floor, Shift Progress, Floors Explored, Live Money */}
        <div className="flex items-center gap-1 min-w-0">
          <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#090B10] border border-[#1C2430] shrink-0">
            <span className="text-[10px] tracking-wider text-[#8994A5] font-mono">ชั้น</span>
            <span className="text-xs sm:text-sm font-bold text-[#D8A34B] font-mono">
              {formatFloorShort(state.currentFloor)}
            </span>
          </div>

          <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#090B10] border border-[#1C2430] text-[10px] sm:text-[11px] font-mono shrink-0">
            <Users className="w-3 h-3 text-[#8994A5]" />
            <span className="text-[#E4E7ED] font-semibold">
              {state.shiftProgress.current}/{state.shiftProgress.total}
            </span>
          </div>

          <div
            title={`สำรวจครบแล้ว ${state.completedFloors.length} จาก ${activeFloors.length} ชั้น (${formatFloorRangeLabel(activeFloors)})`}
            className="flex items-center gap-1 px-1.5 py-0.5 bg-[#090B10] border border-[#1C2430] text-[10px] sm:text-[11px] font-mono shrink-0"
          >
            <Layers className="w-3 h-3 text-[#70A88A]" />
            <span className="text-[#E4E7ED] font-semibold">
              {state.completedFloors.length}/{activeFloors.length}
            </span>
          </div>

          <div
            title="เงินรางวัลสะสมในกะนี้ (จะรวมกับค่าตอบแทนหลังจบกะ)"
            className="flex items-center gap-1 px-1.5 py-0.5 bg-[#090B10] border border-[#D8A34B]/40 text-[10px] sm:text-[11px] font-mono shrink-0"
          >
            <Coins className="w-3 h-3 text-[#D8A34B]" />
            <span className="text-[#D8A34B] font-bold">
              {state.earnedCredits || 0}฿
            </span>
          </div>
        </div>

        {/* Right Compact Meters: Energy & Safety */}
        <div className="flex items-center gap-1.5 flex-1 min-w-[180px] max-w-[440px] text-xs font-mono">
          {/* Energy Meter */}
          <div
            className={`flex-1 px-2 py-0.5 bg-[#090B10] border ${
              lowEnergy ? 'border-[#D64B4B] bg-[#D64B4B]/10' : 'border-[#1C2430]'
            }`}
          >
            <div className="flex items-center justify-between gap-1 mb-0.5 text-[10px]">
              <span className="flex items-center gap-1 text-[#8994A5] font-semibold whitespace-nowrap">
                <Zap
                  className={`w-3 h-3 shrink-0 ${
                    lowEnergy ? 'text-[#D64B4B] animate-pulse' : 'text-[#D8A34B]'
                  }`}
                />
                <span>พลังงาน</span>
              </span>
              <span
                className={`font-bold tabular-nums ${
                  lowEnergy ? 'text-[#D64B4B]' : 'text-[#D8A34B]'
                }`}
              >
                {state.energy}%
              </span>
            </div>
            <div className="w-full h-1 bg-[#141923] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  lowEnergy ? 'bg-[#D64B4B]' : 'bg-[#D8A34B]'
                }`}
                style={{ width: `${state.energy}%` }}
              />
            </div>
          </div>

          {/* Safety Meter */}
          <div
            className={`flex-1 px-2 py-0.5 bg-[#090B10] border ${
              lowSafety ? 'border-[#D64B4B] bg-[#D64B4B]/10' : 'border-[#1C2430]'
            }`}
          >
            <div className="flex items-center justify-between gap-1 mb-0.5 text-[10px]">
              <span className="flex items-center gap-1 text-[#8994A5] font-semibold whitespace-nowrap">
                <Shield
                  className={`w-3 h-3 shrink-0 ${
                    lowSafety ? 'text-[#D64B4B] animate-pulse' : 'text-[#70A88A]'
                  }`}
                />
                <span>ปลอดภัย</span>
              </span>
              <span
                className={`font-bold tabular-nums ${
                  lowSafety ? 'text-[#D64B4B]' : 'text-[#70A88A]'
                }`}
              >
                {state.safety}%
              </span>
            </div>
            <div className="w-full h-1 bg-[#141923] overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${
                  lowSafety ? 'bg-[#D64B4B]' : 'bg-[#70A88A]'
                }`}
                style={{ width: `${state.safety}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
