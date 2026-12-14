import React, { useState } from 'react';
import {
  X,
  Lock,
  CheckCircle2,
  Sparkles,
  BookOpen,
  Users,
  Skull,
  Search,
  RotateCcw,
  ShoppingBag,
  Coins,
  Check,
} from 'lucide-react';
import { STORY_CASES } from '../data/storyCases';
import { PASSENGER_TEMPLATES } from '../data/passengerTemplates';
import {
  isCasePackUnlockedForPlayer,
  isTemplateUnlockedForPlayer,
  SHOP_PACKS,
} from '../data/shopPacks';
import { CollectionProgress, StoryCaseDefinition } from '../types/game';
import { PixelPortrait } from './PixelPortraits';

interface CollectionScreenProps {
  collection: CollectionProgress;
  onClose: () => void;
  onPurchasePack?: (packId: string) => { success: boolean; message: string };
  onResetCollection?: () => void;
}

type ArchiveTab = 'CASES' | 'NPCS' | 'SHOP';
type CaseFilter = 'ALL' | 'ACTIVE' | 'CLEARED';

export const CollectionScreen: React.FC<CollectionScreenProps> = ({
  collection,
  onClose,
  onPurchasePack,
  onResetCollection,
}) => {
  const [activeTab, setActiveTab] = useState<ArchiveTab>('CASES');
  const [caseFilter, setCaseFilter] = useState<CaseFilter>('ALL');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);
  const [shopFeedback, setShopFeedback] = useState<{
    success: boolean;
    text: string;
  } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const clearedCount = collection.clearedCaseIds.length;
  const totalFragments = STORY_CASES.reduce((sum, c) => sum + c.fragments.length, 0);
  const discoveredCount = collection.unlockedFragmentIds.length;

  const ordinaryTemplates = PASSENGER_TEMPLATES.filter(
    (t) => t.characterRole === 'ORDINARY_NPC' || t.characterRole === 'CASE_WITNESS'
  );

  const filteredCases = STORY_CASES.filter((c) => {
    const isCleared = collection.clearedCaseIds.includes(c.caseId);
    if (caseFilter === 'ACTIVE') return !isCleared;
    if (caseFilter === 'CLEARED') return isCleared;
    return true;
  });

  const selectedCase: StoryCaseDefinition | undefined = STORY_CASES.find(
    (c) => c.caseId === selectedCaseId
  );

  const getPackTitleForCase = (packId?: string) => {
    if (!packId) return '';
    return SHOP_PACKS.find((p) => p.packId === packId)?.title || 'แพ็กเสริมในร้านค้า';
  };

  const getPackTitleForTemplate = (templateId: string) => {
    const pack = SHOP_PACKS.find((p) => p.unlockedTemplateIds.includes(templateId));
    return pack?.title || 'แพ็กเสริมในร้านค้า';
  };

  const handleBuyPack = (packId: string) => {
    if (!onPurchasePack) return;
    const res = onPurchasePack(packId);
    setShopFeedback({ success: res.success, text: res.message });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="แฟ้มวิญญาณ ทำเนียบแขก และร้านค้ากะดึก"
      className="absolute inset-0 z-40 bg-[#090B10] text-[#E4E7ED] flex flex-col font-mono select-none overflow-hidden"
    >
      {/* Top Header */}
      <header className="shrink-0 bg-[#141923] border-b-2 border-[#1C2430] px-3 py-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 bg-[#090B10] border border-[#D8A34B] flex items-center justify-center shrink-0">
            <BookOpen className="w-4 h-4 text-[#D8A34B]" />
          </div>
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-[#E4E7ED] truncate">
              แฟ้มคดี & ร้านค้ากะดึก (ARCHIVE & SHOP)
            </h1>
            <p className="text-[11px] text-[#8994A5] leading-snug truncate">
              ปลดปล่อยแล้ว {clearedCount}/{STORY_CASES.length} · เบาะแส{' '}
              {discoveredCount}/{totalFragments} · เข้าเวร{' '}
              {collection.totalRunsCompleted} กะ
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className="px-2 py-1 bg-[#090B10] border border-[#D8A34B]/60 text-xs font-bold text-[#D8A34B] flex items-center gap-1 whitespace-nowrap">
            <Coins className="w-3.5 h-3.5" />
            <span>{collection.hotelCredits}฿</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="ปิดหน้าแฟ้มคดี"
            className="px-2.5 py-1.5 bg-[#1C2430] hover:bg-[#2C384D] border border-[#2C384D] text-xs font-bold text-[#E4E7ED] flex items-center gap-1 whitespace-nowrap"
          >
            <X className="w-3.5 h-3.5 text-[#D8A34B]" />
            <span>ปิด</span>
          </button>
        </div>
      </header>

      {/* Main Navigation Tabs */}
      <nav className="shrink-0 bg-[#141923] border-b border-[#1C2430] px-3 py-1.5 flex flex-wrap items-center justify-between gap-1.5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setActiveTab('CASES');
              setSelectedCaseId(null);
            }}
            className={`px-2.5 py-1 text-xs font-bold border flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'CASES'
                ? 'bg-[#D8A34B] text-[#090B10] border-[#D8A34B]'
                : 'bg-[#090B10] text-[#8994A5] border-[#1C2430] hover:text-[#E4E7ED]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>คดี & วิญญาณ ({clearedCount}/{STORY_CASES.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('NPCS');
              setSelectedCaseId(null);
            }}
            className={`px-2.5 py-1 text-xs font-bold border flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'NPCS'
                ? 'bg-[#8FA8DF] text-[#090B10] border-[#8FA8DF]'
                : 'bg-[#090B10] text-[#8994A5] border-[#1C2430] hover:text-[#E4E7ED]'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>ทำเนียบแขก ({ordinaryTemplates.length})</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab('SHOP');
              setSelectedCaseId(null);
              setShopFeedback(null);
            }}
            className={`px-2.5 py-1 text-xs font-bold border flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
              activeTab === 'SHOP'
                ? 'bg-[#70A88A] text-[#090B10] border-[#70A88A]'
                : 'bg-[#090B10] text-[#D8A34B] border-[#D8A34B]/50 hover:bg-[#1C2430]'
            }`}
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>ร้านค้าตัวละคร ({collection.hotelCredits}฿)</span>
          </button>
        </div>

        {onResetCollection && (
          <div className="flex items-center gap-1.5">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="text-[10px] text-[#8994A5] hover:text-[#D64B4B] flex items-center gap-1 whitespace-nowrap"
              >
                <RotateCcw className="w-3 h-3" />
                <span>ล้างสถิติ</span>
              </button>
            ) : (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    onResetCollection();
                    setSelectedCaseId(null);
                    setShopFeedback(null);
                    setConfirmReset(false);
                  }}
                  className="px-1.5 py-0.5 bg-[#3A1418] border border-[#D64B4B] text-[10px] text-[#E87A82] font-bold whitespace-nowrap"
                >
                  ยืนยันล้างข้อมูล
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-1.5 py-0.5 bg-[#141923] border border-[#2C384D] text-[10px] text-[#8994A5] whitespace-nowrap"
                >
                  ยกเลิก
                </button>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Main Content Body */}
      <div className="flex-1 overflow-y-auto p-3">
        {activeTab === 'SHOP' ? (
          <div className="max-w-4xl mx-auto space-y-3">
            <div className="p-3 bg-[#141923] border border-[#70A88A]/50 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="space-y-0.5">
                <div className="font-bold text-[#70A88A] flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4" />
                  <span>ร้านค้าปลดล็อคตัวละคร & ชุดเหตุการณ์ใหม่</span>
                </div>
                <p className="text-[11px] text-[#8994A5]">
                  รับเงินรางวัลทุกครั้งที่จบกะดึก (และทิปจากแขก VIP ในลิฟต์) เพื่อนำมาซื้อแพ็กเพิ่มตัวละครและคดีลี้ลับใหม่!
                </p>
              </div>
              <div className="px-3 py-1.5 bg-[#090B10] border border-[#D8A34B] text-sm font-bold text-[#D8A34B] flex items-center gap-1.5 shrink-0">
                <Coins className="w-4 h-4" />
                <span>ยอดคงเหลือ: {collection.hotelCredits}฿</span>
              </div>
            </div>

            {shopFeedback && (
              <div
                role="status"
                className={`p-2.5 border text-xs flex items-center gap-2 ${
                  shopFeedback.success
                    ? 'bg-[#142921] border-[#70A88A] text-[#70A88A]'
                    : 'bg-[#3A1418] border-[#D64B4B] text-[#E87A82]'
                }`}
              >
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{shopFeedback.text}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {SHOP_PACKS.map((pack) => {
                const isPurchased = collection.purchasedPackIds.includes(pack.packId);
                const canAfford = collection.hotelCredits >= pack.priceCredits;

                return (
                  <div
                    key={pack.packId}
                    className={`p-3 border-2 flex flex-col justify-between gap-2.5 ${
                      isPurchased
                        ? 'bg-[#111E1A] border-[#70A88A]'
                        : 'bg-[#141923] border-[#2C384D]'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-bold text-[#8FA8DF] uppercase">
                            {pack.subtitle}
                          </span>
                          <h2 className="text-sm font-bold text-[#E4E7ED]">
                            {pack.title}
                          </h2>
                        </div>
                        <span
                          className={`px-2 py-0.5 text-xs font-bold border shrink-0 whitespace-nowrap ${
                            isPurchased
                              ? 'bg-[#142921] border-[#70A88A] text-[#70A88A]'
                              : 'bg-[#2E2413] border-[#D8A34B] text-[#D8A34B]'
                          }`}
                        >
                          {isPurchased ? 'เป็นเจ้าของแล้ว' : `${pack.priceCredits}฿`}
                        </span>
                      </div>

                      <p className="text-[11px] text-[#8994A5] leading-relaxed">
                        {pack.description}
                      </p>

                      <div className="flex flex-wrap gap-1 pt-1">
                        {pack.highlightNames.map((name) => (
                          <span
                            key={name}
                            className="px-1.5 py-0.5 bg-[#090B10] border border-[#1C2430] text-[10px] text-[#E4E7ED]"
                          >
                            + {name}
                          </span>
                        ))}
                      </div>
                    </div>

                    {isPurchased ? (
                      <div className="w-full py-2 px-3 bg-[#142921]/70 border border-[#70A88A] text-[#70A88A] text-xs font-bold flex items-center justify-center gap-1.5">
                        <Check className="w-4 h-4" />
                        <span>ปลดล็อคเข้าสู่รอบสุ่มแล้ว</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleBuyPack(pack.packId)}
                        disabled={!canAfford}
                        className={`w-full py-2 px-3 border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                          canAfford
                            ? 'bg-[#D8A34B] hover:bg-[#E8B55C] text-[#090B10] border-[#D8A34B] active:scale-[0.99]'
                            : 'bg-[#090B10] border-[#1C2430] text-[#8994A5]/45 cursor-not-allowed'
                        }`}
                      >
                        <Coins className="w-3.5 h-3.5" />
                        <span>
                          {canAfford
                            ? `ซื้อปลดล็อค (${pack.priceCredits}฿)`
                            : `เงินไม่พอ (ต้องการ ${pack.priceCredits}฿)`}
                        </span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ) : activeTab === 'NPCS' ? (
          <div className="space-y-3">
            <div className="p-2.5 bg-[#141923] border border-[#1C2430] text-xs text-[#8994A5] leading-relaxed">
              <strong className="text-[#E4E7ED]">ทำเนียบแขกและพยาน ({ordinaryTemplates.length} ราย):</strong>{' '}
              ชาวบ้าน แขกทั่วไป และตัวละครป่วนที่สุ่มเจอในทุกกะ เลือกซื้อแพ็กเสริมในแท็บ{' '}
              <strong className="text-[#70A88A]">ร้านค้าตัวละคร</strong> เพื่อขยายรายชื่อแขกใหม่ๆ
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {ordinaryTemplates.map((tpl) => {
                const isPackUnlocked = isTemplateUnlockedForPlayer(
                  tpl.templateId,
                  collection
                );
                const isEncountered =
                  collection.encounteredTemplateIds.includes(tpl.templateId);

                return (
                  <div
                    key={tpl.templateId}
                    className={`p-2.5 border flex items-start gap-2.5 ${
                      !isPackUnlocked
                        ? 'bg-[#0D1017] border-[#1C2430] opacity-75'
                        : isEncountered
                        ? 'bg-[#141923] border-[#2C384D]'
                        : 'bg-[#0E131C] border-[#1C2430]'
                    }`}
                  >
                    <div className="shrink-0">
                      {!isPackUnlocked || !isEncountered ? (
                        <div className="w-14 h-14 bg-[#090B10] border border-[#1C2430] flex items-center justify-center text-[#8994A5]/50">
                          <Lock className="w-5 h-5" />
                        </div>
                      ) : (
                        <PixelPortrait
                          variant={tpl.portraitVariant}
                          className="w-14 h-14"
                        />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <span className="block text-xs font-bold text-[#E4E7ED] truncate mb-0.5">
                        {!isPackUnlocked
                          ? '[ล็อค · แพ็กเสริมร้านค้า]'
                          : isEncountered
                          ? tpl.identifier
                          : '??? (ยังไม่เคยพบในลิฟต์)'}
                      </span>

                      {!isPackUnlocked ? (
                        <p className="text-[11px] text-[#D8A34B] leading-snug">
                          ซื้อ "{getPackTitleForTemplate(tpl.templateId)}" ในร้านค้าเพื่อปลดล็อค
                        </p>
                      ) : isEncountered ? (
                        <>
                          <p className="text-[11px] text-[#70A88A] font-semibold mb-1">
                            {tpl.publicIdentity}
                          </p>
                          <p className="text-[11px] text-[#8994A5] leading-snug">
                            {tpl.personality}
                          </p>
                        </>
                      ) : (
                        <p className="text-[11px] text-[#8994A5]/70 leading-snug">
                          ตรวจค้น ซักถาม หรือรับ-ส่งผู้โดยสารรายนี้ในกะดึกเพื่อบันทึกข้อมูล
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : selectedCase ? (
          /* Single Case Detailed View (Simple Wish / Liberation Archive) */
          (() => {
            const isPackUnlocked = isCasePackUnlockedForPlayer(
              selectedCase.caseId,
              collection
            );
            const isCleared = collection.clearedCaseIds.includes(selectedCase.caseId);
            const unlockedCount = selectedCase.fragments.filter((f) =>
              collection.unlockedFragmentIds.includes(f.id)
            ).length;
            const mainTemplate = PASSENGER_TEMPLATES.find((t) =>
              selectedCase.linkedPassengerTemplateIds.includes(t.templateId)
            );

            return (
              <div className="max-w-3xl mx-auto space-y-3">
                <button
                  type="button"
                  onClick={() => setSelectedCaseId(null)}
                  className="px-2.5 py-1 bg-[#141923] hover:bg-[#1C2430] border border-[#2C384D] text-xs font-bold text-[#D8A34B]"
                >
                  ← กลับหน้ารายการคดี
                </button>

                <div
                  className={`p-3.5 border-2 ${
                    isCleared
                      ? 'bg-[#111E1A] border-[#70A88A]'
                      : !isPackUnlocked
                      ? 'bg-[#0D1017] border-[#1C2430]'
                      : 'bg-[#141923] border-[#D8A34B]/60'
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#1C2430]">
                    <div className="flex items-start gap-3">
                      {isPackUnlocked && (unlockedCount > 0 || isCleared) && mainTemplate ? (
                        <PixelPortrait
                          variant={mainTemplate.portraitVariant}
                          className="w-16 h-16 shrink-0"
                        />
                      ) : (
                        <div className="w-16 h-16 shrink-0 bg-[#090B10] border border-[#1C2430] flex items-center justify-center">
                          {!isPackUnlocked ? (
                            <Lock className="w-6 h-6 text-[#8994A5]" />
                          ) : (
                            <Skull className="w-6 h-6 text-[#D8A34B]/70" />
                          )}
                        </div>
                      )}
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="px-1.5 py-0.5 bg-[#090B10] border border-[#2C384D] text-[10px] font-bold text-[#D8A34B]">
                            {selectedCase.caseCode}
                          </span>
                          <span className="px-1.5 py-0.5 bg-[#090B10] border border-[#1C2430] text-[10px] text-[#8FA8DF]">
                            {selectedCase.category}
                          </span>
                          {isCleared && (
                            <span className="px-1.5 py-0.5 bg-[#142921] border border-[#70A88A] text-[10px] font-bold text-[#70A88A] flex items-center gap-1">
                              <Sparkles className="w-3 h-3" />
                              สมปรารถนา / ปลดปล่อยถาวรแล้ว
                            </span>
                          )}
                        </div>
                        <h2 className="text-base font-bold text-[#E4E7ED]">
                          {!isPackUnlocked
                            ? '[ยังไม่ปลดล็อค — ซื้อแพ็กเสริมในร้านค้า]'
                            : selectedCase.title}
                        </h2>
                        <p className="text-xs text-[#8994A5] mt-1 leading-relaxed">
                          {!isPackUnlocked
                            ? `ปลดล็อคได้จาก "${getPackTitleForCase(selectedCase.packId)}" ในแท็บร้านค้า`
                            : selectedCase.shortTeaser}
                        </p>
                      </div>
                    </div>

                    <div className="px-2.5 py-1 bg-[#090B10] border border-[#1C2430] text-xs font-bold shrink-0">
                      เบาะแส: {unlockedCount}/{selectedCase.fragments.length}
                    </div>
                  </div>

                  {isPackUnlocked && !isCleared && (
                    <div className="mt-3 p-2.5 bg-[#2E2413]/50 border border-[#D8A34B]/60 text-xs">
                      <div className="font-bold text-[#D8A34B] mb-0.5">
                        เป้าหมายการปลดปล่อยภายในลิฟต์ (เมื่อสุ่มเจอในกะดึก):
                      </div>
                      <p className="text-[#E4E7ED] leading-relaxed">
                        {selectedCase.fulfillGoalText}
                      </p>
                    </div>
                  )}

                  {isPackUnlocked && (
                    <div className="mt-3 space-y-2">
                      <h3 className="text-xs font-bold text-[#D8A34B] flex items-center gap-1.5">
                        <Search className="w-3.5 h-3.5" />
                        <span>เรื่องราวและเบาะแส ({unlockedCount}/{selectedCase.fragments.length}):</span>
                      </h3>

                      {selectedCase.fragments.map((frag, idx) => {
                        const isFragUnlocked =
                          collection.unlockedFragmentIds.includes(frag.id);
                        return (
                          <div
                            key={frag.id}
                            className={`p-2.5 border text-xs leading-relaxed ${
                              isFragUnlocked
                                ? 'bg-[#090B10] border-[#70A88A]/50 text-[#E4E7ED]'
                                : 'bg-[#090B10]/60 border-[#1C2430] text-[#8994A5]'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-1">
                              <span className="font-bold flex items-center gap-1.5">
                                {isFragUnlocked ? (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#70A88A]" />
                                ) : (
                                  <Lock className="w-3.5 h-3.5 text-[#8994A5]" />
                                )}
                                {isFragUnlocked
                                  ? `เบาะแสที่ ${idx + 1}: ${frag.title}`
                                  : `เบาะแสที่ ${idx + 1}: [ยังไม่ถูกค้นพบ]`}
                              </span>
                            </div>
                            {isFragUnlocked ? (
                              <p className="text-[#E4E7ED]">{frag.content}</p>
                            ) : (
                              <p className="text-[11px] text-[#D8A34B]/90 italic">
                                คำใบ้: {frag.sourceHint}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {isCleared && (
                    <div className="mt-4 pt-3 border-t border-[#70A88A]/40 space-y-2.5 text-xs">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <div className="p-2 bg-[#090B10] border border-[#1C2430]">
                          <div className="text-[10px] text-[#8994A5]">ดวงวิญญาณ / ผู้เคราะห์ร้าย</div>
                          <div className="font-bold text-[#E4E7ED] mt-0.5">
                            {selectedCase.victimOrGhostName}
                          </div>
                        </div>
                        <div className="p-2 bg-[#090B10] border border-[#D64B4B]/50">
                          <div className="text-[10px] text-[#E87A82]">ต้นเหตุเบื้องหลัง</div>
                          <div className="font-bold text-[#D64B4B] mt-0.5">
                            {selectedCase.culpritName}
                          </div>
                          <div className="text-[11px] text-[#8994A5] mt-0.5">
                            {selectedCase.culpritRoleNote}
                          </div>
                        </div>
                      </div>

                      <div className="p-2.5 bg-[#090B10] border border-[#2C384D] space-y-1.5">
                        <div className="text-[11px] font-bold text-[#D8A34B]">
                          บทสรุปเรื่องราว:
                        </div>
                        <p className="text-[#E4E7ED] leading-relaxed">
                          {selectedCase.fullResolutionSummary}
                        </p>
                        <p className="text-[11px] text-[#8994A5] italic pt-1 border-t border-[#1C2430]">
                          แรงบันดาลใจ: {selectedCase.inspirationNote}
                        </p>
                      </div>

                      <div className="p-2.5 bg-[#142921]/70 border border-[#70A88A] space-y-1">
                        <div className="text-[11px] font-bold text-[#70A88A] flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>ผลลัพธ์ถาวร (สมปรารถนาแล้ว):</span>
                        </div>
                        <p className="text-[#E4E7ED] leading-relaxed">
                          {selectedCase.liberationEpilogue}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          })()
        ) : (
          /* Case Grid View with Clean Sub-Filters */
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 p-2 bg-[#141923] border border-[#1C2430] text-[11px]">
              <span className="text-[#8994A5]">
                แต่ละกะอาจเป็น <strong className="text-[#70A88A]">กะปกติ</strong> หรือสุ่มเกิด{' '}
                <strong className="text-[#D8A34B]">1 คดีวิญญาณ</strong> ให้ช่วยปลดปล่อยให้สมปรารถนาภายในลิฟต์ (ปลดปล่อยแล้วจะไม่กลับมาหลอกอีกถาวร)
              </span>
              <div className="flex gap-1 shrink-0">
                {(['ALL', 'ACTIVE', 'CLEARED'] as CaseFilter[]).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setCaseFilter(f)}
                    className={`px-2 py-0.5 text-[10px] font-bold border ${
                      caseFilter === f
                        ? 'bg-[#D8A34B] text-[#090B10] border-[#D8A34B]'
                        : 'bg-[#090B10] text-[#8994A5] border-[#1C2430]'
                    }`}
                  >
                    {f === 'ALL'
                      ? 'ทั้งหมด'
                      : f === 'ACTIVE'
                      ? 'รอปลดปล่อย'
                      : 'ปลดปล่อยแล้ว'}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {filteredCases.length === 0 ? (
                <div className="col-span-full py-10 text-center text-xs text-[#8994A5]">
                  ไม่มีคดีในหมวดหมู่นี้
                </div>
              ) : (
                filteredCases.map((storyCase) => {
                  const isPackUnlocked = isCasePackUnlockedForPlayer(
                    storyCase.caseId,
                    collection
                  );
                  const isCleared = collection.clearedCaseIds.includes(storyCase.caseId);
                  const unlockedCount = storyCase.fragments.filter((f) =>
                    collection.unlockedFragmentIds.includes(f.id)
                  ).length;
                  const mainTemplate = PASSENGER_TEMPLATES.find((t) =>
                    storyCase.linkedPassengerTemplateIds.includes(t.templateId)
                  );

                  return (
                    <button
                      key={storyCase.caseId}
                      type="button"
                      onClick={() => setSelectedCaseId(storyCase.caseId)}
                      className={`text-left p-2.5 border transition-all flex items-start gap-2.5 ${
                        isCleared
                          ? 'bg-[#111E1A] hover:bg-[#162721] border-[#70A88A]'
                          : !isPackUnlocked
                          ? 'bg-[#0C0F16] border-[#1C2430] opacity-75'
                          : unlockedCount > 0
                          ? 'bg-[#141923] hover:bg-[#1C2430] border-[#D8A34B]/70'
                          : 'bg-[#0E131C] hover:bg-[#141923] border-[#2C384D]'
                      }`}
                    >
                      <div className="shrink-0">
                        {isPackUnlocked && (unlockedCount > 0 || isCleared) && mainTemplate ? (
                          <PixelPortrait
                            variant={mainTemplate.portraitVariant}
                            className="w-14 h-14"
                          />
                        ) : (
                          <div className="w-14 h-14 bg-[#090B10] border border-[#1C2430] flex items-center justify-center">
                            {!isPackUnlocked ? (
                              <Lock className="w-5 h-5 text-[#8994A5]/60" />
                            ) : (
                              <Skull className="w-5 h-5 text-[#D8A34B]/60" />
                            )}
                          </div>
                        )}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-1 mb-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span className="px-1 py-0.2 bg-[#090B10] border border-[#1C2430] text-[10px] font-bold text-[#D8A34B] shrink-0">
                              {storyCase.caseCode}
                            </span>
                            <span className="text-[10px] text-[#8FA8DF] truncate">
                              {storyCase.category}
                            </span>
                          </div>
                          <span
                            className={`px-1.5 py-0.2 text-[10px] font-bold border shrink-0 whitespace-nowrap ${
                              isCleared
                                ? 'bg-[#142921] text-[#70A88A] border-[#70A88A]'
                                : !isPackUnlocked
                                ? 'bg-[#090B10] text-[#8994A5] border-[#1C2430]'
                                : 'bg-[#2E2413] text-[#D8A34B] border-[#D8A34B]/60'
                            }`}
                          >
                            {isCleared
                              ? 'ปลดปล่อยแล้ว ✓'
                              : !isPackUnlocked
                              ? 'ซื้อในร้านค้า'
                              : 'รอปลดปล่อยในลิฟต์'}
                          </span>
                        </div>

                        <h3 className="text-xs sm:text-[13px] font-bold text-[#E4E7ED] truncate mb-0.5">
                          {!isPackUnlocked
                            ? `[ล็อค · ${getPackTitleForCase(storyCase.packId)}]`
                            : storyCase.title}
                        </h3>

                        <p className="text-[11px] text-[#8994A5] line-clamp-2 leading-snug">
                          {!isPackUnlocked
                            ? 'ซื้อแพ็กในร้านค้าเพื่อเปิดโอกาสสุ่มพบดวงวิญญาณคดีนี้'
                            : isCleared
                            ? storyCase.liberationEpilogue
                            : storyCase.fulfillGoalText}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
