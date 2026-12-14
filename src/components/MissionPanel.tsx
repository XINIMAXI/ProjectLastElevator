import React, { useState } from 'react';
import {
  Target,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  CheckSquare,
  Sparkles,
} from 'lucide-react';
import { GameState } from '../types/game';
import { formatFloorLabel } from '../data/floors';

interface MissionPanelProps {
  state: GameState;
}

export const MissionPanel: React.FC<MissionPanelProps> = ({ state }) => {
  const [expanded, setExpanded] = useState(false);
  const { mission, stats } = state;

  // Compute concise live progress text for header
  let liveProgress = '';
  let isObjectiveSatisfied = false;

  switch (mission.type) {
    case 'STANDARD_SHIFT': {
      const req = mission.requiredDeliveries ?? 1;
      liveProgress = `ส่งแล้ว ${stats.deliveredCount}/${req}`;
      isObjectiveSatisfied = stats.deliveredCount >= req;
      break;
    }
    case 'SECURITY_PROTOCOL': {
      const maxD = mission.maxDangerousAllowed ?? 1;
      liveProgress = `อันตรายเข้า ${stats.dangerousAdmitted}/${maxD}`;
      isObjectiveSatisfied = stats.dangerousAdmitted <= maxD;
      break;
    }
    case 'POWER_CONSERVATION': {
      const minE = mission.minEnergyOnFinish ?? 15;
      liveProgress = `พลังงาน ${state.energy}% (เป้า ≥${minE}%)`;
      isObjectiveSatisfied = state.energy >= minE;
      break;
    }
    case 'PASSENGER_RESCUE': {
      const target = state.passengers.find((p) => p.id === mission.targetPassengerId);
      const statusLabel =
        target?.status === 'delivered'
          ? 'ส่งสำเร็จ'
          : target?.status === 'admitted'
          ? `อยู่ในลิฟต์ -> ${formatFloorLabel(target.requestedFloor)}`
          : target
          ? `รออยู่${formatFloorLabel(target.floorAppearing)}`
          : '-';
      liveProgress = `${mission.targetPassengerName || 'เป้าหมาย'}: ${statusLabel}`;
      isObjectiveSatisfied = target?.status === 'delivered';
      break;
    }
    case 'INVESTIGATION': {
      const reqC = mission.requiredCluesCount ?? 3;
      liveProgress = `เบาะแส ${state.discoveredClueIds.length}/${reqC}`;
      isObjectiveSatisfied = state.discoveredClueIds.length >= reqC;
      break;
    }
  }

  return (
    <section
      aria-label="ข้อมูลภารกิจประจำกะ"
      className="relative z-20 w-full shrink-0 bg-[#0E131C] border-b border-[#1C2430] font-mono text-xs select-none"
    >
      {/* Compact Always-Visible Header Bar */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-label="เปิดหรือปิดรายละเอียดภารกิจประจำกะ"
        className="w-full px-2 py-1 flex items-center justify-between gap-1.5 text-left hover:bg-[#141923] transition-colors"
      >
        <div className="flex items-center gap-1.5 min-w-0 flex-1">
          <Target
            className={`w-3.5 h-3.5 flex-shrink-0 ${
              isObjectiveSatisfied ? 'text-[#70A88A]' : 'text-[#D8A34B]'
            }`}
          />
          <span className="text-[11px] font-bold text-[#E4E7ED] truncate">
            {mission.title.split(' (')[0]}
          </span>
          <span
            className={`px-1.5 py-0 text-[10px] font-bold border flex-shrink-0 whitespace-nowrap ${
              isObjectiveSatisfied
                ? 'bg-[#142921] text-[#70A88A] border-[#70A88A]/60'
                : 'bg-[#2E2413] text-[#D8A34B] border-[#D8A34B]/50'
            }`}
          >
            {liveProgress}
          </span>
          {state.activeCaseId ? (
            <span
              className={`hidden sm:inline-flex items-center gap-1 px-1.5 py-0 text-[10px] font-bold border shrink-0 whitespace-nowrap ${
                state.activeCaseResolved
                  ? 'bg-[#142921] border-[#70A88A] text-[#70A88A]'
                  : 'bg-[#2E1A1D] border-[#A8323E] text-[#E87A82]'
              }`}
            >
              <Sparkles className="w-2.5 h-2.5" />
              {state.activeCaseResolved ? 'ปลดปล่อยวิญญาณ ✓' : 'มีเหตุการณ์คดี'}
            </span>
          ) : (
            <span className="hidden sm:inline-block px-1.5 py-0 text-[10px] border border-[#1C2430] bg-[#141923] text-[#8994A5] shrink-0">
              กะปกติ
            </span>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0 text-[10px] text-[#8994A5]">
          <span className="hidden sm:inline">SEED: {state.seed}</span>
          {expanded ? (
            <ChevronUp className="w-3.5 h-3.5 text-[#D8A34B]" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-[#8994A5]" />
          )}
        </div>
      </button>

      {/* Expandable Floating Overlay Details */}
      {expanded && (
        <div className="absolute left-0 right-0 top-full z-20 px-2.5 pb-2.5 pt-2 border-t border-b-2 border-[#D8A34B]/50 bg-[#090B10]/95 backdrop-blur-sm shadow-2xl space-y-1.5 text-[11px]">
          <div className="flex items-center justify-between text-[10px] text-[#8994A5]">
            <span>รหัสกะ: {state.runId}</span>
            <span>SEED: {state.seed}</span>
          </div>

          <p className="text-[#8994A5] leading-snug">{mission.description}</p>

          <div className="p-1.5 bg-[#141923] border border-[#1C2430]">
            <div className="flex items-center gap-1 text-[#D8A34B] font-bold mb-0.5">
              <CheckSquare className="w-3 h-3" />
              <span>ภารกิจหลัก:</span>
            </div>
            <p className="text-[#E4E7ED] leading-snug">
              {mission.primaryObjectiveText}
            </p>
          </div>

          {state.activeCaseId ? (
            <div
              className={`p-1.5 border ${
                state.activeCaseResolved
                  ? 'bg-[#142921]/50 border-[#70A88A] text-[#70A88A]'
                  : 'bg-[#2E1A1D]/50 border-[#A8323E] text-[#E87A82]'
              }`}
            >
              <div className="font-bold flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                <span>
                  {state.activeCaseTitle}{' '}
                  {state.activeCaseResolved ? '(สมปรารถนา/ปลดปล่อยแล้ว ✓)' : ''}
                </span>
              </div>
              {state.activeCaseWishText && (
                <p className="text-[#E4E7ED] mt-0.5">{state.activeCaseWishText}</p>
              )}
            </div>
          ) : (
            <div className="p-1.5 bg-[#141923]/60 border border-[#1C2430] text-[#70A88A]">
              กะนี้ไร้คดีอาถรรพ์ — ให้บริการแขกทั่วไปได้อย่างราบรื่น
            </div>
          )}

          <div className="p-1.5 bg-[#141923]/60 border border-[#1C2430] flex items-start gap-1">
            <span className="text-[#8FA8DF] font-bold flex-shrink-0">โบนัสเสริม:</span>
            <span className="text-[#E4E7ED]">{mission.optionalObjectiveText}</span>
          </div>

          <div className="flex items-start justify-between gap-2 text-[10px] text-[#E87A82]">
            <div className="flex items-start gap-1">
              <AlertTriangle className="w-3 h-3 flex-shrink-0 mt-0.5 text-[#D64B4B]" />
              <span>เงื่อนไขล้มเหลว: {mission.failureConditionsText}</span>
            </div>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="px-2 py-0.5 bg-[#141923] border border-[#2C384D] text-[#E4E7ED] hover:bg-[#1C2430] shrink-0 whitespace-nowrap"
            >
              ซ่อน
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
