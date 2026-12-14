import { CollectionProgress, ShopPackDefinition } from '../types/game';

export const SHOP_PACKS: ShopPackDefinition[] = [
  {
    packId: 'pack_nightlife_chaos',
    title: 'แพ็กแขกป่วนราตรี & กะดึกอารมณ์ดี',
    subtitle: 'ตัวละครป่วนฮา + ทิปพิเศษ',
    description:
      'เพิ่มแขกและพนักงานรอบดึกสายป่วนกับสายแจกทิป ทั้งเสี่ยขี้เมา บาร์เทนเดอร์ พ่อค้าหมูปิ้ง และนักดนตรีข้างถนน!',
    priceCredits: 140,
    unlockedCaseIds: [],
    unlockedTemplateIds: ['drunk_vip', 'night_bartender', 'street_vendor', 'musician'],
    highlightNames: ['เสี่ยขี้เมาโซน VIP', 'บาร์เทนเดอร์กะดึก', 'ลุงขายหมูปิ้งรอบดึก', 'นักดนตรีเปิดหมวก'],
  },
  {
    packId: 'pack_neon_midnight',
    title: 'แพ็กอาถรรพ์สายลับ & เสียงเพลงวิกาล',
    subtitle: 'ปลดล็อคคดี #09–#10 + แขกใหม่ 4 ราย',
    description:
      'ปลดล็อคคดีปริศนาคนสวมแมสก์คีย์การ์ดซ้อน (#09) และนักข่าวสายสืบ (#10) พร้อมหมอดูทาโรต์และดีเจวิญญาณ',
    priceCredits: 190,
    unlockedCaseIds: ['CASE_09', 'CASE_10'],
    unlockedTemplateIds: ['pale_twin', 'reporter', 'tarot_reader', 'ghost_dj'],
    highlightNames: ['คนสวมแมสก์ดำ (คดี #09)', 'นักข่าวสืบสวน (คดี #10)', 'หมอดูไพ่ทาโรต์', 'ดีเจกะผี'],
  },
  {
    packId: 'pack_archive_heist',
    title: 'แพ็กหอจดหมายเหตุ & รถเข็นเที่ยงคืน',
    subtitle: 'ปลดล็อคคดี #11–#12 + แขกใหม่ 4 ราย',
    description:
      'ปลดล็อคคดีผู้ตรวจการตัวปลอม (#11) และแม่บ้านคลอโรฟอร์ม (#12) พร้อมนักสืบเอกชนและนักล้วงกระเป๋าในลิฟต์',
    priceCredits: 260,
    unlockedCaseIds: ['CASE_11', 'CASE_12'],
    unlockedTemplateIds: ['inspector', 'night_maid', 'private_eye', 'pickpocket'],
    highlightNames: ['ผู้ตรวจการตัวปลอม (คดี #11)', 'แม่บ้านคลอโรฟอร์ม (คดี #12)', 'นักสืบเอกชน', 'มิจฉาชีพล้วงกระเป๋า'],
  },
  {
    packId: 'pack_grand_conspiracy',
    title: 'แพ็กมหาวิปโยค Grand Nocturne',
    subtitle: 'ปลดล็อคคดี #13–#14 + บอสและผู้บงการ',
    description:
      'ปลดล็อค 2 คดีใหญ่สุดท้าย: หมอผีสะกดวิญญาณ (#13) และผู้บงการใหญ่ชั้นควบคุม (#14) พร้อมช่างภาพงานศพ & สตอล์กเกอร์!',
    priceCredits: 340,
    unlockedCaseIds: ['CASE_13', 'CASE_14'],
    unlockedTemplateIds: ['priest', 'corrupt_manager', 'funeral_photo', 'elevator_stalker'],
    highlightNames: ['หมอผี/นักปราบเถื่อน (คดี #13)', 'ผู้บงการใหญ่ (คดี #14)', 'ช่างภาพงานศพ', 'ชายเงาในลิฟต์'],
  },
];

// Templates & Cases included by default in Starter Edition (unlocked immediately without packs)
export const PACK_ONLY_TEMPLATE_IDS = new Set<string>(
  SHOP_PACKS.flatMap((p) => p.unlockedTemplateIds)
);

export const PACK_ONLY_CASE_IDS = new Set<string>(
  SHOP_PACKS.flatMap((p) => p.unlockedCaseIds)
);

export function isTemplateUnlockedForPlayer(
  templateId: string,
  collection?: CollectionProgress
): boolean {
  if (!PACK_ONLY_TEMPLATE_IDS.has(templateId)) return true;
  const owned = new Set(collection?.purchasedPackIds ?? []);
  return SHOP_PACKS.some(
    (pack) => owned.has(pack.packId) && pack.unlockedTemplateIds.includes(templateId)
  );
}

export function isCasePackUnlockedForPlayer(
  caseId: string,
  collection?: CollectionProgress
): boolean {
  if (!PACK_ONLY_CASE_IDS.has(caseId)) return true;
  const owned = new Set(collection?.purchasedPackIds ?? []);
  return SHOP_PACKS.some(
    (pack) => owned.has(pack.packId) && pack.unlockedCaseIds.includes(caseId)
  );
}
