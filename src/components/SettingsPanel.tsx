import React from 'react';
import { GameSettings } from '../types/game';
import { X, Volume2, VolumeX, Type, Zap } from 'lucide-react';

interface SettingsPanelProps {
  settings: GameSettings;
  onUpdateSettings: (newSettings: Partial<GameSettings>) => void;
  onClose: () => void;
}

export const SettingsPanel: React.FC<SettingsPanelProps> = ({
  settings,
  onUpdateSettings,
  onClose,
}) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
      className="fixed inset-0 z-50 bg-[#090B10]/85 flex items-center justify-center p-3 select-none"
    >
      <div className="w-full max-w-sm bg-[#141923] border-2 border-[#1C2430] p-4 text-[#E4E7ED] font-mono shadow-2xl animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1C2430] pb-2 mb-4">
          <h2 id="settings-title" className="text-sm font-bold text-[#E4E7ED] tracking-wide flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-[#D8A34B]" />
            <span>การตั้งค่าระบบ (SETTINGS)</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างการตั้งค่า"
            className="p-1 text-[#8994A5] hover:text-[#E4E7ED] hover:bg-[#1C2430] border border-transparent hover:border-[#2C384D]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4 text-xs">
          {/* Sound Toggle and Volume */}
          <div className="bg-[#090B10] p-3 border border-[#1C2430]">
            <div className="flex items-center justify-between mb-2">
              <span className="flex items-center gap-1.5 font-semibold text-[#8994A5]">
                {settings.soundEnabled ? (
                  <Volume2 className="w-4 h-4 text-[#70A88A]" />
                ) : (
                  <VolumeX className="w-4 h-4 text-[#D64B4B]" />
                )}
                เสียงเอฟเฟกต์ (AUDIO FX)
              </span>
              <button
                type="button"
                onClick={() =>
                  onUpdateSettings({ soundEnabled: !settings.soundEnabled })
                }
                className={`px-2 py-0.5 text-[10px] font-bold border ${
                  settings.soundEnabled
                    ? 'bg-[#142921] border-[#70A88A] text-[#70A88A]'
                    : 'bg-[#2E1A1D] border-[#A8323E] text-[#E87A82]'
                }`}
              >
                {settings.soundEnabled ? 'เปิดใช้งาน' : 'ปิดเสียง'}
              </button>
            </div>

            {/* Volume slider */}
            <div className="flex items-center gap-2">
              <input
                type="range"
                min="0"
                max="100"
                step="5"
                value={settings.soundVolume}
                disabled={!settings.soundEnabled}
                onChange={(e) =>
                  onUpdateSettings({ soundVolume: Number(e.target.value) })
                }
                aria-label="ระดับความดังเสียง"
                className="w-full accent-[#D8A34B] bg-[#141923] h-1.5 cursor-pointer disabled:opacity-40"
              />
              <span className="text-[10px] text-[#8994A5] w-8 text-right font-mono tabular-nums">
                {settings.soundVolume}%
              </span>
            </div>
          </div>

          {/* Text Speed */}
          <div className="bg-[#090B10] p-3 border border-[#1C2430]">
            <p className="text-[#8994A5] font-semibold mb-2 flex items-center gap-1.5">
              <span>ความเร็วข้อความ (TEXT SPEED)</span>
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {(['slow', 'normal', 'fast'] as const).map((speed) => (
                <button
                  key={speed}
                  type="button"
                  onClick={() => onUpdateSettings({ textSpeed: speed })}
                  className={`py-1.5 px-1 border text-center text-[11px] font-mono transition-all ${
                    settings.textSpeed === speed
                      ? 'bg-[#D8A34B] text-[#090B10] border-[#D8A34B] font-bold'
                      : 'bg-[#141923] text-[#8994A5] hover:text-[#E4E7ED] border-[#1C2430]'
                  }`}
                >
                  {speed === 'slow' ? 'ช้า' : speed === 'normal' ? 'ปกติ' : 'เร็ว'}
                </button>
              ))}
            </div>
          </div>

          {/* Text Size */}
          <div className="bg-[#090B10] p-3 border border-[#1C2430]">
            <p className="text-[#8994A5] font-semibold mb-2 flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-[#8FA8DF]" />
              <span>ขนาดตัวอักษรบันทึก (LOG SIZE)</span>
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {(['small', 'medium', 'large'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => onUpdateSettings({ textSize: size })}
                  className={`py-1.5 px-1 border text-center text-[11px] font-mono transition-all ${
                    settings.textSize === size
                      ? 'bg-[#8FA8DF] text-[#090B10] border-[#8FA8DF] font-bold'
                      : 'bg-[#141923] text-[#8994A5] hover:text-[#E4E7ED] border-[#1C2430]'
                  }`}
                >
                  {size === 'small' ? 'เล็ก' : size === 'medium' ? 'ปานกลาง' : 'ใหญ่'}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Close CTA */}
        <button
          type="button"
          onClick={onClose}
          aria-label="บันทึกและปิดการตั้งค่า"
          className="mt-4 w-full py-2 bg-[#1C2430] hover:bg-[#2C384D] text-[#E4E7ED] border border-[#2C384D] text-xs font-bold"
        >
          ตกลง (CONFIRM)
        </button>
      </div>
    </div>
  );
};
