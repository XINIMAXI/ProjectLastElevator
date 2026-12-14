import React from 'react';
import {
  Search,
  MessageSquare,
  UserCheck,
  UserX,
  ArrowUpDown,
  AlertCircle,
  Zap,
  Bell,
} from 'lucide-react';
import {
  ALL_FLOORS,
  ENERGY_COSTS,
  GameState,
  Passenger,
} from '../types/game';
import {
  formatFloorLabel,
  formatFloorRangeLabel,
  formatFloorShort,
} from '../data/floors';
import { canAfford } from '../game/resourceSystem';

interface ActionPanelProps {
  state: GameState;
  currentPassenger: Passenger | null;
  selectedFloor: number;
  onSelectFloor: (floor: number) => void;
  onInspect: () => void;
  onQuestion: () => void;
  onAdmit: () => void;
  onReject: () => void;
  onTravel: (targetFloor: number) => void;
  onEmergency: () => void;
  onRingSoulBell: () => void;
  onActivateB1Generator: () => void;
}

const FLOOR_GRID_COLS: Record<number, string> = {
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  7: 'grid-cols-7',
  8: 'grid-cols-8',
};

export const ActionPanel: React.FC<ActionPanelProps> = ({
  state,
  currentPassenger,
  selectedFloor,
  onSelectFloor,
  onInspect,
  onQuestion,
  onAdmit,
  onReject,
  onTravel,
  onEmergency,
  onRingSoulBell,
  onActivateB1Generator,
}) => {
  const activeFloors =
    state.activeFloors && state.activeFloors.length > 0
      ? state.activeFloors
      : [...ALL_FLOORS];
  const gridColsClass = FLOOR_GRID_COLS[activeFloors.length] || 'grid-cols-6';

  const hasPassenger = !!currentPassenger && currentPassenger.status === 'waiting';
  const isCabinFull = state.passengersInCabin.length >= state.elevatorCapacity;

  const hasMoreClues =
    hasPassenger && currentPassenger.inspectionClues.some((c) => !c.revealed);
  const hasMoreQuestions =
    hasPassenger &&
    currentPassenger.currentQuestionIndex < currentPassenger.questionResponses.length;

  const canInspect = hasMoreClues && canAfford(state.energy, ENERGY_COSTS.INSPECT);
  const canQuestion = hasMoreQuestions && canAfford(state.energy, ENERGY_COSTS.QUESTION);
  const canAdmit = hasPassenger && !isCabinFull;
  const canReject = hasPassenger;

  const travelDistance = Math.abs(selectedFloor - state.currentFloor);
  const isSelectedBlackout = state.floorStatuses[selectedFloor] === 'BLACKOUT';
  const travelCost =
    selectedFloor === state.currentFloor
      ? 0
      : travelDistance * ENERGY_COSTS.TRAVEL_PER_FLOOR + (isSelectedBlackout ? 2 : 0);

  const canTravel =
    selectedFloor !== state.currentFloor &&
    canAfford(state.energy, travelCost) &&
    !state.isMoving &&
    !state.currentEvent;

  const canEmergency = canAfford(state.energy, ENERGY_COSTS.EMERGENCY_SYSTEM);
  const canRingBell = !state.soulBellUsed && !state.currentEvent;
  const showB1Generator = state.currentFloor === 0 && !state.b1GeneratorUsed;
  const canUseB1Generator = showB1Generator && !state.currentEvent && state.energy < 100;

  return (
    <section
      aria-label="แผงคำสั่งควบคุมลิฟต์และคัดกรองผู้โดยสาร"
      className="w-full shrink-0 bg-[#141923] border-t-2 border-[#1C2430] p-1.5 sm:p-2 select-none font-mono"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-1.5 items-stretch">
        {/* Passenger Investigation & Decision Controls */}
        <div className="md:col-span-5 grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={onInspect}
            disabled={!canInspect}
            aria-label="ตรวจค้นผู้โดยสาร ใช้ 10 พลังงาน"
            className={`min-h-[34px] flex items-center justify-center gap-1 py-1 px-1.5 border text-xs font-bold transition-all ${
              canInspect
                ? 'bg-[#1C2430] hover:bg-[#242E40] border-[#2C384D] text-[#E4E7ED] active:scale-[0.98]'
                : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/40 cursor-not-allowed'
            }`}
          >
            <Search className="w-3.5 h-3.5 text-[#D8A34B] shrink-0" />
            <span className="truncate">
              {hasPassenger && !hasMoreClues ? 'ค้นครบแล้ว' : 'ตรวจค้น'}
            </span>
            {(!hasPassenger || hasMoreClues) && (
              <span className="text-[9px] px-1 bg-[#090B10] text-[#D8A34B] border border-[#1C2430] shrink-0">
                -{ENERGY_COSTS.INSPECT}E
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onQuestion}
            disabled={!canQuestion}
            aria-label="ซักถามผู้โดยสาร ใช้ 5 พลังงาน"
            className={`min-h-[34px] flex items-center justify-center gap-1 py-1 px-1.5 border text-xs font-bold transition-all ${
              canQuestion
                ? 'bg-[#1C2430] hover:bg-[#242E40] border-[#2C384D] text-[#E4E7ED] active:scale-[0.98]'
                : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/40 cursor-not-allowed'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5 text-[#8FA8DF] shrink-0" />
            <span className="truncate">
              {hasPassenger && !hasMoreQuestions ? 'ถามครบแล้ว' : 'ซักถาม'}
            </span>
            {(!hasPassenger || hasMoreQuestions) && (
              <span className="text-[9px] px-1 bg-[#090B10] text-[#8FA8DF] border border-[#1C2430] shrink-0">
                -{ENERGY_COSTS.QUESTION}E
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onAdmit}
            disabled={!canAdmit}
            aria-label="อนุญาตให้ผู้โดยสารเข้าลิฟต์"
            className={`min-h-[34px] flex items-center justify-center gap-1 py-1 px-1.5 border text-xs font-bold transition-all ${
              canAdmit
                ? 'bg-[#142921] hover:bg-[#1E3B30] border-[#70A88A] text-[#70A88A] active:scale-[0.98]'
                : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/40 cursor-not-allowed'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5 text-[#70A88A] shrink-0" />
            <span className="truncate">
              {isCabinFull && hasPassenger ? 'ลิฟต์เต็ม' : 'อนุญาตเข้าลิฟต์'}
            </span>
          </button>

          <button
            type="button"
            onClick={onReject}
            disabled={!canReject}
            aria-label="ปฏิเสธไม่ให้ผู้โดยสารเข้าลิฟต์"
            className={`min-h-[34px] flex items-center justify-center gap-1 py-1 px-1.5 border text-xs font-bold transition-all ${
              canReject
                ? 'bg-[#2E1A1D] hover:bg-[#3D2226] border-[#A8323E] text-[#E87A82] active:scale-[0.98]'
                : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/40 cursor-not-allowed'
            }`}
          >
            <UserX className="w-3.5 h-3.5 text-[#D64B4B] shrink-0" />
            <span className="truncate">ปฏิเสธไม่ให้เข้า</span>
          </button>
        </div>

        {/* Dynamic Floor Selector + Travel + Gizmos (Soul Bell, B1 Gen, Emergency) */}
        <div className="md:col-span-7 bg-[#090B10] border border-[#1C2430] p-1.5 flex flex-col justify-between gap-1.5">
          <div className="flex items-center justify-between text-[10px] text-[#8994A5] px-0.5">
            <span className="flex items-center gap-1 font-semibold">
              <ArrowUpDown className="w-3 h-3 text-[#D8A34B] shrink-0" />
              <span>ควบคุมรางลิฟต์ ({formatFloorRangeLabel(activeFloors)})</span>
            </span>
            <span className="text-[#D8A34B] font-bold">
              {selectedFloor === state.currentFloor
                ? 'จอดอยู่ชั้นนี้'
                : `ใช้พลังงาน -${travelCost}E`}
            </span>
          </div>

          <div className={`grid ${gridColsClass} gap-1`}>
            {activeFloors.map((f) => {
              const hasWaiting = state.passengers.some(
                (p) => p.floorAppearing === f && p.status === 'waiting'
              );
              const hasDropoff = state.passengersInCabin.some(
                (p) => p.requestedFloor === f
              );
              const fStatus = state.floorStatuses[f] || 'NORMAL';
              const isSelected = selectedFloor === f;
              const isCurrent = state.currentFloor === f;

              return (
                <button
                  key={f}
                  type="button"
                  onClick={() => onSelectFloor(f)}
                  aria-label={`เลือกเป้าหมาย${formatFloorLabel(f)}`}
                  className={`relative h-7 sm:h-8 font-bold text-[11px] sm:text-xs border transition-all ${
                    isSelected
                      ? 'bg-[#D8A34B] text-[#090B10] border-[#D8A34B]'
                      : isCurrent
                      ? 'bg-[#1C2430] text-[#E4E7ED] border-[#70A88A]'
                      : fStatus === 'COMPROMISED'
                      ? 'bg-[#261115] text-[#E87A82] border-[#D64B4B]/70'
                      : fStatus === 'BLACKOUT'
                      ? 'bg-[#17130B] text-[#D8A34B] border-[#D8A34B]/40 border-dashed'
                      : fStatus === 'SECURITY_CAM'
                      ? 'bg-[#162235] text-[#8FA8DF] border-[#8FA8DF]/60'
                      : fStatus === 'VIP_LOUNGE'
                      ? 'bg-[#29200F] text-[#F0B554] border-[#F0B554]/60'
                      : 'bg-[#141923] text-[#8994A5] hover:text-[#E4E7ED] border-[#1C2430]'
                  }`}
                >
                  {formatFloorShort(f)}
                  {(hasWaiting || hasDropoff) && (
                    <span
                      title={
                        hasDropoff
                          ? 'มีผู้โดยสารในลิฟต์ต้องการลงชั้นนี้'
                          : 'มีผู้โดยสารรอเรียกที่ชั้นนี้'
                      }
                      className={`absolute top-0.5 right-0.5 w-1.5 h-1.5 rounded-full ${
                        hasDropoff ? 'bg-[#70A88A]' : 'bg-[#D8A34B]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-stretch gap-1">
            <button
              type="button"
              onClick={() => onTravel(selectedFloor)}
              disabled={!canTravel}
              aria-label={`เคลื่อนที่ลิฟต์ไปยัง${formatFloorLabel(selectedFloor)}`}
              className={`flex-1 min-h-[32px] py-1 px-2 text-xs font-bold border flex items-center justify-center gap-1 transition-all ${
                canTravel
                  ? 'bg-[#D8A34B] hover:bg-[#E8B55C] text-[#090B10] border-[#D8A34B] active:scale-[0.98]'
                  : 'bg-[#141923] border-[#1C2430] text-[#8994A5]/40 cursor-not-allowed'
              }`}
            >
              <span className="truncate">เคลื่อนสู่{formatFloorLabel(selectedFloor)}</span>
              {travelCost > 0 && (
                <span className="text-[10px] px-1 bg-[#090B10]/20 shrink-0">
                  -{travelCost}E
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onRingSoulBell}
              disabled={!canRingBell}
              title="ระฆังทองเหลือง (ฟรี 1 ครั้ง/กะ): +10 ปลอดภัย & สัมผัสไออาถรรพ์"
              aria-label="สั่นระฆังทองเหลืองฟรี 1 ครั้งต่อกะ"
              className={`px-2 py-1 border text-[10px] sm:text-[11px] font-bold flex items-center justify-center gap-1 shrink-0 transition-all ${
                canRingBell
                  ? 'bg-[#2E2413] hover:bg-[#3F311A] border-[#D8A34B] text-[#F0B554] active:scale-[0.98]'
                  : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/40 cursor-not-allowed'
              }`}
            >
              <Bell className="w-3 h-3 shrink-0" />
              <span>{state.soulBellUsed ? 'ระฆังหมด' : 'ระฆังฟรี'}</span>
            </button>

            {showB1Generator && (
              <button
                type="button"
                onClick={onActivateB1Generator}
                disabled={!canUseB1Generator}
                aria-label="ดึงไฟสำรอง B1 เพิ่ม 25 พลังงาน"
                className={`px-2 py-1 border text-[10px] sm:text-[11px] font-bold flex items-center justify-center gap-1 shrink-0 transition-all ${
                  canUseB1Generator
                    ? 'bg-[#142921] hover:bg-[#1E3B30] border-[#70A88A] text-[#70A88A] active:scale-[0.98]'
                    : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/40 cursor-not-allowed'
                }`}
              >
                <Zap className="w-3 h-3 text-[#D8A34B] shrink-0" />
                <span>ปั่นไฟ +{ENERGY_COSTS.B1_GENERATOR_GAIN}E</span>
              </button>
            )}

            <button
              type="button"
              onClick={onEmergency}
              disabled={!canEmergency}
              title="ระบบฉุกเฉิน (-15 พลังงาน / +15 ความปลอดภัย)"
              aria-label="เปิดระบบฉุกเฉิน ใช้ 15 พลังงาน"
              className={`px-2 py-1 border text-[10px] sm:text-[11px] font-semibold flex items-center justify-center gap-1 shrink-0 transition-all ${
                canEmergency
                  ? 'bg-[#1C2430] hover:bg-[#2C384D] border-[#A8323E]/70 text-[#E4E7ED] active:scale-[0.98]'
                  : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/40 cursor-not-allowed'
              }`}
            >
              <AlertCircle className="w-3 h-3 text-[#A8323E] shrink-0" />
              <span>ฉุกเฉิน</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
