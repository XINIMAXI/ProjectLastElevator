import React, { useEffect, useRef } from 'react';
import { LogEntry, LogEntryType } from '../types/game';

interface InvestigationLogProps {
  logs: LogEntry[];
  textSize?: 'small' | 'medium' | 'large';
}

const BADGE_CONFIG: Record<
  LogEntryType,
  { label: string; bg: string; text: string; border: string }
> = {
  SYSTEM: {
    label: 'ระบบ',
    bg: 'bg-[#1C2430]',
    text: 'text-[#8994A5]',
    border: 'border-[#2C384D]',
  },
  PASSENGER: {
    label: 'ผู้โดยสาร',
    bg: 'bg-[#142921]',
    text: 'text-[#70A88A]',
    border: 'border-[#70A88A]/40',
  },
  WARNING: {
    label: 'คำเตือน',
    bg: 'bg-[#2E2413]',
    text: 'text-[#D8A34B]',
    border: 'border-[#D8A34B]/50',
  },
  INVESTIGATION: {
    label: 'ตรวจสอบ',
    bg: 'bg-[#1B2338]',
    text: 'text-[#8FA8DF]',
    border: 'border-[#8FA8DF]/40',
  },
  DECISION: {
    label: 'ตัดสินใจ',
    bg: 'bg-[#2E1A1D]',
    text: 'text-[#E87A82]',
    border: 'border-[#A8323E]',
  },
  EVENT: {
    label: 'เหตุการณ์',
    bg: 'bg-[#1D2B2E]',
    text: 'text-[#6EC5B8]',
    border: 'border-[#6EC5B8]/40',
  },
  CRITICAL: {
    label: 'วิกฤต!',
    bg: 'bg-[#3A1418]',
    text: 'text-[#D64B4B]',
    border: 'border-[#D64B4B]',
  },
  LORE: {
    label: 'แฟ้มคดี!',
    bg: 'bg-[#2E2413]',
    text: 'text-[#F0B554]',
    border: 'border-[#F0B554]',
  },
};

export const InvestigationLog: React.FC<InvestigationLogProps> = ({
  logs,
  textSize = 'medium',
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const fontClass =
    textSize === 'small'
      ? 'text-[11px]'
      : textSize === 'large'
      ? 'text-[13px]'
      : 'text-xs';

  return (
    <section className="w-full flex-1 min-h-[84px] md:min-h-0 h-full bg-[#090B10] flex flex-col overflow-hidden">
      {/* Header bar */}
      <div className="shrink-0 flex items-center justify-between px-2 py-1 bg-[#141923] border-b border-[#1C2430] text-[10px] font-mono text-[#8994A5] uppercase tracking-wider select-none">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 bg-[#70A88A] rounded-full animate-pulse" />
          <span>บันทึกการสืบสวน (LOG)</span>
        </div>
        <span className="shrink-0 whitespace-nowrap">รายการ: {logs.length}</span>
      </div>

      {/* Scrolling Content */}
      <div
        ref={scrollRef}
        tabIndex={0}
        aria-label="บันทึกการสืบสวนและเหตุการณ์ เลื่อนเพื่อดูประวัติ"
        className="flex-1 overflow-y-auto p-1.5 sm:p-2 space-y-1.5 font-mono scroll-smooth focus:outline-none focus:ring-1 focus:ring-[#1C2430]"
      >
        {logs.map((entry) => {
          const badge = BADGE_CONFIG[entry.type] || BADGE_CONFIG.SYSTEM;
          return (
            <div
              key={entry.id}
              className={`p-1.5 border-l-2 bg-[#141923]/75 ${
                entry.type === 'LORE'
                  ? 'border-l-[#F0B554] bg-[#2E2413]/45'
                  : entry.type === 'CRITICAL'
                  ? 'border-l-[#D64B4B] bg-[#3A1418]/35'
                  : entry.type === 'WARNING'
                  ? 'border-l-[#D8A34B] bg-[#2E2413]/30'
                  : entry.type === 'INVESTIGATION'
                  ? 'border-l-[#8FA8DF]'
                  : 'border-l-[#1C2430]'
              }`}
            >
              <div className="flex items-center gap-1 mb-0.5 text-[10px] text-[#8994A5] min-w-0">
                <span className="font-semibold text-[#8994A5]/80 shrink-0 whitespace-nowrap">
                  [{entry.timestamp}]
                </span>
                <span
                  className={`px-1 py-0 border text-[9px] font-bold shrink-0 whitespace-nowrap ${badge.bg} ${badge.text} ${badge.border}`}
                >
                  {badge.label}
                </span>
                {entry.details && (
                  <span className="text-[10px] text-[#8994A5] italic truncate">
                    — {entry.details}
                  </span>
                )}
              </div>

              <p
                className={`${fontClass} leading-snug text-[#E4E7ED] whitespace-pre-wrap`}
              >
                {entry.text}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};
