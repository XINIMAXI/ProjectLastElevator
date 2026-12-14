import { FloorData } from '../types/game';

export const FLOORS_DATA: FloorData[] = [
  {
    floorNumber: -1,
    shortLabel: 'B2',
    nameEn: 'B2 — Flooded Pump Vault',
    nameTh: 'ชั้น B2 — ห้องปั๊มน้ำลึกและคลังร้าง',
    description:
      'ชั้นใต้ดินลึกสุดใต้โรงแรม อับชื้นด้วยไอน้ำและเสียงปั๊มน้ำโบราณที่ทำงานไม่เคยหยุด',
    atmosphere:
      'กลิ่นสนิมเหล็กผสมน้ำขังเย็นเฉียบ มีร่องรอยบันไดหนีไฟเก่าที่ถูกปิดตาย',
    objective:
      'ตรวจรับผู้โดยสารชั้นลึกสุดและใช้แหล่งไฟสำรองฉุกเฉินหากจำเป็น',
  },
  {
    floorNumber: 0,
    shortLabel: 'B1',
    nameEn: 'B1 — Boiler & Backup Generator',
    nameTh: 'ชั้น B1 — ชั้นใต้ดินห้องเครื่องและหม้อแปลง',
    description:
      'ชั้นใต้ดินห้องเครื่องที่มีเครื่องปั่นไฟสำรองประจำโรงแรม สามารถดึงพลังงานสำรองได้ 1 ครั้งต่อกะ',
    atmosphere:
      'เสียงเครื่องยนต์ดีเซลคำรามแผ่วๆ กลิ่นน้ำมันเครื่องผสมไอน้ำร้อนและเขม่าถ่าน',
    objective:
      'ตรวจรับช่าง/พนักงานกะดึก และใช้เครื่องปั่นไฟสำรองหากพลังงานลิฟต์เริ่มวิกฤต',
  },
  {
    floorNumber: 1,
    shortLabel: '1F',
    nameEn: 'Floor 1 — Desolate Lobby',
    nameTh: 'ชั้น 1 — โถงล็อบบี้ร้าง',
    description:
      'โถงทางเข้าหลักของโรงแรมเก่า ประตูกระจกด้านนอกถูกล็อคตาย มีเพียงเคาน์เตอร์ต้อนรับและสมุดทะเบียนแขก',
    atmosphere:
      'กลิ่นกระดาษเก่าและฝุ่นละออง แสงไฟฟลูออเรสเซนต์กะพริบถี่เป็นจังหวะ',
    objective:
      'คัดกรองผู้โดยสารที่ล็อบบี้ และตรวจสอบประวัติก่อนเคลื่อนลิฟต์',
  },
  {
    floorNumber: 2,
    shortLabel: '2F',
    nameEn: 'Floor 2 — Dim Guest Rooms',
    nameTh: 'ชั้น 2 — ทางเดินห้องพักแขก (201–208)',
    description:
      'ชั้นห้องพักแขกมาตรฐาน พรมทางเดินสีแดงเข้มทอดยาวไปยังความมืด ประตูหลายห้องถูกแง้มทิ้งไว้',
    atmosphere:
      'เสียงเคาะฝาผนังเบาๆ สลับกับเสียงหยดน้ำจากเพดาน กลิ่นดอกไม้แห้งจางๆ',
    objective:
      'นำส่งผู้โดยสารที่มีห้องพักถูกต้อง และระวังสิ่งแปลกปลอมที่แฝงตัวระหว่างห้องพัก',
  },
  {
    floorNumber: 3,
    shortLabel: '3F',
    nameEn: 'Floor 3 — Banquet Hall & Night Kitchen',
    nameTh: 'ชั้น 3 — ห้องจัดเลี้ยงและครัวร้าง (301–308)',
    description:
      'โถงจัดเลี้ยงเก่าที่ปิดปรับปรุงพร้อมห้องครัวโรงแรม โต๊ะอาหารคลุมผ้าขาวเรียงรายในความสลัว',
    atmosphere:
      'เสียงเครื่องแก้วกระทบกันเองในห้องครัวและกลิ่นควันอาหารจางๆ ชวนขนลุก',
    objective:
      'รับส่งพนักงานครัวและแขกห้องพักชั้น 3 โดยหลีกเลี่ยงวิญญาณจากงานเลี้ยงเก่า',
  },
  {
    floorNumber: 4,
    shortLabel: '4F',
    nameEn: 'Floor 4 — VIP Suites & Forbidden Archive',
    nameTh: 'ชั้น 4 — โซน VIP และหอจดหมายเหตุ (401–406)',
    description:
      'ชั้นห้องสวีทหรูหราและห้องเก็บแฟ้มคดีเก่าของโรงแรม แสงไฟสีสลัวสะท้อนผนังไม้สักเก่าแก่',
    atmosphere:
      'เงียบสงัดจนได้ยินเสียงนาฬิกาแขวนเดินถอยหลัง มีร่องรอยสิ่งผิดปกติเข้มข้น',
    objective:
      'คุ้มกันแขก VIP และผู้ตรวจการ รวมถึงสกัดสิ่งแปลกปลอมระดับสูง',
  },
  {
    floorNumber: 5,
    shortLabel: '5F',
    nameEn: 'Floor 5 — Observation Deck & Control Hub',
    nameTh: 'ชั้น 5 — หอควบคุมและสวนดาดฟ้า',
    description:
      'ชั้นควบคุมระบบเครื่องกลลิฟต์และทางออกสู่สวนดาดฟ้า ลมกลางคืนพัดผ่านช่องระบายอากาศ',
    atmosphere:
      'ลมกรรโชกหวีดหวิวผ่านช่องบานเกล็ด สายเคเบิลลิฟต์แกว่งตัวกระทบผนังคอนกรีต',
    objective:
      'เคลียร์ผู้โดยสารให้ครบและสับสวิตช์ปิดกะดึกเมื่อถึงชั้นสูงสุด',
  },
  {
    floorNumber: 6,
    shortLabel: '6F',
    nameEn: 'Floor 6 — Crescent Penthouse & Tower Control',
    nameTh: 'ชั้น 6 — เพนท์เฮาส์ชั้นบนสุดและห้องควบคุมหอคอย',
    description:
      'ชั้นสูงสุดเฉพาะคืนพิเศษของอาคารหอคอย ชมทิวทัศน์เมืองยามตีสามพร้อมสวิตช์หลักของปล่องลิฟต์',
    atmosphere:
      'อากาศเย็นเฉียบเหนือยอดตึก เสียงระฆังยอดหอคอยดังแผ่วๆ ในความมืด',
    objective:
      'เคลียร์ผู้โดยสารทุกชั้นให้ครบแล้วจอดปิดกะที่ชั้น 6F อย่างปลอดภัย',
  },
];

export function formatFloorShort(floor: number): string {
  if (floor === -1) return 'B2';
  if (floor === 0) return 'B1';
  return `${floor}F`;
}

export function formatFloorLabel(floor: number): string {
  if (floor === -1) return 'ชั้น B2';
  if (floor === 0) return 'ชั้น B1';
  return `ชั้น ${floor}`;
}

export function formatFloorRangeLabel(floors: number[]): string {
  if (!floors || floors.length === 0) return 'B1–5F';
  const sorted = [...floors].sort((a, b) => a - b);
  return `${formatFloorShort(sorted[0])}–${formatFloorShort(sorted[sorted.length - 1])}`;
}

export function getFloorData(floor: number): FloorData | undefined {
  return FLOORS_DATA.find((f) => f.floorNumber === floor);
}
