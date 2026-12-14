import React from 'react';
import { GameEvent } from '../types/game';
import { AlertTriangle, Zap, Shield } from 'lucide-react';

interface EventModalProps {
  event: GameEvent;
  currentEnergy: number;
  onSelectChoice: (choiceIndex: number) => void;
}

export const EventModal: React.FC<EventModalProps> = ({
  event,
  currentEnergy,
  onSelectChoice,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="event-dialog-title"
      className="fixed inset-0 z-50 bg-[#090B10]/85 flex items-center justify-center p-2.5 sm:p-4 select-none"
    >
      <div className="w-full max-w-md max-h-[90dvh] overflow-y-auto bg-[#141923] border-2 border-[#D64B4B] p-3 sm:p-4 text-[#E4E7ED] shadow-[0_0_24px_rgba(214,75,75,0.3)] font-mono animate-in fade-in zoom-in-95 duration-200">
        {/* Header with warning icon */}
        <div className="flex items-center gap-2 border-b border-[#2C384D] pb-2 mb-2.5">
          <div className="p-1.5 bg-[#3A1418] border border-[#D64B4B] text-[#D64B4B] shrink-0">
            <AlertTriangle className="w-5 h-5 animate-pulse" />
          </div>
          <div className="min-w-0">
            <span className="text-[10px] text-[#D64B4B] font-bold tracking-widest uppercase block truncate">
              เกิดเหตุฉุกเฉินกะดึก (EMERGENCY ANOMALY)
            </span>
            <h2 id="event-dialog-title" className="text-sm sm:text-base font-bold text-[#E4E7ED] leading-snug">
              {event.title}
            </h2>
          </div>
        </div>

        {/* Subtitle / Sensor hint */}
        <p className="text-xs text-[#D8A34B] mb-2 font-semibold">
          [{event.subtitle}]
        </p>

        {/* Description body */}
        <div className="p-2.5 bg-[#090B10] border border-[#1C2430] mb-2.5 text-xs leading-relaxed text-[#E4E7ED]">
          {event.description}
        </div>

        {/* Strategic Choices */}
        <div className="space-y-1.5">
          <p className="text-[11px] text-[#8994A5] font-semibold">
            เลือกการตอบสนองของระบบ:
          </p>

          {event.choices.map((choice, idx) => {
            const canAffordChoice = choice.energyCost === 0 || currentEnergy >= choice.energyCost;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectChoice(idx)}
                disabled={!canAffordChoice}
                className={`w-full p-2.5 border text-left font-mono text-xs transition-all flex flex-col gap-1 ${
                  canAffordChoice
                    ? 'bg-[#1C2430] hover:bg-[#242E40] border-[#2C384D] text-[#E4E7ED] active:scale-[0.99]'
                    : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/40 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#E4E7ED]">
                    {idx + 1}. {choice.text}
                  </span>
                </div>

                <div className="flex items-center gap-2 text-[10px]">
                  {choice.energyCost > 0 && (
                    <span className="flex items-center gap-0.5 text-[#D8A34B]">
                      <Zap className="w-3 h-3" />
                      ใช้ {choice.energyCost} พลังงาน
                    </span>
                  )}
                  {choice.safetyEffect !== 0 && (
                    <span
                      className={`flex items-center gap-0.5 ${
                        choice.safetyEffect > 0 ? 'text-[#70A88A]' : 'text-[#D64B4B]'
                      }`}
                    >
                      <Shield className="w-3 h-3" />
                      ความปลอดภัย {choice.safetyEffect > 0 ? '+' : ''}
                      {choice.safetyEffect}
                    </span>
                  )}
                  {!canAffordChoice && (
                    <span className="text-[#D64B4B] font-bold">
                      (พลังงานไม่พอ)
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
