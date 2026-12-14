import React, { useState } from 'react';
import { ALL_FLOORS, CollectionProgress, GameState } from '../types/game';
import {
  Trophy,
  Skull,
  RotateCcw,
  Home,
  Zap,
  Shield,
  Search,
  Users,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  AlertTriangle,
  Layers,
  BookOpen,
  Coins,
  Sparkles,
} from 'lucide-react';
import { formatFloorRangeLabel } from '../data/floors';
import { calculateScore } from '../game/scoringSystem';

interface GameOverScreenProps {
  state: GameState;
  collection?: CollectionProgress;
  lastRunPayout?: number | null;
  onRestart: () => void;
  onReplaySeed: () => void;
  onOpenArchive?: () => void;
  onMainMenu: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = ({
  state,
  collection,
  lastRunPayout,
  onRestart,
  onReplaySeed,
  onOpenArchive,
  onMainMenu,
}) => {
  const [showDetails, setShowDetails] = useState(false);

  const isWin = state.gameStatus === 'WON';
  const score = state.scoreBreakdown || calculateScore(state, isWin);
  const rank = score.grade;
  const activeFloors =
    state.activeFloors && state.activeFloors.length > 0
      ? state.activeFloors
      : [...ALL_FLOORS];
  const payout = lastRunPayout ?? state.earnedCredits ?? 0;

  const rankColor =
    rank === 'S'
      ? 'text-[#F0B554] border-[#F0B554] bg-[#F0B554]/10'
      : rank === 'A'
      ? 'text-[#70A88A] border-[#70A88A] bg-[#70A88A]/10'
      : rank === 'B'
      ? 'text-[#8FA8DF] border-[#8FA8DF] bg-[#8FA8DF]/10'
      : rank === 'C'
      ? 'text-[#D8A34B] border-[#D8A34B] bg-[#D8A34B]/10'
      : 'text-[#D64B4B] border-[#D64B4B] bg-[#D64B4B]/10';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gameover-title"
      className="fixed inset-0 z-50 bg-[#090B10]/95 flex items-center justify-center p-3 select-none overflow-y-auto"
    >
      <div
        className={`w-full max-w-md bg-[#141923] border-2 p-4 sm:p-5 text-[#E4E7ED] font-mono shadow-2xl my-auto max-h-[95dvh] overflow-y-auto ${
          isWin
            ? 'border-[#70A88A] shadow-[0_0_30px_rgba(112,168,138,0.25)]'
            : 'border-[#D64B4B] shadow-[0_0_30px_rgba(214,75,75,0.3)]'
        }`}
      >
        {/* Title Icon and Headline */}
        <div className="flex flex-col items-center text-center pb-3 border-b border-[#1C2430] mb-3">
          <div
            className={`w-12 h-12 border-2 flex items-center justify-center mb-2 ${
              isWin
                ? 'border-[#70A88A] bg-[#142921] text-[#70A88A]'
                : 'border-[#D64B4B] bg-[#3A1418] text-[#D64B4B]'
            }`}
          >
            {isWin ? (
              <Trophy className="w-7 h-7" />
            ) : (
              <Skull className="w-7 h-7 animate-pulse" />
            )}
          </div>

          <div className="flex items-center gap-2 text-[10px] text-[#8994A5] mb-1">
            <span>{state.runId}</span>
            <span>·</span>
            <span>SEED: {state.seed}</span>
          </div>

          <span
            className={`text-[11px] font-bold tracking-widest uppercase mb-0.5 ${
              isWin ? 'text-[#70A88A]' : 'text-[#D64B4B]'
            }`}
          >
            {isWin ? 'SHIFT COMPLETED · 06:00 AM' : 'SHIFT FAILED · CRITICAL BREACH'}
          </span>

          <h1 id="gameover-title" className="text-lg font-bold tracking-wide">
            {isWin ? 'รอดชีวิตผ่านกะดึกสำเร็จ!' : 'ภารกิจกะดึกล้มเหลว'}
          </h1>

          {/* Score, Grade & Cash Payout */}
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
            <div className="px-3 py-1 bg-[#090B10] border border-[#1C2430] text-center">
              <div className="text-[9px] text-[#8994A5]">คะแนนรวม</div>
              <div className="text-sm sm:text-base font-bold text-[#D8A34B] tabular-nums">
                {score.totalScore} / 1000
              </div>
            </div>
            <div className={`px-3 py-1 border text-center ${rankColor}`}>
              <div className="text-[9px] opacity-80">เกรด</div>
              <div className="text-sm sm:text-base font-bold">RANK [{rank}]</div>
            </div>
            <div className="px-3 py-1 bg-[#090B10] border border-[#D8A34B]/60 text-center">
              <div className="text-[9px] text-[#8994A5]">รายได้กะนี้</div>
              <div className="text-sm sm:text-base font-bold text-[#D8A34B] flex items-center justify-center gap-1 tabular-nums">
                <Coins className="w-3.5 h-3.5" />
                +{payout}฿
              </div>
            </div>
          </div>
        </div>

        {/* Mission & Outcome Summary */}
        <div className="p-2.5 bg-[#090B10] border border-[#1C2430] mb-3 text-xs leading-relaxed">
          <div className="flex items-center justify-between text-[10px] text-[#D8A34B] font-bold mb-1">
            <span>ภารกิจ: {state.mission.title.split(' (')[0]}</span>
            <span className={isWin ? 'text-[#70A88A]' : 'text-[#D64B4B]'}>
              {isWin ? 'สำเร็จ' : 'ล้มเหลว'}
            </span>
          </div>
          <p className="text-[#E4E7ED] text-[11px]">{state.endingReason}</p>

          {state.activeCaseId && (
            <div
              className={`mt-2 p-1.5 border text-[11px] flex items-center justify-between gap-2 ${
                state.activeCaseResolved
                  ? 'bg-[#142921]/60 border-[#70A88A] text-[#70A88A]'
                  : 'bg-[#1C2430]/50 border-[#2C384D] text-[#8994A5]'
              }`}
            >
              <span className="flex items-center gap-1 truncate">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{state.activeCaseTitle}</span>
              </span>
              <span className="font-bold shrink-0 whitespace-nowrap">
                {state.activeCaseResolved ? 'ปลดปล่อยแล้ว ✓' : 'ยังไม่คลี่คลาย'}
              </span>
            </div>
          )}

          {!isWin && state.criticalDecisionCause && (
            <div className="mt-2 p-1.5 bg-[#3A1418]/40 border border-[#D64B4B]/60 text-[11px] text-[#E87A82] flex items-start gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-[#D64B4B]" />
              <span>สาเหตุวิกฤต: {state.criticalDecisionCause}</span>
            </div>
          )}
        </div>

        {/* Detailed Statistics Grid */}
        <div className="grid grid-cols-2 gap-1.5 mb-3 text-xs">
          <div className="p-2 bg-[#090B10] border border-[#1C2430] flex items-center justify-between">
            <span className="flex items-center gap-1 text-[#8994A5] text-[11px]">
              <Zap className="w-3.5 h-3.5 text-[#D8A34B]" />
              พลังงาน:
            </span>
            <span className="font-bold text-[#D8A34B]">{state.energy}%</span>
          </div>

          <div className="p-2 bg-[#090B10] border border-[#1C2430] flex items-center justify-between">
            <span className="flex items-center gap-1 text-[#8994A5] text-[11px]">
              <Shield className="w-3.5 h-3.5 text-[#70A88A]" />
              ความปลอดภัย:
            </span>
            <span className="font-bold text-[#70A88A]">{state.safety}%</span>
          </div>

          <div className="p-2 bg-[#090B10] border border-[#1C2430] flex items-center justify-between">
            <span className="flex items-center gap-1 text-[#8994A5] text-[11px]">
              <Users className="w-3.5 h-3.5 text-[#70A88A]" />
              ส่งสำเร็จ:
            </span>
            <span className="font-bold text-[#E4E7ED]">
              {state.stats.deliveredCount} คน
            </span>
          </div>

          <div className="p-2 bg-[#090B10] border border-[#1C2430] flex items-center justify-between">
            <span className="flex items-center gap-1 text-[#8994A5] text-[11px]">
              <Users className="w-3.5 h-3.5 text-[#8FA8DF]" />
              ปฏิเสธ:
            </span>
            <span className="font-bold text-[#E4E7ED]">
              {state.stats.rejectedCount} คน
            </span>
          </div>

          <div className="p-2 bg-[#090B10] border border-[#1C2430] flex items-center justify-between">
            <span className="flex items-center gap-1 text-[#8994A5] text-[11px]">
              <Search className="w-3.5 h-3.5 text-[#D8A34B]" />
              เบาะแสที่พบ:
            </span>
            <span className="font-bold text-[#D8A34B]">
              {state.discoveredClueIds.length} จุด
            </span>
          </div>

          <div className="p-2 bg-[#090B10] border border-[#1C2430] flex items-center justify-between">
            <span className="text-[#8994A5] text-[11px]">ตัดสินใจพลาด:</span>
            <span
              className={`font-bold ${
                state.stats.incorrectDecisions > 0
                  ? 'text-[#D64B4B]'
                  : 'text-[#70A88A]'
              }`}
            >
              {state.stats.incorrectDecisions} ครั้ง
            </span>
          </div>

          <div className="col-span-2 p-2 bg-[#090B10] border border-[#1C2430] flex items-center justify-between">
            <span className="flex items-center gap-1 text-[#8994A5] text-[11px]">
              <Layers className="w-3.5 h-3.5 text-[#70A88A]" />
              สำรวจชั้นลิฟต์ ({formatFloorRangeLabel(activeFloors)}):
            </span>
            <span className="font-bold text-[#E4E7ED]">
              {state.completedFloors.length}/{activeFloors.length} ชั้น
            </span>
          </div>
        </div>

        {/* Collapsible Run Summary Details (Score Breakdown, Passenger Results, Incidents) */}
        <div className="mb-3 border border-[#1C2430] bg-[#090B10]">
          <button
            type="button"
            onClick={() => setShowDetails((v) => !v)}
            aria-expanded={showDetails}
            className="w-full px-2.5 py-1.5 flex items-center justify-between text-[11px] text-[#8994A5] hover:text-[#E4E7ED] bg-[#141923]"
          >
            <span>รายละเอียดคะแนน ผู้โดยสาร และเหตุการณ์ ({state.passengers.length} ราย)</span>
            {showDetails ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          {showDetails && (
            <div className="p-2.5 space-y-2.5 text-[11px] max-h-48 overflow-y-auto">
              {/* Score breakdown */}
              <div className="space-y-0.5 border-b border-[#1C2430] pb-2">
                <div className="text-[10px] text-[#D8A34B] font-bold">การคำนวณคะแนน:</div>
                <div className="flex justify-between">
                  <span className="text-[#8994A5]">ภารกิจหลัก:</span>
                  <span>+{score.missionCompletion}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8994A5]">จัดการผู้โดยสาร:</span>
                  <span>+{score.passengerHandling}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8994A5]">เบาะแส ({state.discoveredClueIds.length} จุด):</span>
                  <span>+{score.cluesDiscovered}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8994A5]">ภารกิจเสริม:</span>
                  <span>+{score.optionalObjective}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#8994A5]">โบนัสพลังงาน & ความปลอดภัย:</span>
                  <span>+{score.safetyBonus + score.energyBonus}</span>
                </div>
                {score.penalties > 0 && (
                  <div className="flex justify-between text-[#D64B4B]">
                    <span>หักคะแนนตัดสินใจพลาด:</span>
                    <span>-{score.penalties}</span>
                  </div>
                )}
              </div>

              {/* Passenger results */}
              <div className="space-y-1">
                <div className="text-[10px] text-[#8FA8DF] font-bold">
                  เฉลยตัวตนผู้โดยสาร:
                </div>
                {state.passengers.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-2 text-[10px] border-b border-[#1C2430]/50 pb-1"
                  >
                    <div className="truncate">
                      <span className="font-bold text-[#E4E7ED]">{p.name}</span>{' '}
                      <span
                        className={
                          p.isDangerous ? 'text-[#D64B4B]' : 'text-[#70A88A]'
                        }
                      >
                        [{p.isDangerous ? 'อันตราย' : 'บริสุทธิ์'}]
                      </span>
                    </div>
                    <span
                      className={`flex-shrink-0 ${
                        p.status === 'eliminated'
                          ? 'text-[#D64B4B] font-bold'
                          : 'text-[#8994A5]'
                      }`}
                    >
                      {p.status === 'delivered'
                        ? 'ส่งแล้ว'
                        : p.status === 'rejected'
                        ? 'ปฏิเสธ'
                        : p.status === 'eliminated'
                        ? 'ถูกสังหารในลิฟต์'
                        : p.status === 'admitted'
                        ? 'อยู่ในลิฟต์'
                        : 'ตกค้าง'}
                    </span>
                  </div>
                ))}
              </div>

              {/* Major incidents */}
              {state.majorIncidents.length > 0 && (
                <div className="space-y-1">
                  <div className="text-[10px] text-[#E87A82] font-bold">
                    เหตุการณ์สำคัญ:
                  </div>
                  <ul className="list-disc pl-4 space-y-0.5 text-[10px] text-[#8994A5]">
                    {state.majorIncidents.map((inc, i) => (
                      <li key={i}>{inc}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons: Play Again, Replay Same Seed, Main Menu */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            data-start="true"
            onClick={onRestart}
            aria-label="เล่นรอบใหม่ (สุ่ม Seed ใหม่)"
            className="w-full py-2.5 px-3 bg-[#D8A34B] hover:bg-[#E8B55C] text-[#090B10] font-bold border border-[#D8A34B] flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <RotateCcw className="w-4 h-4" />
            <span>เล่นรอบใหม่ (PLAY AGAIN)</span>
          </button>

          <button
            type="button"
            onClick={onReplaySeed}
            aria-label="เล่น Seed เดิมซ้ำ"
            className="w-full py-2 px-3 bg-[#142921] hover:bg-[#1E3B30] text-[#70A88A] font-semibold border border-[#70A88A]/60 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>เล่น Seed เดิมซ้ำ ({state.seed})</span>
          </button>

          {onOpenArchive && (
            <button
              type="button"
              onClick={onOpenArchive}
              aria-label="เปิดดูแฟ้มคดีและร้านค้าตัวละคร"
              className="w-full py-2 px-3 bg-[#1B2338] hover:bg-[#24304D] text-[#8FA8DF] font-semibold border border-[#8FA8DF]/60 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <BookOpen className="w-4 h-4" />
              <span>เปิดแฟ้มคดี & ร้านค้าตัวละคร ({collection?.hotelCredits ?? 0}฿)</span>
            </button>
          )}

          <button
            type="button"
            onClick={onMainMenu}
            aria-label="กลับสู่หน้าเมนูหลัก"
            className="w-full py-2 px-3 bg-[#1C2430] hover:bg-[#2C384D] text-[#E4E7ED] font-semibold border border-[#2C384D] flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <Home className="w-4 h-4 text-[#8994A5]" />
            <span>กลับหน้าเมนูหลัก (MAIN MENU)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
