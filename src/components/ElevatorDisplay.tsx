import React from 'react';
import { Shield, Users, Video, Crown } from 'lucide-react';
import { ALL_FLOORS, FloorStatus, GameState } from '../types/game';
import { formatFloorLabel, formatFloorShort, getFloorData } from '../data/floors';

interface ElevatorDisplayProps {
  state: GameState;
}

function getFloorStatusMeta(status: FloorStatus): {
  label: string;
  badgeClass: string;
} {
  switch (status) {
    case 'BLACKOUT':
      return {
        label: 'ไฟดับ (+2E)',
        badgeClass: 'bg-[#2E2413] text-[#D8A34B] border-[#D8A34B]/70',
      };
    case 'COMPROMISED':
      return {
        label: 'ถูกคุกคาม (-5 ส.)',
        badgeClass: 'bg-[#3A1418] text-[#E87A82] border-[#D64B4B]',
      };
    case 'POWER_NODE':
      return {
        label: 'เครื่องปั่นไฟ (+25E)',
        badgeClass: 'bg-[#142921] text-[#70A88A] border-[#70A88A]/70',
      };
    case 'SECURITY_CAM':
      return {
        label: 'กล้อง CCTV (สแกนฟรี)',
        badgeClass: 'bg-[#162235] text-[#8FA8DF] border-[#8FA8DF]/70',
      };
    case 'VIP_LOUNGE':
      return {
        label: 'VIP (+15฿/+8E)',
        badgeClass: 'bg-[#2E2413] text-[#F0B554] border-[#F0B554]/70',
      };
    case 'NORMAL':
    default:
      return {
        label: 'ปกติ',
        badgeClass: 'bg-[#090B10] text-[#8994A5] border-[#1C2430]',
      };
  }
}

export const ElevatorDisplay: React.FC<ElevatorDisplayProps> = ({ state }) => {
  const isMoving = state.isMoving;
  const isDoorOpen = state.isDoorOpen && !isMoving;
  const passengersInside = state.passengersInCabin;
  const activeFloors =
    state.activeFloors && state.activeFloors.length > 0
      ? state.activeFloors
      : [...ALL_FLOORS];
  const currentFloorData = getFloorData(state.currentFloor);
  const currentFloorStatus: FloorStatus =
    state.floorStatuses[state.currentFloor] || 'NORMAL';
  const statusMeta = getFloorStatusMeta(currentFloorStatus);

  let statusText = 'ประตูเปิด';
  let statusColor = 'text-[#70A88A]';

  if (isMoving) {
    statusText = 'กำลังเคลื่อนที่';
    statusColor = 'text-[#D8A34B] animate-pulse';
  } else if (state.currentEvent) {
    statusText = 'เกิดเหตุฉุกเฉิน';
    statusColor = 'text-[#D64B4B] animate-pulse';
  } else if (!isDoorOpen) {
    statusText = 'จอดนิ่ง';
    statusColor = 'text-[#70A88A]';
  }

  return (
    <section
      aria-label="สถานะชั้นและผู้โดยสารในลิฟต์"
      className="w-full shrink-0 bg-[#0C0F17] border-b-2 border-[#1C2430] px-2 py-1.5 select-none font-mono space-y-1"
    >
      {/* Row 1: Dynamic Floor Lamps & Door / Capacity */}
      <div className="w-full flex flex-wrap items-center justify-between gap-1 px-1.5 py-1 bg-[#141923] border border-[#1C2430] text-xs">
        <div className="flex flex-wrap gap-0.5">
          {activeFloors.map((f) => {
            const fStatus = state.floorStatuses[f] || 'NORMAL';
            const isVisited = state.completedFloors.includes(f);
            const isCurrent = state.currentFloor === f;
            return (
              <span
                key={f}
                title={`${formatFloorLabel(f)} (${getFloorStatusMeta(fStatus).label})`}
                className={`px-1 py-0.5 text-[10px] font-bold border leading-none flex items-center gap-0.5 ${
                  isCurrent
                    ? 'bg-[#D8A34B] text-[#090B10] border-[#D8A34B] shadow-[0_0_6px_rgba(216,163,75,0.5)]'
                    : fStatus === 'COMPROMISED'
                    ? 'bg-[#3A1418]/70 text-[#E87A82] border-[#D64B4B]/70'
                    : fStatus === 'BLACKOUT'
                    ? 'bg-[#1F180D] text-[#D8A34B]/80 border-[#D8A34B]/40'
                    : fStatus === 'SECURITY_CAM'
                    ? 'bg-[#162235] text-[#8FA8DF] border-[#8FA8DF]/60'
                    : fStatus === 'VIP_LOUNGE'
                    ? 'bg-[#29200F] text-[#F0B554] border-[#F0B554]/60'
                    : isVisited
                    ? 'bg-[#121C1A] text-[#70A88A] border-[#70A88A]/40'
                    : 'bg-[#090B10] text-[#8994A5]/60 border-[#1C2430]'
                }`}
              >
                {fStatus === 'SECURITY_CAM' && !isCurrent && (
                  <Video className="w-2.5 h-2.5 shrink-0" />
                )}
                {fStatus === 'VIP_LOUNGE' && !isCurrent && (
                  <Crown className="w-2.5 h-2.5 shrink-0" />
                )}
                <span>{formatFloorShort(f)}</span>
              </span>
            );
          })}
        </div>

        <div className="flex items-center gap-2 text-[10px] shrink-0">
          <span className={`font-semibold ${statusColor} whitespace-nowrap`}>
            ● {statusText}
          </span>
          <span className="text-[#8994A5] whitespace-nowrap">
            ในลิฟต์:{' '}
            <strong
              className={
                passengersInside.length >= state.elevatorCapacity
                  ? 'text-[#D64B4B]'
                  : 'text-[#E4E7ED]'
              }
            >
              {passengersInside.length}/{state.elevatorCapacity}
            </strong>
          </span>
        </div>
      </div>

      {/* Row 2: Floor Title + Live Cabin Roster Chips */}
      <div className="w-full flex flex-wrap sm:flex-nowrap items-center justify-between gap-1.5 px-1.5 py-1 bg-[#090B10] border border-[#1C2430] text-[10px] sm:text-[11px]">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="text-[#E4E7ED] font-semibold truncate">
            {currentFloorData?.nameTh || formatFloorLabel(state.currentFloor)}
          </span>
          <span
            className={`px-1.5 py-0 border text-[9px] font-bold shrink-0 whitespace-nowrap ${statusMeta.badgeClass}`}
          >
            {statusMeta.label}
          </span>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto max-w-full shrink-0">
          <Users className="w-3 h-3 text-[#70A88A] shrink-0" />
          {passengersInside.length === 0 ? (
            <span className="text-[#8994A5]/70 whitespace-nowrap">
              ห้องโดยสารว่าง
            </span>
          ) : (
            passengersInside.map((p) => {
              const isProtector = !p.isDangerous && p.cabinTrait === 'PROTECTOR';
              return (
                <span
                  key={p.id}
                  title={`${p.name} (${p.identifier}) → ${formatFloorLabel(p.requestedFloor)}`}
                  className={`px-1.5 py-0.2 border whitespace-nowrap shrink-0 flex items-center gap-1 ${
                    isProtector
                      ? 'bg-[#142921] border-[#70A88A]/70 text-[#E4E7ED]'
                      : 'bg-[#141923] border-[#2C384D] text-[#E4E7ED]'
                  }`}
                >
                  {isProtector && <Shield className="w-2.5 h-2.5 text-[#70A88A]" />}
                  <span>{p.name.split(' ')[0]}</span>
                  <strong className="text-[#D8A34B]">
                    →{formatFloorShort(p.requestedFloor)}
                  </strong>
                </span>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
};
