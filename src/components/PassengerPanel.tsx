import React from 'react';
import { Passenger } from '../types/game';
import { formatFloorLabel } from '../data/floors';
import { PixelPortrait } from './PixelPortraits';
import {
  MapPin,
  Search,
  AlertOctagon,
  CheckCircle2,
  Star,
  Shield,
  Zap,
  BookOpen,
} from 'lucide-react';

interface PassengerPanelProps {
  passenger: Passenger | null;
  currentFloor: number;
}

export const PassengerPanel: React.FC<PassengerPanelProps> = ({
  passenger,
  currentFloor,
}) => {
  if (!passenger) {
    return (
      <section className="w-full h-full bg-[#141923] p-2.5 border-b md:border-b-0 md:border-r border-[#1C2430] flex flex-col items-center justify-center min-h-[116px] text-center select-none">
        <div className="w-7 h-7 rounded-full border border-[#2C384D] bg-[#090B10] flex items-center justify-center text-[#8994A5] mb-1.5">
          <MapPin className="w-3.5 h-3.5 text-[#D8A34B]" />
        </div>
        <p className="text-xs sm:text-sm font-semibold text-[#E4E7ED] mb-0.5 font-mono">
          ไม่มีผู้โดยสารรอที่{formatFloorLabel(currentFloor)}
        </p>
        <p className="text-[11px] text-[#8994A5] max-w-[300px] leading-snug">
          โถงทางเดินว่างเปล่า เลือกชั้นด้านล่างเพื่อรับหรือส่งผู้โดยสาร
        </p>
      </section>
    );
  }

  const revealedClues = passenger.inspectionClues.filter((c) => c.revealed);
  const totalClues = passenger.inspectionClues.length;
  const isStoryEntity =
    passenger.characterRole && passenger.characterRole !== 'ORDINARY_NPC';

  return (
    <section className="w-full md:h-full bg-[#141923] p-2 sm:p-2.5 border-b md:border-b-0 md:border-r border-[#1C2430] text-[#E4E7ED] select-none flex flex-col justify-between gap-1.5 overflow-hidden">
      {/* Top Header: Identifier & Requested Floor */}
      <div className="flex items-start justify-between gap-1.5">
        <div className="flex flex-wrap items-center gap-1 min-w-0">
          <span className="px-1 py-0.2 text-[9px] font-mono font-bold bg-[#090B10] border border-[#1C2430] text-[#D8A34B]">
            รอเรียก
          </span>
          {isStoryEntity && (
            <span className="px-1 py-0.2 text-[9px] font-mono font-bold bg-[#2E2413] border border-[#D8A34B]/60 text-[#D8A34B] flex items-center gap-0.5">
              <BookOpen className="w-2.5 h-2.5" />
              คดี
            </span>
          )}
          {passenger.isMissionTarget && (
            <span className="px-1 py-0.2 text-[9px] font-mono font-bold bg-[#142921] border border-[#70A88A] text-[#70A88A] flex items-center gap-0.5">
              <Star className="w-2.5 h-2.5 fill-current" />
              เป้าหมาย
            </span>
          )}
          {passenger.revealedRisk &&
            !passenger.isDangerous &&
            passenger.cabinTrait === 'PROTECTOR' && (
              <span className="px-1 py-0.2 text-[9px] font-mono font-bold bg-[#142921] border border-[#70A88A] text-[#70A88A] flex items-center gap-0.5">
                <Shield className="w-2.5 h-2.5" />
                คุ้มกัน
              </span>
            )}
          {passenger.revealedRisk &&
            !passenger.isDangerous &&
            (passenger.energyBonusOnAdmit || passenger.energyBonusOnDeliver) && (
              <span className="px-1 py-0.2 text-[9px] font-mono font-bold bg-[#2E2413] border border-[#D8A34B]/70 text-[#D8A34B] flex items-center gap-0.5">
                <Zap className="w-2.5 h-2.5" />
                +{passenger.energyBonusOnAdmit || passenger.energyBonusOnDeliver}E
              </span>
            )}
          <h2 className="text-xs sm:text-sm font-bold text-[#E4E7ED] leading-tight truncate">
            {passenger.name}{' '}
            <span className="text-[11px] font-normal text-[#8994A5]">
              ({passenger.identifier})
            </span>
          </h2>
        </div>

        {/* Requested Floor Badge */}
        <div className="flex items-center gap-1 px-1.5 py-0.5 bg-[#090B10] border border-[#2C384D] text-[11px] font-mono shrink-0">
          <MapPin className="w-3 h-3 text-[#D8A34B]" />
          <span className="text-[#8994A5] hidden sm:inline">ไป:</span>
          <span className="font-bold text-[#D8A34B]">
            {formatFloorLabel(passenger.requestedFloor)}
          </span>
        </div>
      </div>

      {/* Center Layout: Compact Portrait + Description & Statement */}
      <div className="flex gap-2 items-start">
        <div className="shrink-0 flex flex-col items-center">
          <PixelPortrait
            variant={passenger.portraitVariant}
            className="w-12 h-12 sm:w-16 sm:h-16"
            isGlitching={passenger.isDangerous && passenger.revealedRisk}
          />
          <div className="mt-1 w-full text-center">
            {passenger.revealedRisk ? (
              <span
                className={`inline-block px-1 py-0 text-[9px] font-mono font-bold border ${
                  passenger.riskRating === 'อันตรายสูงสุด' ||
                  passenger.riskRating === 'สูง'
                    ? 'bg-[#3A1418] text-[#D64B4B] border-[#D64B4B]'
                    : 'bg-[#142921] text-[#70A88A] border-[#70A88A]'
                }`}
              >
                {passenger.riskRating}
              </span>
            ) : (
              <span className="inline-block px-1 py-0 text-[9px] font-mono bg-[#090B10] text-[#8994A5] border border-[#1C2430]">
                ไม่ระบุ
              </span>
            )}
          </div>
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1 font-mono">
          <p className="text-[10px] sm:text-[11px] text-[#8994A5] leading-snug italic line-clamp-2">
            "{passenger.visualDescription}"
          </p>

          <div className="px-2 py-1 bg-[#090B10] border border-[#1C2430] text-[#E4E7ED] text-[11px] sm:text-xs leading-snug">
            <span className="text-[#D8A34B] font-bold">คำกล่าว: </span>
            <span>"{passenger.publicStatement}"</span>
          </div>
        </div>
      </div>

      {/* Discovered Clues Section */}
      <div className="bg-[#090B10] border border-[#1C2430] px-2 py-1.5 text-[11px] font-mono">
        <div className="flex items-center justify-between text-[10px] text-[#8994A5] mb-1">
          <div className="flex items-center gap-1">
            <Search className="w-3 h-3 text-[#D8A34B]" />
            <span className="font-semibold">
              เบาะแส {revealedClues.length}/{totalClues} · ซักถาม{' '}
              {passenger.currentQuestionIndex}/{passenger.questionResponses.length}
            </span>
          </div>
          <span className="text-[9px]">
            {revealedClues.length === 0
              ? 'ยังไม่ตรวจค้น'
              : revealedClues.length === totalClues
              ? 'ค้นครบแล้ว'
              : 'พบเบาะแส'}
          </span>
        </div>

        {revealedClues.length === 0 ? (
          <p className="text-[10px] sm:text-[11px] text-[#8994A5]/70 italic truncate">
            กด "ตรวจค้น" หรือ "ซักถาม" ด้านล่างเพื่อดูหลักฐาน
          </p>
        ) : (
          <div className="space-y-1 max-h-[68px] sm:max-h-[92px] overflow-y-auto pr-0.5">
            {revealedClues.map((clue) => (
              <div
                key={clue.id}
                className={`px-1.5 py-1 border text-[10px] sm:text-[11px] leading-snug flex items-start gap-1.5 ${
                  clue.isSuspicious
                    ? 'border-[#D64B4B]/70 bg-[#3A1418]/25 text-[#E87A82]'
                    : 'border-[#70A88A]/60 bg-[#142921]/25 text-[#70A88A]'
                }`}
              >
                {clue.isSuspicious ? (
                  <AlertOctagon className="w-3 h-3 shrink-0 text-[#D64B4B] mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-3 h-3 shrink-0 text-[#70A88A] mt-0.5" />
                )}
                <div className="flex-1 min-w-0">
                  <span className="font-bold">{clue.title}: </span>
                  <span>{clue.description}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
