import React from 'react';
import { X, ShieldAlert, Award } from 'lucide-react';

interface CreditsModalProps {
  onClose: () => void;
}

export const CreditsModal: React.FC<CreditsModalProps> = ({ onClose }) => {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="credits-title"
      className="fixed inset-0 z-50 bg-[#090B10]/85 flex items-center justify-center p-3 select-none"
    >
      <div className="w-full max-w-sm bg-[#141923] border-2 border-[#1C2430] p-4 text-[#E4E7ED] font-mono shadow-2xl animate-in fade-in zoom-in-95 duration-150 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#1C2430] pb-2 mb-3">
          <h2 id="credits-title" className="text-sm font-bold text-[#D8A34B] flex items-center gap-1.5">
            <Award className="w-4 h-4" />
            <span>เครดิต & กฎของโรงแรม (CREDITS)</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าต่างเครดิต"
            className="p-1 text-[#8994A5] hover:text-[#E4E7ED] hover:bg-[#1C2430]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Story context */}
        <div className="space-y-3 text-xs leading-relaxed">
          <div className="p-2.5 bg-[#090B10] border border-[#1C2430]">
            <h3 className="font-bold text-[#E4E7ED] mb-1">
              THE LAST ELEVATOR · UPDATE V0.6
            </h3>
            <p className="text-[#8994A5] text-[11px]">
              เกมสืบสวนในกะดึกพร้อมรางลิฟต์สุ่มจำนวนชั้น (4–8 ชั้น ตั้งแต่ B2–6F) ปล่อยวิญญาณสมปรารถนาในรอบเดียว และร้านค้าปลดล็อคตัวละครเสริม
            </p>
          </div>

          <div className="p-2.5 bg-[#090B10] border border-[#1C2430]">
            <h3 className="font-bold text-[#D8A34B] mb-1 flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>กฎความปลอดภัย & ระบบกะดึก (V0.6)</span>
            </h3>
            <ul className="text-[11px] text-[#8994A5] space-y-1 list-disc pl-4">
              <li>สำรวจให้ครบทุกชั้นที่เปิดใช้งานในกะนั้น แล้วจอดปิดกะที่ชั้นบนสุด</li>
              <li>บางกะเป็นรอบปกติไร้คดี และบางกะสุ่มเกิด 1 คดีวิญญาณ — ช่วยส่งพยานหรือสกัดสิ่งลี้ลับในลิฟต์เพื่อปลดปล่อยวิญญาณให้สมปรารถนาถาวร</li>
              <li>จบกะรับเงินรางวัล (฿) เพื่อไปซื้อแพ็กตัวละครและคดีใหม่ในแท็บร้านค้า</li>
              <li><strong>ชั้นพิเศษ:</strong> กล้อง CCTV (สแกนเบาะแสฟรี), โซน VIP (ทิป +15฿/+8E), ระฆังทองเหลือง (ฟรี 1 ครั้ง/กะ +10 ปลอดภัย), และเครื่องปั่นไฟ B1 (+25E)</li>
            </ul>
          </div>

          <div className="p-2.5 bg-[#090B10] border border-[#1C2430] text-[11px] text-[#8994A5]">
            <p className="text-[#E4E7ED] font-semibold mb-1">พัฒนาโดย:</p>
            <p>Senior Indie Game Engineer & Systems Designer</p>
            <p className="mt-1 text-[10px] text-[#8994A5]/60">
              สร้างด้วย React, TypeScript, Tailwind CSS, Web Audio API & LocalStorage
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="ปิด"
          className="mt-4 w-full py-2 bg-[#1C2430] hover:bg-[#2C384D] text-[#E4E7ED] border border-[#2C384D] text-xs font-bold"
        >
          กลับสู่เมนู (RETURN)
        </button>
      </div>
    </div>
  );
};
