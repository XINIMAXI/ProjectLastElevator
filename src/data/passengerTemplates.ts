import {
  CabinChaosType,
  CabinTrait,
  CharacterRole,
  ClueSource,
  EvidenceConfidence,
  PortraitVariant,
  RiskLevel,
} from '../types/game';

export interface ClueBlueprint {
  title: string;
  description: string;
  isSuspicious: boolean;
  source: ClueSource;
  confidence: EvidenceConfidence;
  linkedFact: string;
}

export interface PassengerModeBlueprint {
  isDangerous: boolean;
  trueIdentity: string;
  riskRating: RiskLevel;
  normalBehavior: string;
  suspiciousBehavior: string;
  hiddenTraits: string[];
  publicStatementTemplate: string; // Supports {targetFloor} and {roomNumber}
  clues: ClueBlueprint[];
  questionResponses: string[];
  admitSafetyEffect: number;
  rejectSafetyEffect: number;
  energyBonusOnAdmit?: number;
  energyBonusOnDeliver?: number;
  cabinTrait?: CabinTrait;
  cabinChaos?: CabinChaosType;
  admitLogText: string;
  rejectLogText: string;
}

export interface PassengerTemplate {
  templateId: string;
  namePool: string[];
  identifier: string;
  personality: string;
  publicIdentity: string;
  characterRole: CharacterRole;
  caseId?: string;
  lootEvidenceId?: string;
  secondaryLootEvidenceId?: string;
  testimonyEvidenceId?: string;
  unlockedAfterFirstClear?: boolean;
  portraitVariant: PortraitVariant;
  visualDescription: string;
  allowedAppearFloors: number[];
  allowedDestFloors: number[];
  weight: number;
  canBeRescueTarget: boolean;
  modes: PassengerModeBlueprint[];
}

export const PASSENGER_TEMPLATES: PassengerTemplate[] = [
  {
    templateId: 'wet_suit',
    namePool: ['นายอัครเดช', 'นายธนากร', 'นายปรีชา'],
    identifier: 'ชายในสูทเปียกปอน',
    personality: 'เสียงแหบพร่า รีบร้อน ก้มหน้าหลบกล้อง',
    publicIdentity: 'แขกห้องพักชั้นบนที่เพิ่งเดินฝ่าพายุเข้ามา',
    characterRole: 'CASE_GHOST',
    caseId: 'CASE_01',
    lootEvidenceId: 'c01_ev_muddy_ledger',
    testimonyEvidenceId: 'c01_ev_rooftop_log',
    portraitVariant: 'wet_suit',
    visualDescription:
      'ชายร่างสูงในชุดสูทสีเข้มเปียกชุ่มจนแนบเนื้อ ยืนก้มหน้าสั่นเทา มีหยดน้ำไหลนองลงพื้น',
    allowedAppearFloors: [0, 1, 2],
    allowedDestFloors: [2, 3, 4],
    weight: 9,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'วิญญาณผู้จมน้ำจากคดีเก่าปี 2558',
        riskRating: 'สูง',
        normalBehavior: 'ยืนตัวสั่นเหมือนคนหนาวจัด',
        suspiciousBehavior: 'น้ำที่หยดลงพื้นมีสีดำและส่งกลิ่นโคลนบ่อบำบัด',
        hiddenTraits: ['ไม่มีบัตรห้องพัก', 'อุณหภูมิร่างกายต่ำกว่าปกติ', 'โกหกเรื่องสภาพอากาศ'],
        publicStatementTemplate:
          'ข้างนอกฝนตกหนักมากครับ... ขอผมขึ้นไปชั้น {targetFloor} หน่อย หนาวจนสั่นไปหมดแล้ว...',
        clues: [
          {
            title: 'กลิ่นและน้ำบนเสื้อผ้า',
            description:
              'น้ำที่หยดจากสูทส่งกลิ่นเหม็นเน่าคล้ายโคลนก้นบ่อบำบัด ทั้งที่บันทึกหน้าต่างล็อบบี้ระบุว่าคืนนี้ฟ้าโปร่งไร้ฝน',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'สภาพอากาศคืนนี้แห้งสนิท ไม่มีฝนตก',
          },
          {
            title: 'บันทึกทะเบียนแขกและกระเป๋าเสื้อ',
            description:
              'ไม่พบรายชื่อในสมุดเช็คอินคืนนี้ ในกระเป๋าเสื้อมีเพียงเศษตะไคร่น้ำและกระดาษคำไว้อาลัยผู้จมน้ำ',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ผู้โดยสารไม่ได้ลงทะเบียนเข้าพักจริง',
          },
        ],
        questionResponses: [
          'คุณพักห้องไหนครับ? -> "ห้อง 309 ครับ... เช็คอินตั้งแต่บ่าย" [บันทึกโรงแรม: ชั้น 3 มีห้อง 301-308 เท่านั้น]',
          'ทำไมตัวเปียกแต่ไม่มีร่ม? -> "ลืมไว้ที่รถ! อย่าถามมากได้ไหม เปิดประตูสิ!"',
          'ขอดูคีย์การ์ดหน่อยครับ -> "อยู่บนห้อง! คุณเป็นแค่พนักงานลิฟต์ ไม่มีสิทธิ์ซักไซ้แขก!"',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +5,
        admitLogText:
          'น้ำโคลนสีดำจากสูทไหลซึมเข้าแผงวงจรลิฟต์ เกิดประกายไฟช็อตและไอเย็นยะเยือกแผ่ซ่าน!',
        rejectLogText:
          'คุณปิดประตูปฏิเสธ ร่างในสูทเปียกแสยะยิ้มผิดรูปก่อนสลายกลายเป็นแอ่งน้ำเน่านอกประตูลิฟต์',
      },
      {
        isDangerous: false,
        trueIdentity: 'แขกผู้โชคร้ายที่ท่อน้ำห้องน้ำชั้นล่างแตกใส่',
        riskRating: 'ต่ำ',
        normalBehavior: 'ถือผ้าเช็ดหน้าซับน้ำและแสดงคีย์การ์ดชัดเจน',
        suspiciousBehavior: 'ตัวเปียกชุ่มคล้ายคนจมน้ำในแวบแรก',
        hiddenTraits: ['คีย์การ์ดถูกต้อง', 'ท่อน้ำระเบียงแตกจริง'],
        publicStatementTemplate:
          'ซวยชะมัด! ท่อดับเพลิงตรงบันไดหนีไฟแตกใส่ผมเต็มๆ ขอขึ้นชั้น {targetFloor} ไปเปลี่ยนชุดห้อง {roomNumber} ทีครับ!',
        clues: [
          {
            title: 'คีย์การ์ดและกลิ่นน้ำประปา',
            description:
              'ตรวจพบคีย์การ์ดห้อง {roomNumber} ลงทะเบียนถูกต้อง น้ำบนเสื้อมีกลิ่นคลอรีนน้ำประปาสะอาด ไม่ใช่กลิ่นเน่า',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'มีรายงานท่อประปาซึมที่โถงบันไดจริง',
          },
          {
            title: 'ภาพกล้องวงจรปิดทางเดิน',
            description:
              'กล้อง CCTV บันทึกภาพเขาเดินหลบน้ำพุ่งจากท่อน้ำแตกในอาคารเมื่อ 2 นาทีก่อน และมีเงาสะท้อนปกติ',
            isSuspicious: false,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'ยืนยันตัวตนจากกล้องวงจรปิด',
          },
        ],
        questionResponses: [
          'น้ำมาจากไหนครับ? -> "ท่อน้ำตรงห้องเก็บของชั้นนี้แตกใส่ผมเต็มๆ โชคดีคีย์การ์ดห้อง {roomNumber} ยังอยู่"',
          'ขอดูคีย์การ์ดครับ -> "นี่ครับ ห้อง {roomNumber} ชื่ออัครเดช ตรวจสอบได้เลย"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        admitLogText: 'ชายในสูทเปียกแสดงบัตรถูกต้องและยืนชิดมุมอย่างสุภาพ ไม่พบความผิดปกติใดๆ',
        rejectLogText: 'คุณปฏิเสธแขกที่ลงทะเบียนถูกต้อง! แผนกต้อนรับหักคะแนนความปลอดภัยฐานละเมิดบริการ',
      },
    ],
  },
  {
    templateId: 'flower_woman',
    namePool: ['คุณพิมพ์ผกา', 'คุณวราภรณ์', 'คุณณัฐิดา'],
    identifier: 'หญิงสาวถือดอกไม้สีขาว',
    personality: 'ตื่นตระหนก พูดเสียงสั่นแต่มีเหตุผล',
    publicIdentity: 'แขกหญิงผู้เข้าพักโรงแรม',
    characterRole: 'CASE_GHOST',
    caseId: 'CASE_05',
    lootEvidenceId: 'c05_ev_charred_bouquet',
    testimonyEvidenceId: 'c05_ev_padlock_blueprint',
    portraitVariant: 'flower_woman',
    visualDescription:
      'หญิงสาวในชุดเดรสสีครีม กอดช่อดอกพุดซ้อนสีขาวไว้แนบอก เหลียวมองทางเดินด้านหลังตลอดเวลา',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [2, 3, 4],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'แขกโรงแรมที่หนีความผิดปกติจากโถงทางเดิน',
        riskRating: 'ต่ำ',
        normalBehavior: 'ชีพจรเต้นเร็วจากความกลัว ตอบคำถามตรงไปตรงมา',
        suspiciousBehavior: 'กอดช่อดอกไม้แน่นและไม่ยอมวาง',
        hiddenTraits: ['มีใบเสร็จเช็คอินจริง', 'อุณหภูมิร่างกายปกติ 36.6°C'],
        publicStatementTemplate:
          'ช่วยด้วยค่ะ... ฉันลืมคีย์การ์ดไว้ในห้อง {roomNumber} พาฉันขึ้นไปชั้น {targetFloor} ที มีคนแปลกหน้าเดินตามฉัน!',
        clues: [
          {
            title: 'ใบเสร็จเช็คอินโรงแรม',
            description:
              'ตรวจพบใบเสร็จห้อง {roomNumber} ลงเวลาเข้าพัก 21:30 น. พร้อมตราประทับโรงแรมแท้และชื่อตรงกับสมุดทะเบียน',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'เป็นแขกผู้เข้าพักจริง',
          },
          {
            title: 'เซ็นเซอร์ชีวภาพและเงาสะท้อน',
            description:
              'อุณหภูมิร่างกาย 36.6°C อัตราการเต้นหัวใจสูงจากความตื่นตระหนก เงาในกระจกลิฟต์คมชัดปกติ',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'มีสัญญาณชีพมนุษย์สมบูรณ์',
          },
        ],
        questionResponses: [
          'ทำไมถือดอกไม้ตอนดึกขนาดนี้? -> "ฉันซื้อมาวางหน้าห้องพักเพื่อนที่ป่วยค่ะ ห้อง {roomNumber} ชั้น {targetFloor}"',
          'ใครเดินตามคุณมา? -> "เงาดำๆ ตรงหัวมุมบันไดค่ะ ฉันกลัวมาก ขอเข้าไปข้างในเถอะนะคะ"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        admitLogText: 'หญิงสาวก้าวเข้าลิฟต์อย่างโล่งใจ เธอช่วยสอดส่องความผิดปกติให้คุณอย่างระมัดระวัง',
        rejectLogText: 'คุณปิดประตูใส่เธอ เสียงร้องขอความช่วยเหลือดังสะท้อนก่อนขาดหายไปในความมืด!',
      },
      {
        isDangerous: true,
        trueIdentity: 'เจ้าสาววิญญาณผู้ตามหาผู้ร่วมขบวนศพ',
        riskRating: 'สูง',
        normalBehavior: 'พูดจาสุภาพและท่าทางอ่อนโยน',
        suspiciousBehavior: 'ดอกไม้สีขาวส่งกลิ่นฉุนเหมือนฟอร์มาลีนและกลีบดอกมีเถ้าถ่าน',
        hiddenTraits: ['ดอกไม้งานศพ', 'ใบมรณบัตรเก่า', 'ไม่มีชื่อในระบบ'],
        publicStatementTemplate:
          'ขออนุญาตขึ้นชั้น {targetFloor} หน่อยนะคะ... ดอกไม้พวกนี้กำลังจะเหี่ยวแล้ว แขกในห้อง {roomNumber} กำลังรอฉันอยู่...',
        clues: [
          {
            title: 'กลิ่นสารเคมีบนช่อดอกไม้',
            description:
              'ดอกพุดซ้อนแห้งกรอบเปื้อนเถ้ากระดูกและส่งกลิ่นฟอร์มาลีนรุนแรง ไม่ใช่ดอกไม้สดตามที่อ้าง',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ดอกไม้มาจากพิธีศพเก่า',
          },
          {
            title: 'ตรวจสอบห้องพักในระบบ',
            description:
              'ทะเบียนโรงแรมระบุว่าห้อง {roomNumber} ถูกปิดตายและโบกปูนทับมาตั้งแต่เหตุไฟไหม้เมื่อ 20 ปีก่อน',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ปลายทางเป็นห้องที่ไม่มีอยู่จริงในปัจจุบัน',
          },
        ],
        questionResponses: [
          'คุณพักกับใครที่ห้อง {roomNumber}? -> "งานพิธีของเราเพิ่งเริ่มค่ะ... อยากมาร่วมเป็นสักขีพยานในลิฟต์ไหมคะ?"',
          'ขอดูบัตรประชาชนครับ -> "คนตายไม่ต้องใช้บัตรหรอกค่ะ... เปิดประตูสิ..."',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +5,
        admitLogText: 'กลิ่นฟอร์มาลีนคลุ้งเต็มห้องโดยสาร กลีบดอกไม้ร่วงหล่นกลายเป็นขี้เถ้าสีเทา ความปลอดภัยลดฮวบ!',
        rejectLogText: 'คุณกดปิดประตูทันท่วงที ช่อดอกไม้ร่วงลงพื้นและสลายกลายเป็นฝุ่นเถ้าหน้าลิฟต์',
      },
    ],
  },
  {
    templateId: 'repairman',
    namePool: ['ช่างสมเกียรติ', 'ช่างวิชัย', 'ช่างประเสริฐ'],
    identifier: 'ช่างซ่อมบำรุงกะดึก',
    personality: 'เสียงดัง ตรงไปตรงมา รู้ระบบเครื่องกลโรงแรมดี',
    publicIdentity: 'พนักงานซ่อมบำรุงแผนกอาคาร',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'repairman',
    visualDescription:
      'ชายวัยกลางคนในชุดยูนิฟอร์มช่างสีกรมท่า สวมหมวกนิรภัย สะพายกระเป๋าเครื่องมือเหล็กหนัก',
    allowedAppearFloors: [0, 1, 2],
    allowedDestFloors: [0, 3, 5],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'หัวหน้าช่างซ่อมบำรุงเวรดึกตัวจริง',
        riskRating: 'ต่ำ',
        normalBehavior: 'ถือมัลติมิเตอร์และพูดรหัสเวรได้ถูกต้อง',
        suspiciousBehavior: 'รีบร้อนกดปุ่มเรียกลิฟต์ถี่ๆ',
        hiddenTraits: ['รหัสพนักงานถูกต้อง', 'ช่วยซ่อมบำรุงพลังงานลิฟต์ได้'],
        publicStatementTemplate:
          'เฮ้ยน้อง! กระแสไฟลิฟต์มันแกว่ง ลุงต้องรีบไปเช็คแผงควบคุมชั้น {targetFloor} เดี๋ยวนี้เลย!',
        clues: [
          {
            title: 'บัตรพนักงานแผนกช่าง',
            description:
              'ป้ายชื่อรหัสเวรดึก 4082 ตรงกับตารางเข้ากะคืนนี้ และมีกุญแจห้องเครื่องของจริง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ยืนยันตัวตนพนักงานเวรดึก',
          },
          {
            title: 'อุปกรณ์วัดแรงดันไฟฟ้า',
            description:
              'ในกระเป๋ามีประแจ มัลติมิเตอร์ และแบตเตอรี่สำรองพกพาพร้อมใช้งานจริง',
            isSuspicious: false,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'เครื่องมือช่างพร้อมใช้งานและช่วยชาร์จระบบได้',
          },
        ],
        questionResponses: [
          'ขอรหัสความปลอดภัยกะดึกครับ -> "ELEV-03 ไงน้อง! ลุงเพิ่งเซ็นสมุดตรวจชั้นล่างมาเมื่อกี้"',
          'เครื่องมือหนักไหมลุง? -> "หนักสิวะ มีแบตสำรองอยู่ด้วย ถ้ารับลุงขึ้นไป เดี๋ยวลุงจั๊มไฟให้ลิฟต์เอ็งด้วย!"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        energyBonusOnAdmit: +15,
        cabinTrait: 'ENGINEER',
        admitLogText: 'ช่างซ่อมบำรุงต่อสายแบตสำรองเข้ากับแผงวงจร! ลิฟต์ได้รับพลังงานฉุกเฉิน +15 และระบบเสถียรขึ้น!',
        rejectLogText: 'คุณปฏิเสธช่างซ่อมบำรุง เสียงสายเคเบิลลิฟต์ครูดกับรางดังน่าหวาดเสียวโดยไร้ผู้ซ่อมแซม!',
      },
    ],
  },
  {
    templateId: 'doll_boy',
    namePool: ['เด็กชายนิรนาม', 'เด็กชายเบนซ์'],
    identifier: 'เด็กถือตุ๊กตาไม้โบราณ',
    personality: 'เสียงใสเย็นเยียบ พูดจาวกวนชวนขนลุก',
    publicIdentity: 'เด็กหลงทางที่ตามหาแม่',
    characterRole: 'CASE_GHOST',
    caseId: 'CASE_03',
    lootEvidenceId: 'c03_ev_tape_doll',
    portraitVariant: 'doll_boy',
    visualDescription:
      'เด็กชายวัยประมาณ 7 ขวบ ผิวขาวซีดจนเห็นเส้นเลือดสีม่วง อุ้มตุ๊กตาไม้แกะสลักเก่าแก่แนบกาย',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [1, 2],
    weight: 8,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'ดวงวิญญาณเด็กจากอุบัติเหตุลิฟต์ตกปี 2518',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'BOSS_GHOST',
        normalBehavior: 'ยืนกอดตุ๊กตาเงียบๆ',
        suspiciousBehavior: 'ไม่มีเงาสะท้อนในกระจกและอุณหภูมิโดยรอบติดลบ',
        hiddenTraits: ['ไม่มีเงาสะท้อน', 'ตุ๊กตาปี 2518', 'ผู้เสียชีวิตในอดีต'],
        publicStatementTemplate:
          'พี่ครับ... ช่วยพาผมไปหาแม่ที่ชั้น {targetFloor} ได้ไหมครับ... แม่บอกให้ผมรอในกล่องเหล็กนี้...',
        clues: [
          {
            title: 'รอยสลักบนตุ๊กตาไม้',
            description:
              'ใต้ฐานตุ๊กตาไม้สลักข้อความ: "2518 - อุทิศแด่เด็กผู้เสียชีวิตในปล่องลิฟต์หมายเลข 4"',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'หลักฐานยืนยันการเสียชีวิตเมื่อหลายสิบปีก่อน',
          },
          {
            title: 'ค่าเซ็นเซอร์และเงากระจก',
            description:
              'เซ็นเซอร์วัดอุณหภูมิบริเวณประตูลดลงเหลือ -4°C และไม่ปรากฏเงาสะท้อนของเด็กบนกระจกหลังลิฟต์',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ไม่มีตัวตนทางกายภาพในกระจก',
          },
        ],
        questionResponses: [
          'แม่หนูอยู่ห้องไหน? -> "แม่นอนหลับอยู่ก้นปล่องลิฟต์ไงครับ... พี่ลงไปดูด้วยกันไหม?"',
          'ทำไมหนูไม่ใส่รองเท้า? -> "เพราะผมไม่เคยเดินออกจากตึกนี้ได้อีกเลย... คิคิคิ..."',
        ],
        admitSafetyEffect: -30,
        rejectSafetyEffect: +10,
        admitLogText: 'เด็กชายก้าวเข้าลิฟต์ ไฟเพดานดับพรึบ! เสียงหัวเราะและเสียงสลิงลั่นดังก้องจนความปลอดภัยดิ่งวูบ!',
        rejectLogText: 'คุณปิดประตูฉุกเฉินตัดหน้า! ตุ๊กตาไม้หล่นกระแทกพื้นแตกเป็นเถ้าถ่านและร่างเด็กจางหายไป',
      },
    ],
  },
  {
    templateId: 'reporter',
    namePool: ['รพีพร', 'กานต์ชนก'],
    identifier: 'นักข่าวสาวสืบสวน',
    personality: 'ฉลาด รอบคอบ พกกล้องและแฟ้มคดีติดตัว',
    publicIdentity: 'นักข่าวอาชญากรรมอิสระ',
    characterRole: 'CASE_WITNESS',
    caseId: 'CASE_10',
    lootEvidenceId: 'c10_ev_secret_cassette',
    testimonyEvidenceId: 'c10_ev_press_clearance',
    portraitVariant: 'reporter',
    visualDescription:
      'หญิงสาวสวมแจ็กเก็ตสีเขียวทหาร คล้องกล้องฟิล์ม 35 มม. และถือแฟ้มเอกสารปกหนังแน่น',
    allowedAppearFloors: [2, 3, 4],
    allowedDestFloors: [0, 1, 5],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'นักข่าวสืบสวนคดีโรงแรมแกรนด์น็อคเทิร์น',
        riskRating: 'ต่ำ',
        normalBehavior: 'มีบัตรสื่อมวลชนและผังอาคารจริง',
        suspiciousBehavior: 'แอบปีนบันไดหนีไฟขึ้นมาในเวลาวิกาล',
        hiddenTraits: ['ถือแผนผังทางหนีไฟ', 'มีบัตรนักข่าวจริง'],
        publicStatementTemplate:
          'ในที่สุดลิฟต์ก็มา! ฉันกำลังสืบคดีเก่าและมีผังทางหนีไฟของโรงแรม ช่วยพาฉันไปชั้น {targetFloor} ทีค่ะ!',
        clues: [
          {
            title: 'บัตรประจำตัวผู้สื่อข่าว',
            description:
              'บัตรสื่อมวลชนสังกัดสำนักข่าวสืบสวนพิเศษ มีเลขทะเบียนตรวจสอบได้จริง พร้อมภาพถ่ายเอกสารคดีเก่าในกล้อง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ยืนยันอาชีพและตัวตนผู้สื่อข่าว',
          },
          {
            title: 'เอกสารผังอาคารและกุญแจสำรอง',
            description:
              'ในแฟ้มมีผังระบบไฟฟ้าโรงแรมและกุญแจมาสเตอร์คีย์ที่ช่วยลดภาระการควบคุมลิฟต์ได้',
            isSuspicious: false,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ข้อมูลผังอาคารเป็นประโยชน์ต่อภารกิจ',
          },
        ],
        questionResponses: [
          'คุณขึ้นตึกมาได้ยังไง? -> "บันไดหนีไฟด้านหลังค่ะ แต่ตอนนี้มันถูกล่ามโซ่ปิดตายแล้ว ลิฟต์เป็นทางเดียว!"',
          'คุณพบเบาะแสอะไรบ้าง? -> "คืนนี้มีสิ่งแฝงตัวปะปนมากับแขกจริงๆ ให้เช็คคีย์การ์ดและอุณหภูมิให้ดีนะคะ"',
        ],
        admitSafetyEffect: +10,
        rejectSafetyEffect: -10,
        admitLogText: 'นักข่าวรพีพรก้าวเข้าลิฟต์ เธอช่วยแชร์ข้อมูลผังอาคารและจับตาดูความผิดปกติร่วมกับคุณ!',
        rejectLogText: 'คุณทิ้งเธอไว้ในความมืด เธอส่งสัญญาณขอความช่วยเหลือขาดหายและคุณพลาดข้อมูลสำคัญ!',
      },
    ],
  },
  {
    templateId: 'business_man',
    namePool: ['คุณชัยวัฒน์', 'คุณสุรชัย', 'คุณธนินท์'],
    identifier: 'นักธุรกิจถือกระเป๋าเอกสาร',
    personality: 'หงุดหงิดง่าย ถือตัว พูดจาข่มขู่เรื่องเวลา',
    publicIdentity: 'นักธุรกิจผู้เข้าพักห้องสวีท',
    characterRole: 'CASE_CULPRIT',
    caseId: 'CASE_02',
    testimonyEvidenceId: 'c02_ev_oneway_ticket',
    portraitVariant: 'business_man',
    visualDescription:
      'ชายวัย 40 ในชุดสูทราคาแพง ผูกเนคไทสีแดงเข้ม มือถือกระเป๋าเอกสารสีดำล็อครหัส',
    allowedAppearFloors: [1, 2, 4],
    allowedDestFloors: [1, 4, 5],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'นักธุรกิจผู้เข้าพักจริงที่ทำงานดึก',
        riskRating: 'ต่ำ',
        normalBehavior: 'เช็คเวลาบนนาฬิกาข้อมือและแสดงบัตร VIP',
        suspiciousBehavior: 'อารมณ์ฉุนเฉียวและไม่พอใจที่ถูกล่าช้า',
        hiddenTraits: ['แขก VIP ห้องสวีท', 'พกเอกสารสัญญาธุรกิจ'],
        publicStatementTemplate:
          'ช้าจริงนะ! ผมมีประชุมทางไกลด่วนที่ห้อง {roomNumber} ชั้น {targetFloor} รีบเปิดประตูสิ!',
        clues: [
          {
            title: 'บัตรแขก VIP และทะเบียนเช็คอิน',
            description:
              'ตรวจพบชื่อในระบบแขก VIP ห้อง {roomNumber} ชำระค่าบริการล่วงหน้า 3 คืนถูกต้องครบถ้วน',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ลงทะเบียนห้องสวีทจริง',
          },
          {
            title: 'สัญญาณชีพและนาฬิกาข้อมือ',
            description:
              'นาฬิกาข้อมือเดินตรงตามเวลาปัจจุบัน 02:XX น. และสัญญาณชีพปกติ',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'ปานกลาง',
            linkedFact: 'เวลาและกายภาพสอดคล้องกับโลกปัจจุบัน',
          },
        ],
        questionResponses: [
          'ทำไมรีบดึกขนาดนี้ครับ? -> "ดีลลูกค้าต่างประเทศคนละไทม์โซน! นี่คีย์การ์ดห้อง {roomNumber} พอใจหรือยัง?"',
          'ข้างในกระเป๋าคืออะไร? -> "แล็ปท็อปกับเอกสารบริษัท จะให้เปิดให้ดูด้วยไหมล่ะ?!"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        admitLogText: 'นักธุรกิจก้าวเข้าลิฟต์อย่างหัวเสียแต่ปฏิบัติตามกฎ ไม่พบความผิดปกติทางกายภาพ',
        rejectLogText: 'คุณปฏิเสธแขก VIP! ข้อร้องเรียนด่วนถูกส่งถึงฝ่ายบริหารทำให้ความปลอดภัยลดลง',
      },
      {
        isDangerous: true,
        trueIdentity: 'ร่างจำแลงจากกระเป๋าต้องสาป (Doppelgänger)',
        riskRating: 'สูง',
        normalBehavior: 'เลียนแบบท่าทางนักธุรกิจขี้โมโหได้อย่างแนบเนียน',
        suspiciousBehavior: 'นาฬิกาข้อมือหยุดตายและพูดซ้ำประโยคเดิมเป็นจังหวะเครื่องจักร',
        hiddenTraits: ['นาฬิกาหยุดเดิน', 'กระเป๋าเปื้อนเลือดแห้ง', 'ไม่มีข้อมูลในระบบ'],
        publicStatementTemplate:
          'ผมรีบมาก... ต้องไปห้อง {roomNumber} ชั้น {targetFloor} เดี๋ยวนี้... ต้องไปเดี๋ยวนี้...',
        clues: [
          {
            title: 'บันทึกกล้องวงจรปิดทางเข้า',
            description:
              'ภาพ CCTV แสดงว่านักธุรกิจคนนี้เดินเข้าลิฟต์ลงชั้นใต้ดินไปแล้วเมื่อ 1 ชั่วโมงก่อน ไม่มีทางยืนรออยู่หน้าประตูตอนนี้ได้!',
            isSuspicious: true,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'พบบุคคลลักษณะเดียวกันในกล้องวงจรปิดเวลาต่างกัน',
          },
          {
            title: 'คราบสนิมและรหัสกระเป๋า',
            description:
              'ขอบกระเป๋าเอกสารมีคราบของเหลวสีคล้ำหนืดซึมออกมา และนาฬิกาบนข้อมือหยุดอยู่ที่เลข 00:00',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'สิ่งของบ่งชี้ความผิดปกติทางเวลา',
          },
        ],
        questionResponses: [
          'ตอนนี้กี่โมงแล้วครับ? -> "เวลาประชุม... ต้องไปห้อง {roomNumber}... ต้องไปห้อง {roomNumber}..." [พูดซ้ำไม่กะพริบตา]',
          'คุณเพิ่งลงลิฟต์ไปเมื่อกี้ไม่ใช่เหรอ? -> [จ้องหน้าคุณนิ่ง มุมปากกระตุกผิดธรรมชาติ]',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +5,
        admitLogText: 'ทันทีที่เข้าลิฟต์ กระเป๋าเอกสารเปิดอ้าออกเผยให้เห็นความมืดกลืนกินแผงวงจร! ความปลอดภัยเสียหายหนัก!',
        rejectLogText: 'คุณปิดประตูใส่ร่างจำแลง เสียงกระแทกประตูดังสนั่นก่อนที่ร่างนั้นจะบิดเบี้ยวหายไปในเงามืด',
      },
    ],
  },
  {
    templateId: 'night_maid',
    namePool: ['ป้าสมศรี', 'พี่พรทิพย์', 'แม่บ้านวรรณา'],
    identifier: 'แม่บ้านเวรดึกถือรถเข็นผ้า',
    personality: 'กระซิบกระซาบ รู้เรื่องลี้ลับในโรงแรม',
    publicIdentity: 'พนักงานทำความสะอาดกะดึก',
    characterRole: 'CASE_CULPRIT',
    caseId: 'CASE_12',
    lootEvidenceId: 'c12_ev_chloroform_towel',
    secondaryLootEvidenceId: 'c12_ev_stolen_watches',
    testimonyEvidenceId: 'c12_ev_sick_leave_roster',
    portraitVariant: 'night_maid',
    visualDescription:
      'หญิงวัยกลางคนในชุดยูนิฟอร์มแม่บ้านสีเทาเข้ม สวมผ้ากันเปื้อนขาว มือกุมกุญแจพวงใหญ่',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [1, 2, 3],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'หัวหน้าแม่บ้านประจำกะดึก',
        riskRating: 'ต่ำ',
        normalBehavior: 'เตือนให้คนขับลิฟต์ระวังแขกแปลกหน้า',
        suspiciousBehavior: 'ไม่ยอมเปิดผ้าคลุมตะกร้าผ้า',
        hiddenTraits: ['พนักงานประจำ 10 ปี', 'ให้ข้อมูลเบาะแสของโรงแรม'],
        publicStatementTemplate:
          'พ่อหนุ่ม... ป้าเก็บผ้าปูที่นอนเสร็จแล้ว ขอติดลิฟต์ไปชั้น {targetFloor} หน่อย คืนนี้ทางเดินเงียบแปลกๆ',
        clues: [
          {
            title: 'บันทึกตอกบัตรพนักงาน',
            description:
              'ตารางเวรแม่บ้านยืนยันชื่อตรงกับผู้ตอกบัตรเข้ากะเวลา 22:00 น. และพวงกุญแจมีป้ายรหัสโรงแรมแท้',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'พนักงานกะดึกตัวจริง',
          },
          {
            title: 'คำบอกเล่าพาดพิงผู้โดยสารอื่น',
            description:
              'เธอแจ้งเบาะแสว่าชั้น 3 มีห้องพักถึงแค่เลข 308 เท่านั้น หากใครอ้างเลขสูงกว่านี้แสดงว่าไม่ใช่คน!',
            isSuspicious: false,
            source: 'คำให้การพาดพิง',
            confidence: 'สูง',
            linkedFact: 'ข้อมูลโครงสร้างโรงแรมที่ช่วยจับโกหกแขกอื่นได้',
          },
        ],
        questionResponses: [
          'ทำไมป้าคลุมตะกร้าผ้าไว้แน่น? -> "ผ้าเปื้อนคราบสนิมน่ะลูก ป้าไม่อยากให้แขกเห็น กลัวเสียบรรยากาศ"',
          'คืนนี้มีอะไรผิดปกติไหมครับ? -> "ระวังคนตัวเปียกกับเด็กถือตุ๊กตานะลูก อย่าเปิดรับเด็ดขาด"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        admitLogText: 'ป้าแม่บ้านเข้าลิฟต์มาด้วยความสงบและช่วยปลอบประโลมบรรยากาศตึงเครียดให้ดีขึ้น',
        rejectLogText: 'คุณทิ้งพนักงานเวรดึกไว้ในโถงมืด ระบบรักษาความปลอดภัยบันทึกความผิดพลาดในการประสานงาน',
      },
      {
        isDangerous: true,
        trueIdentity: 'ผู้แอบอ้างสวมชุดแม่บ้านที่ลักลอบเคลื่อนย้ายศพ',
        riskRating: 'สูง',
        normalBehavior: 'ก้มหน้าไม่สบตาขณะเข็นถุงผ้าขนาดใหญ่',
        suspiciousBehavior: 'ถุงผ้ามีรูปร่างคล้ายร่างคนและมีหยดเลือดซึม',
        hiddenTraits: ['ไม่มีบัตรตอกเวลา', 'คราบเลือดบนผ้ากันเปื้อน'],
        publicStatementTemplate:
          'ช่วยเปิดประตูให้ป้าหน่อย... ของในถุงมันหนัก ต้องรีบเอาไปทิ้งที่ชั้น {targetFloor} ก่อนเช้า...',
        clues: [
          {
            title: 'คราบสีแดงคล้ำบนผ้ากันเปื้อน',
            description:
              'เซ็นเซอร์แสง UV ตรวจพบคราบเลือดสดเปรอะขอบผ้ากันเปื้อนและถุงผ้ามัดแน่นรูปทรงคล้ายร่างมนุษย์',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'พบคราบเลือดและวัตถุต้องสงสัยในสัมภาระ',
          },
          {
            title: 'ตรวจสอบบัญชีรายชื่อพนักงาน',
            description:
              'หัวหน้าแม่บ้านตัวจริงลาหยุดคืนนี้ และบัตรพนักงานที่แขวนคออยู่เป็นบัตรที่ถูกยกเลิกตั้งแต่ 5 ปีก่อน!',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'บัตรพนักงานหมดอายุและไม่มีเวรคืนนี้',
          },
        ],
        questionResponses: [
          'ในถุงผ้าหนักๆ นั่นคืออะไรครับ? -> "แค่... ผ้าปูที่นอนเก่าๆ อย่ามายุ่งกับถุงของฉัน!"',
          'ขอดูบัตรพนักงานใกล้ๆ หน่อยครับ -> [รีบซุกบัตรเข้าใต้ผ้ากันเปื้อนและก้าวประชิดประตู]',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +5,
        admitLogText: 'เมื่อลิฟต์เคลื่อนที่ ถุงผ้าขนาดใหญ่เริ่มดิ้นกระตุกอย่างบ้าคลั่ง! สัญญาณความปลอดภัยถูกละเมิดร้ายแรง!',
        rejectLogText: 'คุณปิดประตูกั้นไว้ทัน หญิงชุดแม่บ้านจ้องเขม็งผ่านช่องกระจกก่อนลากถุงผ้าหายลับไป',
      },
    ],
  },
  {
    templateId: 'doctor',
    namePool: ['นพ.กฤตภาส', 'หมอปวีณ'],
    identifier: 'แพทย์ถือกระเป๋ายาฉุกเฉิน',
    personality: 'สุขุม เยือกเย็น พูดจาเป็นทางการ',
    publicIdentity: 'แพทย์เวรที่มาตรวจอาการแขกโรงแรม',
    characterRole: 'CASE_CULPRIT',
    caseId: 'CASE_03',
    testimonyEvidenceId: 'c03_ev_sedative_rx',
    portraitVariant: 'doctor',
    visualDescription:
      'ชายในเสื้อกาวน์สีขาวหม่น สวมแว่นกรอบโลหะ หิ้วกระเป๋าปฐมพยาบาลสีเงินที่มีตรากาชาด',
    allowedAppearFloors: [1, 2, 3, 4],
    allowedDestFloors: [1, 2, 3, 4],
    weight: 7,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'แพทย์เวรฉุกเฉินประจำเขต',
        riskRating: 'ต่ำ',
        normalBehavior: 'ตรวจเช็คเวลาและถามถึงห้องผู้ป่วยชัดเจน',
        suspiciousBehavior: 'เสื้อกาวน์เปื้อนรอยพับยับยู่จากการเดินทางด่วน',
        hiddenTraits: ['ใบอนุญาตแพทย์ถูกต้อง', 'พกอุปกรณ์ช่วยชีวิตจริง'],
        publicStatementTemplate:
          'ขออนุญาตครับ ผมได้รับแจ้งเหตุฉุกเฉินจากแขกห้อง {roomNumber} ชั้น {targetFloor} ต้องรีบขึ้นไปตรวจอาการครับ',
        clues: [
          {
            title: 'ใบแจ้งเหตุฉุกเฉินจากเคาน์เตอร์',
            description:
              'ระบบหน้าเคาน์เตอร์มีบันทึกโทรเรียกแพทย์เวรไปยังห้อง {roomNumber} เวลา 01:55 น. ตรงกับคำให้การ',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'มีการเรียกแพทย์ฉุกเฉินจริง',
          },
          {
            title: 'ตรวจสอบกระเป๋าเวชภัณฑ์',
            description:
              'ภายในมีเครื่องวัดความดัน หูฟังแพทย์ และยาสามัญมาตรฐาน ไม่พบเครื่องมือผิดปกติ',
            isSuspicious: false,
            source: 'สิ่งของในลิฟต์',
            confidence: 'ปานกลาง',
            linkedFact: 'อุปกรณ์ทางการแพทย์ถูกต้อง',
          },
        ],
        questionResponses: [
          'ใครโทรเรียกคุณหมอครับ? -> "เคาน์เตอร์ส่วนหน้าครับ แขกห้อง {roomNumber} มีอาการแน่นหน้าอก"',
          'ขอดูบัตรประจำตัวแพทย์ครับ -> "นี่ครับ เลขที่ใบประกอบวิชาชีพตรวจสอบได้ทันที"',
        ],
        admitSafetyEffect: +10,
        rejectSafetyEffect: -10,
        admitLogText: 'แพทย์เวรขึ้นลิฟต์อย่างเรียบร้อย ความรู้ทางการแพทย์ของเขาช่วยให้ความมั่นคงของห้องโดยสารเพิ่มขึ้น +10!',
        rejectLogText: 'คุณปฏิเสธแพทย์ฉุกเฉิน! อาการป่วยของแขกไม่ได้รับการดูแล ทำให้คะแนนความปลอดภัยลดลง',
      },
      {
        isDangerous: true,
        trueIdentity: 'ผู้คลั่งการทดลองจากชั้นใต้ดินร้าง',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'SOLO_KILLER',
        normalBehavior: 'ยิ้มอย่างเป็นมิตรและถือกระเป๋าสีเงิน',
        suspiciousBehavior: 'ถุงมือยางเปื้อนคราบสีคล้ำ และเสียงเครื่องมือโลหะกระทบกันดังกรุ๊งกริ๊ง',
        hiddenTraits: ['ไม่มีบันทึกโทรเรียกแพทย์', 'พกมีดผ่าตัดขึ้นสนิม'],
        publicStatementTemplate:
          'เชิญเปิดประตูครับ... ผมต้องขึ้นไป "ตรวจร่างกาย" แขกที่ชั้น {targetFloor} ในห้อง {roomNumber} ตอนนี้...',
        clues: [
          {
            title: 'ตรวจสอบสมุดรับแจ้งเหตุ',
            description:
              'ไม่มีสายโทรเข้าหรือคำขอแพทย์เวรจากห้อง {roomNumber} ในคืนนี้ และห้องนั้นว่างเปล่าไม่มีผู้พัก!',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ข้ออ้างเรื่องผู้ป่วยเป็นเท็จ',
          },
          {
            title: 'สแกนโลหะในกระเป๋า',
            description:
              'เครื่องสแกนลิฟต์ตรวจพบมีดผ่าตัดขนาดใหญ่และขวดยาสลบที่ถูกเปิดใช้แล้วซุกซ่อนอยู่',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'พบอาวุธมีคมและสารระงับประสาท',
          },
        ],
        questionResponses: [
          'แขกห้อง {roomNumber} ป่วยเป็นอะไรครับ? -> "เขาไม่ป่วยหรอกครับ... แต่เดี๋ยวเขาก็จะไม่รู้สึกเจ็บอีกต่อไปแล้ว..."',
          'ทำไมถุงมือเปื้อนรอยดำ? -> "การผ่าตัดย่อมมีรอยเปื้อนบ้างสิครับ... คุณอยากตรวจชีพจรไหม?"',
        ],
        admitSafetyEffect: -30,
        rejectSafetyEffect: +10,
        admitLogText: 'เสียงหัวเราะเย็นยะเยือกดังขึ้นในลิฟต์! แพทย์ปลอมเปิดกระเป๋าหยิบเข็มฉีดยาเข้าคุกคาม ความปลอดภัยพังยับ!',
        rejectLogText: 'คุณปิดประตูเหล็กสกัดกั้นไว้ทัน ร่างในเสื้อกาวน์เคาะกระจกด้วยมีดโลหะก่อนถอยกลับเข้าเงามืด',
      },
    ],
  },
  {
    templateId: 'security_guard',
    namePool: ['จ่าสมาน', 'รปภ.อนุชา'],
    identifier: 'เจ้าหน้าที่รักษาความปลอดภัย',
    personality: 'ระแวดระวัง คอยตรวจตราแต่ดูอ่อนล้า',
    publicIdentity: 'รปภ. ประจำกะดึก',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'security_guard',
    visualDescription:
      'ชายในชุด รปภ. สีน้ำเงินเข้ม ถือไฟฉายกระบอกใหญ่และวิทยุสื่อสารที่ส่งเสียงซ่าตลอดเวลา',
    allowedAppearFloors: [0, 1, 3, 4],
    allowedDestFloors: [1, 2, 4, 5],
    weight: 7,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'เจ้าหน้าที่ รปภ. ที่เดินลาดตระเวนตัวจริง',
        riskRating: 'ต่ำ',
        normalBehavior: 'รายงานสถานการณ์ทางเดินผ่านวิทยุ',
        suspiciousBehavior: 'เหนื่อยล้าและมีรอยขีดข่วนที่แขนเสื้อ',
        hiddenTraits: ['วิทยุสื่อสารตรงคลื่นความถี่', 'รู้รหัสผ่านประตู'],
        publicStatementTemplate:
          'เปิดประตูทีน้อง! พี่เดินตรวจชั้นนี้เสร็จแล้ว ต้องรีบไปเช็คกล้องที่ชั้น {targetFloor} ด่วน!',
        clues: [
          {
            title: 'คลื่นความถี่วิทยุสื่อสาร',
            description:
              'เสียงจากวิทยุสื่อสารรับสัญญาณตรงกับช่องหลักของโรงแรม และรายงานตรงกับเวลาตรวจจุดสแกน',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'อุปกรณ์สื่อสารเป็นของแท้',
          },
          {
            title: 'บันทึกจุดสแกนบัตรลาดตระเวน',
            description:
              'เครื่องสแกนระบุว่าเขาเพิ่งเช็คจุดตรวจที่ชั้นนี้เมื่อ 1 นาทีที่ผ่านมาจริง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'เส้นทางลาดตระเวนถูกต้อง',
          },
        ],
        questionResponses: [
          'แขนเสื้อไปโดนอะไรมาครับพี่? -> "เดินชนกรอบประตูหนีไฟตอนไฟดับเมื่อกี้น่ะ รีบขึ้นชั้น {targetFloor} เถอะ"',
          'ชั้นบนมีอะไรน่าสงสัยไหม? -> "เจอเด็กถือตุ๊กตาเดินแถวหัวมุม ระวังอย่าให้ขึ้นลิฟต์เด็ดขาดนะน้อง!"',
        ],
        admitSafetyEffect: +10,
        rejectSafetyEffect: -10,
        cabinTrait: 'PROTECTOR',
        admitLogText: 'เจ้าหน้าที่ รปภ. เข้ามาช่วยอารักขาภายในลิฟต์ (ลดผลกระทบอาถรรพ์ระหว่างเดินทาง) ความปลอดภัย +10!',
        rejectLogText: 'คุณทิ้ง รปภ. ไว้ด้านนอก การประสานงานรักษาความปลอดภัยล้มเหลว',
      },
    ],
  },
  {
    templateId: 'old_lady',
    namePool: ['คุณยายมาลี', 'คุณยายสายหยุด'],
    identifier: 'หญิงชราถือตะเกียงเก่า',
    personality: 'พูดช้า อ่อนโยน แฝงความลับเก่าแก่',
    publicIdentity: 'แขกผู้สูงอายุที่พักระยะยาว',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'old_lady',
    visualDescription:
      'หญิงชราผมขาวโพลนในชุดผ้าไหมเก่า สวมผ้าคลุมไหล่สีทึบ มือถือตะเกียงทองเหลืองสลักลวดลาย',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [1, 2, 3],
    weight: 7,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'ผู้รอดชีวิตคนเก่าแก่ที่เช่าห้องพักระยะยาว',
        riskRating: 'ต่ำ',
        normalBehavior: 'พูดช้าแต่มั่นคง รู้ประวัติโรงแรม',
        suspiciousBehavior: 'ถือตะเกียงเก่าทั้งที่โรงแรมมีไฟฟ้า',
        hiddenTraits: ['ผู้เช่าระยะยาวห้อง 201', 'ตะเกียงใช้เทียนจริงกันไฟดับ'],
        publicStatementTemplate:
          'พ่อหนุ่ม... ยายนอนไม่หลับ ไฟในห้องมันดับๆ ติดๆ ช่วยพายายไปชั้น {targetFloor} หน่อยนะลูก',
        clues: [
          {
            title: 'ทะเบียนผู้เช่าระยะยาว',
            description:
              'พบสัญญาเช่าห้องระยะยาวในชื่อคุณยายมาลี ชำระรายปีถูกต้อง และแพทย์ประจำตัวลงบันทึกว่าสายตาฝ้าฟาง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'เป็นแขกประจำของโรงแรม',
          },
          {
            title: 'ตรวจสภาพตะเกียงและร่างกาย',
            description:
              'ตะเกียงทองเหลืองใช้ถ่านไฟฉายรุ่นเก่าธรรมดา ร่างกายอบอุ่นปกติและมีเงาสะท้อนชัดเจน',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'ปานกลาง',
            linkedFact: 'ไม่มีสิ่งผิดธรรมชาติ',
          },
        ],
        questionResponses: [
          'ทำไมคุณยายพกตะเกียงครับ? -> "ยายตาไม่ค่อยดี ไฟโรงแรมนี้ชอบดับ ยายเลยพกไว้ส่องทางจ้ะ"',
          'ยายกลัวเรื่องลี้ลับไหม? -> "คนเป็นต้องช่วยคนเป็นนะพ่อหนุ่ม อย่าไปกลัวเสียงลวงข้างนอกเลย"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        admitLogText: 'คุณยายก้าวขึ้นลิฟต์อย่างเชื่องช้า แสงตะเกียงอุ่นๆ ช่วยลดความตึงเครียดในห้องโดยสาร',
        rejectLogText: 'คุณทิ้งหญิงชราไว้ตามลำพังในทางเดินมืด กฎมนุษยธรรมและความปลอดภัยถูกละเมิด',
      },
      {
        isDangerous: true,
        trueIdentity: 'วิญญาณแม่เฒ่าแห่งห้องเก็บเถ้า',
        riskRating: 'สูง',
        normalBehavior: 'พูดเสียงสั่นเครือชวนสงสาร',
        suspiciousBehavior: 'ตะเกียงส่องแสงสีเขียวซีดและเงาบนพื้นยืดยาวผิดสัดส่วน',
        hiddenTraits: ['ตะเกียงไม่มีหลอดไฟ', 'ประวัติเสียชีวิตในห้องพัก'],
        publicStatementTemplate:
          'หนาวจังเลยลูก... พายายขึ้นไปชั้น {targetFloor} ที... ตะเกียงของยายอยากกินแสงไฟจากลิฟต์...',
        clues: [
          {
            title: 'แสงประหลาดจากตะเกียง',
            description:
              'ภายในตะเกียงทองเหลืองไม่มีไส้เทียนหรือหลอดไฟ แต่กลับมีควันสีเขียวซีดพวยพุ่งออกมาตลอดเวลา',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ต้นกำเนิดแสงผิดกฎฟิสิกส์',
          },
          {
            title: 'ตรวจข้อมูลห้องในระบบเก่า',
            description:
              'เอกสารเก่าบันทึกว่าผู้เช่าชื่อนี้เสียชีวิตด้วยโรคชราในห้องพักตั้งแต่ปี 2562 แล้ว',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'บุคคลในชื่อดังกล่าวเสียชีวิตไปแล้ว',
          },
        ],
        questionResponses: [
          'คุณยายพักห้องไหนครับ? -> "ห้องไหนก็ได้จ้ะ ที่มีคนอุ่นๆ อยู่ข้างใน... เหมือนลิฟต์ของหนูไง..."',
          'ในตะเกียงนั่นใส่อะไรไว้ครับ? -> "เศษความทรงจำของคนขับลิฟต์คนก่อนๆ น่ะลูก..."',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +5,
        admitLogText: 'แสงสีเขียวจากตะเกียงดูดกลืนความอบอุ่นในลิฟต์ทันที! หน้าปัดเริ่มรวนและเกิดรอยร้าวบนกระจก!',
        rejectLogText: 'คุณกดปิดประตูทันที ตะเกียงสีเขียวดับวูบลงพร้อมเสียงถอนหายใจยาวที่จางหายไป',
      },
    ],
  },
  {
    templateId: 'bellboy',
    namePool: ['นนท์', 'เอก', 'ต้น'],
    identifier: 'พนักงานยกกระเป๋าฝึกหัด',
    personality: 'ตื่นเต้น ลนลาน พูดเร็วผิดจังหวะ',
    publicIdentity: 'เบลบอยกะดึกที่เพิ่งเข้างานใหม่',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'bellboy',
    visualDescription:
      'ชายหนุ่มในชุดยูนิฟอร์มเบลบอยสีแดงเลือดหมู สวมหมวกทรงกลม เข็นรถเข็นสัมภาระเปล่า',
    allowedAppearFloors: [1, 2],
    allowedDestFloors: [2, 3],
    weight: 7,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'พนักงานใหม่ที่หลงชั้นในวันแรก',
        riskRating: 'ต่ำ',
        normalBehavior: 'เขินอายและรีบโชว์สมุดบันทึกงาน',
        suspiciousBehavior: 'พูดตะกุกตะกักเพราะความกลัวบรรยากาศโรงแรม',
        hiddenTraits: ['บัตรพนักงานฝึกหัด', 'ไม่มีสัมภาระอันตราย'],
        publicStatementTemplate:
          'พี่ครับ! ผมเพิ่งเข้ากะวันแรก หลงทางอยู่ตรงนี้ตั้งนาน พาผมไปชั้น {targetFloor} ทีครับ!',
        clues: [
          {
            title: 'สมุดจดงานและบัตรฝึกหัด',
            description:
              'พบบัตรพนักงานชั่วคราวลงวันที่วันนี้ถูกต้อง และสมุดจดมีลายมือหัวหน้างานสั่งให้ขึ้นมาเก็บถาดอาหาร',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'พนักงานใหม่ที่ได้รับมอบหมายงานจริง',
          },
          {
            title: 'ตรวจรถเข็นและสัมภาระ',
            description:
              'รถเข็นสะอาดว่างเปล่า ไม่มีวัตถุต้องสงสัย อุณหภูมิร่างกายและชีพจรเต้นเร็วจากความประหม่าตามปกติ',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'ปานกลาง',
            linkedFact: 'ไม่พบสิ่งผิดปกติในสัมภาระ',
          },
        ],
        questionResponses: [
          'ทำไมมาเดินคนเดียวแถวนี้? -> "ผู้จัดการให้ผมขึ้นมาเก็บถาดอาหารห้องบนครับ แต่ไฟมันกะพริบจนผมหลง!"',
          'รู้จักกฎกะดึกไหม? -> "ห้ามคุยกับคนในกระจกและห้ามรับคนไม่มีบัตรครับ ผมจำแม่นเลย!"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        admitLogText: 'พนักงานฝึกหัดรีบกระโดดเข้าลิฟต์ด้วยความโล่งใจ ขอบคุณซ้ำๆ ตลอดทาง',
        rejectLogText: 'คุณทิ้งเด็กฝึกงานไว้ตามลำพังในทางเดินมืด ทำให้ละเมิดระเบียบการดูแลพนักงานใหม่',
      },
    ],
  },
  {
    templateId: 'pale_twin',
    namePool: ['แขกเงียบงัน', 'ผู้โดยสารไร้ชื่อ'],
    identifier: 'ชายใส่หน้ากากอนามัยสีดำ',
    personality: 'ไม่ค่อยพูด จ้องมองกล้องวงจรปิดตลอดเวลา',
    publicIdentity: 'แขกขี้อายที่สวมหน้ากากและแว่นกันแดด',
    characterRole: 'CASE_CULPRIT',
    caseId: 'CASE_09',
    lootEvidenceId: 'c09_ev_silicone_gloves',
    testimonyEvidenceId: 'c09_ev_double_scan_log',
    portraitVariant: 'pale_twin',
    visualDescription:
      'บุคคลรูปร่างผอมสูงในเสื้อโค้ทยาวสีเทา สวมหน้ากากอนามัยสีดำและหมวกแก๊ปปิดบังใบหน้ามิดชิด',
    allowedAppearFloors: [3, 4, 5],
    allowedDestFloors: [0, 1, 2],
    weight: 6,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'ปรสิตเงาที่สิงสู่ร่างผู้สูญหาย',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'SOLO_KILLER',
        normalBehavior: 'ยืนนิ่งเหมือนรูปปั้น',
        suspiciousBehavior: 'ไม่หายใจ หน้าอกไม่ขยับ และเสียงพูดเหมือนเปิดเทปย้อนกลับ',
        hiddenTraits: ['ไร้การหายใจ', 'เสียงสังเคราะห์ผิดธรรมชาติ', 'ไม่มีในทะเบียนแขก'],
        publicStatementTemplate:
          'เปิดประตู... ชั้น {targetFloor}... เดี๋ยวนี้...',
        clues: [
          {
            title: 'เซ็นเซอร์ตรวจจับการหายใจ',
            description:
              'เซ็นเซอร์ตรวจจับความร้อนไม่พบลมหายใจหรือไออุ่นจากร่างกาย และอัตราการเต้นหัวใจเป็น 0 BPM!',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ไม่มีสัญญาณชีพมนุษย์',
          },
          {
            title: 'ภาพย้อนหลังกล้อง CCTV',
            description:
              'กล้องวงจรปิดจับภาพบุคคลนี้คลานออกมาจากช่องระบายอากาศบนเพดาน ไม่ได้เดินออกมาจากห้องพัก!',
            isSuspicious: true,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'พฤติกรรมการปรากฏตัวผิดมนุษย์',
          },
        ],
        questionResponses: [
          'คุณพักห้องไหนครับ? -> [เสียงคลื่นวิทยุซ่าดังออกมาจากใต้หน้ากากแทนเสียงพูด]',
          'ช่วยถอดหน้ากากให้เห็นหน้าหน่อยครับ -> [ศีรษะเอียงพับลง 90 องศาอย่างผิดกระดูก]',
        ],
        admitSafetyEffect: -30,
        rejectSafetyEffect: +10,
        admitLogText: 'ร่างผอมสูงขยับตัวด้วยความเร็วผิดมนุษย์และเข้าปะทะแผงควบคุม! ไฟเตือนสีแดงสว่างวาบ!',
        rejectLogText: 'คุณกระแทกปุ่มปิดประตูทันท่วงที ร่างเงาขูดประตูเหล็กเสียงแหลมก่อนถอยกลับเข้าความมืด',
      },
    ],
  },
  {
    templateId: 'chef',
    namePool: ['เชฟวิโรจน์', 'พ่อครัวเอกชัย'],
    identifier: 'พ่อครัวกะดึกถือกระติกซุป',
    personality: 'คล่องแคล่ว พูดติดสำนวนครัว กลิ่นเครื่องเทศติดตัว',
    publicIdentity: 'หัวหน้าพ่อครัวเวรดึกห้องอาหารชั้น 3',
    characterRole: 'CASE_CULPRIT',
    caseId: 'CASE_04',
    testimonyEvidenceId: 'c04_ev_kitchen_poison_log',
    portraitVariant: 'chef',
    visualDescription:
      'ชายร่างท้วมในชุดเชฟสีขาวและหมวกทรงสูง มือขวาถือกระติกซุปร้อนสเตนเลสและผ้ากันเปื้อนพับข้างเอว',
    allowedAppearFloors: [1, 3],
    allowedDestFloors: [0, 3, 4],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'เชฟประจำห้องอาหารเวรดึกที่เตรียมอาหารรอบเช้า',
        riskRating: 'ต่ำ',
        normalBehavior: 'กลิ่นซุปไก่และกาแฟคั่วสดหอมฟุ้งชัดเจน',
        suspiciousBehavior: 'มีมีดพับทำครัวซ่อนในกระเป๋าผ้ากันเปื้อน',
        hiddenTraits: ['รหัสครัว 3F ถูกต้อง', 'แบ่งกาแฟร้อนช่วยเพิ่มพลังงานคนขับลิฟต์'],
        publicStatementTemplate:
          'เหนื่อยหน่อยนะไอ้น้อง! ลุงเพิ่งอุ่นซุปเสร็จ ต้องเอาไปส่งห้อง {roomNumber} ชั้น {targetFloor} มีกาแฟร้อนติดมาเผื่อด้วย!',
        clues: [
          {
            title: 'ใบสั่งรูมเซอร์วิสรอบดึก',
            description:
              'พบออเดอร์รูมเซอร์วิสเลขที่ 0214 สั่งซุปร้อนไปยังห้อง {roomNumber} ประทับตราห้องครัวชั้น 3 ถูกต้อง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'มีรายการสั่งอาหารจริงในระบบ',
          },
          {
            title: 'สแกนกระติกอาหารและกลิ่น',
            description:
              'เซ็นเซอร์ตรวจพบอุณหภูมิอาหาร +78°C กลิ่นพริกไทยและไก่ตุ๋นแท้ มีชุดมีดห่อผ้ามิดชิดตามมาตรฐานเชฟ',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'อาหารและอุปกรณ์ครัวถูกต้อง',
          },
        ],
        questionResponses: [
          'ทำไมมีกลิ่นคาวติดผ้ากันเปื้อนครับ? -> "เตรียมน้ำสต็อกกระดูกหมูพรุ่งนี้เช้าน่ะสิ รีบไปชั้น {targetFloor} ก่อนซุปเย็น!"',
          'กาแฟในกระติกขอชิมได้ไหมครับ? -> "จัดให้เลยน้อง! รับลุงขึ้นลิฟต์เดี๋ยวเทให้แก้วนึง พลังงานกลับมาเต็มร้อยแน่!"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        energyBonusOnAdmit: +10,
        energyBonusOnDeliver: +5,
        admitLogText: 'เชฟวิโรจน์ส่งแก้วกาแฟร้อนอุ่นๆ ให้คุณดื่ม! พลังงานฟื้นฟู +10 และบรรยากาศในลิฟต์ผ่อนคลายขึ้น!',
        rejectLogText: 'คุณปฏิเสธพ่อครัวเวรดึก ออเดอร์แขกถูกยกเลิกและห้องครัวรายงานความล่าช้า',
      },
      {
        isDangerous: true,
        trueIdentity: 'นักแล่เนื้อมนุษย์จากห้องเย็นชั้น 3',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'SOLO_KILLER',
        normalBehavior: 'ยิ้มกว้างไม่หุบขณะถือกระติกโลหะ',
        suspiciousBehavior: 'กระติกเย็นเฉียบและมีคราบเลือดสดหยดตามตะเข็บหมวกเชฟ',
        hiddenTraits: ['ครัวปิดปรับปรุง 3 วันแล้ว', 'ไม่มีใบสั่งรูมเซอร์วิส'],
        publicStatementTemplate:
          'ลิฟต์มาพอดี... เนื้อสดๆ กำลังจะเสียแล้ว ต้องรีบเอาไปแช่ที่ชั้น {targetFloor} หน่อย...',
        clues: [
          {
            title: 'ตรวจสอบกระติกสเตนเลส',
            description:
              'เซ็นเซอร์ความร้อนวัดอุณหภูมิภายในกระติกได้ 2°C และตรวจพบคราบเลือดมนุษย์สดเข้มซึมตามขอบฝา!',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ภาชนะไม่ได้บรรจุอาหารร้อน',
          },
          {
            title: 'สถานะห้องครัวโรงแรม',
            description:
              'สมุดบันทึกโรงแรมระบุว่าห้องครัวชั้น 3 ปิดตายเพื่อบำรุงรักษาและไม่มีพนักงานครัวเข้ากะคืนนี้!',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ไม่มีพ่อครัวเวรดึกเข้างานคืนนี้',
          },
        ],
        questionResponses: [
          'ทำไมกระติกดูเย็นจังครับ? -> "วัตถุดิบชั้นดีต้องแช่เย็นไว้สิ... อยากลองชิมเนื้อสดๆ ในนี้ไหม?"',
          'ห้องครัวปิดไม่ใช่เหรอครับ? -> [หัวเราะเสียงต่ำในลำคอและเอื้อมมือจับด้ามปังตอข้างเอว]',
        ],
        admitSafetyEffect: -30,
        rejectSafetyEffect: +10,
        admitLogText: 'ฝาประตูลิฟต์ปิดลงพร้อมเสียงสับโลหะ! เชฟปลอมฟาดปังตอใส่แผงสายไฟจนความปลอดภัยร่วงหนัก!',
        rejectLogText: 'คุณกระแทกปุ่มปิดประตูเฉียดฉิว คมมีดฟันเข้ากับขอบประตูเหล็กดังสนั่นก่อนเงียบหายไป',
      },
    ],
  },
  {
    templateId: 'priest',
    namePool: ['หลวงพี่สุเมธ', 'อ.ภาณุเดช'],
    identifier: 'นักบวชถือลูกประคำไม้',
    personality: 'สงบนิ่ง สายตาเฉียบคม รู้ทันสิ่งลี้ลับในอาคาร',
    publicIdentity: 'ผู้ทำพิธีปัดเป่าที่เจ้าของโรงแรมเชิญมา',
    characterRole: 'CASE_CULPRIT',
    caseId: 'CASE_13',
    lootEvidenceId: 'c13_ev_bone_rosary',
    secondaryLootEvidenceId: 'c13_ev_extortion_receipt',
    testimonyEvidenceId: 'c13_ev_reverse_chant_log',
    portraitVariant: 'priest',
    visualDescription:
      'นักบวชผู้สำรวมในจีวรสีกรักเข้ม คล้องลูกประคำไม้จันทน์เก่าและถือย่ามผ้าเรียบง่าย',
    allowedAppearFloors: [0, 1, 4],
    allowedDestFloors: [2, 3, 4, 5],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'พระผู้เชี่ยวชาญพิธีปัดเป่าที่เจ้าของโรงแรมนิมนต์มา',
        riskRating: 'ต่ำ',
        normalBehavior: 'ยืนสงบนิ่ง แผ่บรรยากาศเยือกเย็นแต่ปลอดภัย',
        suspiciousBehavior: 'ไม่ค่อยมองกล้องและพึมพำบทสวดเบาๆ',
        hiddenTraits: ['เกราะคุ้มกันในห้องโดยสาร', 'มีเอกสารนิมนต์จากผู้จัดการโรงแรม'],
        publicStatementTemplate:
          'โยมคนขับลิฟต์... คืนนี้แรงอาฆาตชั้นบนรุนแรงนัก อาตมาต้องขึ้นไปชั้น {targetFloor} เพื่อสวดสงบวิญญาณ',
        clues: [
          {
            title: 'หนังสือเชิญลงนามผู้จัดการใหญ่',
            description:
              'ตรวจพบเอกสารเชิญประกอบพิธีเวลา 02:00 น. พร้อมตราประทับโรงแรมแกรนด์น็อคเทิร์นแท้',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ได้รับการนิมนต์อย่างเป็นทางการ',
          },
          {
            title: 'ค่าคลื่นชีวภาพและกลิ่นธูปไม้จันทน์',
            description:
              'อุณหภูมิร่างกายปกติ ชีพจรสงบสม่ำเสมอเป็นจังหวะสมาธิ กลิ่นไม้จันทน์บริสุทธิ์ช่วยลดแรงกดดันรอบข้าง',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'คลื่นชีวภาพสงบและปลอดภัยสูงสุด',
          },
        ],
        questionResponses: [
          'คืนนี้ข้างบนอันตรายมากไหมครับ? -> "ตราบใดที่อาตมาอยู่ในลิฟต์ โยมจะปลอดภัยจากไออาถรรพ์ระหว่างทาง"',
          'ช่วยแนะนำวิธีดูสิ่งแปลกปลอมได้ไหมครับ? -> "สังเกตคนที่ไม่หายใจ คนที่นาฬิกาหยุดเดิน และคนที่อ้างเลขห้องที่ไม่มีอยู่จริง"',
        ],
        admitSafetyEffect: +15,
        rejectSafetyEffect: -15,
        cabinTrait: 'PROTECTOR',
        admitLogText: 'นักบวชก้าวเข้าลิฟต์ กลิ่นไม้จันทน์สงบเยือกเย็นช่วยปัดเป่าความมืด (+15 ความปลอดภัย และคุ้มครองลิฟต์ระหว่างทาง)!',
        rejectLogText: 'คุณปฏิเสธนักบวชผู้มาช่วยปัดเป่า ความมืดรอบโถงลิฟต์ทวีความกดดันขึ้นทันที (-15 ความปลอดภัย)',
      },
      {
        isDangerous: true,
        trueIdentity: 'สาวกลัทธิปลอมแปลงที่ไล่บูชายัญในปล่องลิฟต์',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'SOLO_KILLER',
        normalBehavior: 'พนมมือและสวดพึมพำตลอดเวลา',
        suspiciousBehavior: 'ลูกประคำทำจากกระดูกแห้งและบทสวดถูกอ่านย้อนถอยหลัง',
        hiddenTraits: ['ไม่มีเอกสารนิมนต์', 'รอยสักยันต์กลับหัวใต้แขนเสื้อ'],
        publicStatementTemplate:
          'เปิดประตูเถิดโยม... ชั้น {targetFloor} กำลังรอเครื่องสังเวยคนใหม่ในคืนนี้...',
        clues: [
          {
            title: 'ตรวจสอบลูกประคำในมือ',
            description:
              'กล้องซูมขยายพบว่าลูกประคำไม่ได้ทำจากไม้ แต่เป็นข้อกระดูกมนุษย์แกะสลักและเปื้อนเขม่าดำ!',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'วัตถุต้องสงสัยเป็นชิ้นส่วนมนุษย์',
          },
          {
            title: 'คลื่นเสียงและทะเบียนผู้มาเยือน',
            description:
              'ไม่มีชื่อในสมุดผู้มาติดต่อยามวิกาล และเสียงสวดเมื่อวิเคราะห์พบว่าเป็นการอ่านบทสวดกลับหลัง!',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'พฤติกรรมปลอมแปลงลัทธิมืด',
          },
        ],
        questionResponses: [
          'หลวงพี่มาจากวัดไหนครับ? -> "มาจากห้องใต้ดินที่ไม่มีวันสว่าง... เปิดประตูสิโยม..."',
          'ทำไมบทสวดฟังดูแปลกๆ? -> [ดวงตาเบิกโพลงเป็นสีขาวขุ่นโดยไร้ตาดำ!]',
        ],
        admitSafetyEffect: -30,
        rejectSafetyEffect: +10,
        admitLogText: 'ทันทีที่ประตูงับปิด นักบวชปลอมวาดอักขระสีเลือดบนผนังลิฟต์! ระบบความปลอดภัยพังทลาย!',
        rejectLogText: 'คุณสกัดกั้นไว้ได้ทัน ร่างนั้นคำรามด้วยเสียงซ้อนกันหลายเสียงก่อนหายลับเข้าเงามืด',
      },
    ],
  },
  {
    templateId: 'vip_actress',
    namePool: ['คุณดาริน', 'คุณอริสา'],
    identifier: 'ดาราสาวสวมแว่นดำผ้าพันคอ',
    personality: 'ถือตัวแต่ขี้กลัว ระวังภาพลักษณ์ตลอดเวลา',
    publicIdentity: 'นักแสดงชื่อดังที่แอบมาพักผ่อนชั้น VIP',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'vip_actress',
    visualDescription:
      'หญิงสาวในเสื้อโค้ทกำมะหยี่สีม่วงคล้ำ สวมแว่นกันแดดสีดำสนิทแม้ยามดึกและพันผ้าพันคอมิดชิด',
    allowedAppearFloors: [1, 2, 4],
    allowedDestFloors: [4, 5],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'ดาราสาวตัวจริงที่แอบหลบปาปารัซซี่เข้าพักชั้น 4',
        riskRating: 'ต่ำ',
        normalBehavior: 'แสดงคีย์การ์ดสีทองและกังวลเรื่องความเป็นส่วนตัว',
        suspiciousBehavior: 'ใส่แว่นดำในที่มืดและไม่ยอมถอดให้เห็นหน้าชัดๆ',
        hiddenTraits: ['เจ้าของห้อง VIP 402', 'ให้ทิปและเสริมขวัญกำลังใจเมื่อส่งสำเร็จ'],
        publicStatementTemplate:
          'กรุณาเปิดลิฟต์ด้วยค่ะ ฉันจองเพนท์เฮาส์ห้อง {roomNumber} ชั้น {targetFloor} ไว้แบบลับๆ ห้ามบอกใครนะคะ',
        clues: [
          {
            title: 'คีย์การ์ดแพลทินัมโซน VIP',
            description:
              'ระบบสแกนยืนยันคีย์การ์ดห้อง {roomNumber} ลงชื่อเข้าพักแบบ VIP Private Check-in ถูกต้องทุกประการ',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ลงทะเบียนแขก VIP จริง',
          },
          {
            title: 'ภาพกล้องวงจรปิดล็อบบี้',
            description:
              'CCTV บันทึกภาพเธอลงจากรถลีมูซีนส่วนตัวพร้อมบอดี้การ์ดเมื่อหัวค่ำ และมีเงาสะท้อนปกติ',
            isSuspicious: false,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'ยืนยันตัวตนจากกล้องทางเข้าหลัก',
          },
        ],
        questionResponses: [
          'ทำไมต้องใส่แว่นดำตอนตีสองครับ? -> "กันคนจำได้ค่ะ ถ้านักข่าวรู้ว่าฉันมาพักที่นี่ งานเข้าแน่!"',
          'ขอดูคีย์การ์ดห้อง {roomNumber} ครับ -> "นี่ค่ะการ์ดสีทอง เช็คในระบบได้เลย แล้วช่วยพาขึ้นชั้น {targetFloor} ที"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -12,
        cabinTrait: 'VIP',
        energyBonusOnDeliver: +5,
        admitLogText: 'ดาราสาวก้าวขึ้นลิฟต์อย่างระมัดระวัง เธอกล่าวขอบคุณอย่างสุภาพ',
        rejectLogText: 'คุณปฏิเสธแขก VIP ระดับแพลทินัม! โรงแรมถูกฟ้องร้องและระบบความปลอดภัยลดลง',
      },
      {
        isDangerous: true,
        trueIdentity: 'หุ่นโชว์ใบหน้าแตกร้าวที่เลียนแบบแขก VIP',
        riskRating: 'สูง',
        normalBehavior: 'ยืนเชิดหน้าโพสท่าค้างนิ่ง',
        suspiciousBehavior: 'ข้อต่อข้อมือดังแก๊กๆ เหมือนพลาสติกแข็งและผิวไร้รูขุมขน',
        hiddenTraits: ['หน้ากากกระเบื้องใต้แว่นดำ', 'ไม่มีชีพจร'],
        publicStatementTemplate:
          'พาฉันไปชั้น {targetFloor}... ฉันต้องขึ้นเวที... ต้องไปห้อง {roomNumber}...',
        clues: [
          {
            title: 'ภาพสแกนใบหน้าใต้แว่นกันแดด',
            description:
              'เซ็นเซอร์อินฟราเรดไม่พบความร้อนบนใบหน้า ใต้แว่นดำมีเพียงรอยแตกร้าวของกระเบื้องเคลือบไร้ดวงตา!',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'โครงสร้างใบหน้าไม่ใช่มนุษย์',
          },
          {
            title: 'ตรวจสอบสิทธิ์แขกห้อง {roomNumber}',
            description:
              'รายชื่อแขก VIP ห้อง {roomNumber} แจ้งเช็คเอาท์ฉุกเฉินออกไปตั้งแต่ 23:00 น. แล้ว!',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'แขกตัวจริงออกจากโรงแรมไปแล้ว',
          },
        ],
        questionResponses: [
          'ช่วยถอดแว่นให้ดูหน่อยครับ -> [มือแข็งทื่อกระตุกเสียงดังแกร๊ก รอยร้าวสีดำลามขึ้นขมับ]',
          'คุณเพิ่งมาเช็คอินเมื่อไหร่? -> "คืนนี้... คืนนั้น... สปอตไลท์กำลังส่อง..."',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +8,
        admitLogText: 'หุ่นปลอมหักคอตัวเองเสียงดังเปรี๊ยะและพุ่งเข้าทำลายหลอดไฟในลิฟต์!',
        rejectLogText: 'คุณปิดประตูตัดหน้า แว่นกันแดดหล่นแตกพร้อมเสียงพลาสติกขูดประตูลิฟต์',
      },
    ],
  },
  {
    templateId: 'janitor_b1',
    namePool: ['ลุงชิต', 'ลุงสมพงษ์'],
    identifier: 'ภารโรงประจำชั้นใต้ดิน',
    personality: 'เงียบขรึม รู้ทางลับทุกซอกมุมของตึกเก่า',
    publicIdentity: 'คนงานดูแลหม้อไอน้ำและขยะชั้น B1',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'janitor_b1',
    visualDescription:
      'ชายสูงวัยในชุดหมีสีเขียวขี้ม้าเปรอะเขม่าเล็กน้อย สวมหมวกแก๊ปเก่า ถือประแจและแฟ้มผังท่ออาคาร',
    allowedAppearFloors: [0, 1],
    allowedDestFloors: [0, 3, 5],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'ภารโรงรุ่นเก๋าที่เฝ้าห้องหม้อไอน้ำ B1 มายี่สิบปี',
        riskRating: 'ต่ำ',
        normalBehavior: 'พกไฟฉายและแจ้งข้อมูลเครื่องปั่นไฟ B1 ให้คนขับลิฟต์',
        suspiciousBehavior: 'มือเปื้อนน้ำมันเครื่องและพูดเสียงแหบเบา',
        hiddenTraits: ['รู้วิธีรีเซ็ตเครื่องปั่นไฟ B1', 'พนักงานเก่าแก่ตัวจริง'],
        publicStatementTemplate:
          'พ่อหนุ่ม... ลุงเพิ่งไล่น้ำมันหม้อแปลงชั้น B1 เสร็จ กำลังจะขึ้นไปตรวจวาล์วชั้น {targetFloor} (เครื่องปั่นไฟ B1 ยังพอดึงไฟได้อีกทีนะ)',
        clues: [
          {
            title: 'แฟ้มผังท่อและป้ายพนักงาน B1',
            description:
              'ป้ายชื่อพนักงานอาวุโสตรงกับประวัติพนักงาน 20 ปี พร้อมลายเซ็นตรวจหม้อไอน้ำรอบ 01:30 น.',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ยืนยันตัวตนภารโรงอาวุโส',
          },
          {
            title: 'คำบอกเล่าพาดพิงชั้นใต้ดิน',
            description:
              'ลุงชิตยืนยันว่าหากพลังงานลิฟต์เหลือน้อย ให้ลงไปจอดที่ชั้น B1 แล้วกดปุ่มดึงไฟสำรองได้ทันที!',
            isSuspicious: false,
            source: 'คำให้การพาดพิง',
            confidence: 'สูง',
            linkedFact: 'ข้อมูลเชิงกลยุทธ์ของเครื่องปั่นไฟ B1',
          },
        ],
        questionResponses: [
          'ชั้น B1 ปลอดภัยไหมครับลุง? -> "ปลอดภัยกว่าชั้น 4 เยอะไอ้หนู ถ้าไฟใกล้หมดก็ลงมากดดึงไฟสำรอง B1 ได้เลย"',
          'มือเปื้อนอะไรครับ? -> "จาระบีท่อไอน้ำน่ะสิ เดี๋ยวลุงช่วยจูนรีเลย์แบตในลิฟต์ให้อีก +10 หน่วยด้วย"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        energyBonusOnAdmit: +10,
        cabinTrait: 'ENGINEER',
        admitLogText: 'ลุงชิตปรับจูนแผงฟิวส์ลิฟต์ให้คล่องตัว! พลังงานลิฟต์เพิ่มขึ้น +10!',
        rejectLogText: 'คุณทิ้งภารโรงอาวุโสไว้หน้าประตูลิฟต์ ทำให้ขาดผู้ช่วยดูแลแรงดันไฟฟ้า',
      },
      {
        isDangerous: true,
        trueIdentity: 'เงาเถ้าถ่านจากอุบัติเหตุหม้อไอน้ำระเบิด',
        riskRating: 'สูง',
        normalBehavior: 'ก้มหน้ากุมประแจขึ้นสนิม',
        suspiciousBehavior: 'ไอร้อนระอุ 65°C แผ่ออกจากเสื้อผ้าและทิ้งรอยเถ้าถ่านไหม้เกรียม',
        hiddenTraits: ['อุณหภูมิร่างกายสูงผิดมนุษย์', 'กลิ่นเนื้อไหม้'],
        publicStatementTemplate:
          'ไฟในเตา... มันดับแล้ว... พาข้าขึ้นไปเติมถ่านที่ชั้น {targetFloor} หน่อย...',
        clues: [
          {
            title: 'เซ็นเซอร์ตรวจจับความร้อนสูง',
            description:
              'เซ็นเซอร์เตือนภัยวัดอุณหภูมิผิวหนังได้ 68°C พร้อมควันเขม่าไฟไหม้ลอยฟุ้งออกจากคอเสื้อ!',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'อุณหภูมิร่างกายเกินขีดจำกัดมนุษย์',
          },
          {
            title: 'แฟ้มอุบัติเหตุปี 2541',
            description:
              'บันทึกเก่าในระบบระบุว่าช่างหม้อไอน้ำคนก่อนเสียชีวิตจากเหตุท่อไอน้ำระเบิดที่ B1 เมื่อปี 2541',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ไม่มีภารโรงชื่อนี้เข้ากะในปัจจุบัน',
          },
        ],
        questionResponses: [
          'ทำไมตัวลุงร้อนขนาดนี้ครับ? -> "ไฟในหม้อไอน้ำมันไม่เคยดับไงล่ะ... อยากลงไปอุ่นด้วยกันไหม?"',
          'ขอดูบัตรพนักงานหน่อยครับ -> [ยื่นมือที่ไหม้เกรียมเป็นถ่านดำมาแตะกระจก]',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +8,
        admitLogText: 'ความร้อนมหาศาลพุ่งเข้าใส่แผงวงจรลิฟต์จนพลาสติกละลาย! ความปลอดภัยลดฮวบ!',
        rejectLogText: 'คุณปิดประตูกั้นไอร้อนทัน ร่างเถ้าถ่านทุบประตูทิ้งรอยเขม่าดำไว้ก่อนจางหาย',
      },
    ],
  },
  {
    templateId: 'bride_ghost',
    namePool: ['คุณรินรดา', 'คุณแพรวา'],
    identifier: 'หญิงชุดราตรีสีแดงถือกล่องแหวน',
    personality: 'เยือกเย็น พูดเนิบนาบ สายตาเหม่อลอย',
    publicIdentity: 'แขกงานเลี้ยงฉลองที่หลงอยู่ชั้นห้องจัดเลี้ยง',
    characterRole: 'CASE_GHOST',
    caseId: 'CASE_02',
    lootEvidenceId: 'c02_ev_empty_ringbox',
    testimonyEvidenceId: 'c02_ev_oneway_ticket',
    portraitVariant: 'bride_ghost',
    visualDescription:
      'หญิงสาวในชุดราตรีผ้าซาตินสีแดงเข้ม เกล้าผมประดับปิ่นเงิน มือกุมกล่องกำมะหยี่สีดำสนิท',
    allowedAppearFloors: [2, 3, 4],
    allowedDestFloors: [0, 4, 5],
    weight: 7,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'วิญญาณเจ้าสาวชุดแดงจากโศกนาฏกรรมงานเลี้ยงชั้น 3',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'BOSS_GHOST',
        normalBehavior: 'ยืนเรียบร้อยและพูดจาไพเราะอ่อนหวาน',
        suspiciousBehavior: 'ไม่กะพริบตาและชายกระโปรงเปียกชุ่มด้วยของเหลวสีแดงข้น',
        hiddenTraits: ['งานเลี้ยงถูกยกเลิกตั้งแต่ 15 ปีก่อน', 'ไม่มีในทะเบียนแขก'],
        publicStatementTemplate:
          'ขอความกรุณาพาฉันไปชั้น {targetFloor} นะคะ... แขกในงานกำลังรอฉันเปิดกล่องแหวนอยู่...',
        clues: [
          {
            title: 'บันทึกห้องจัดเลี้ยงชั้น 3',
            description:
              'คืนนี้ไม่มีการจัดงานแต่งงานหรืองานเลี้ยงใดๆ และห้องสวีทชั้น 4 ไม่มีการจองในชื่อของเธอ',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ไม่มีงานเลี้ยงในตารางโรงแรม',
          },
          {
            title: 'ตรวจกล่องกำมะหยี่และอุณหภูมิ',
            description:
              'กล่องแหวนมีรอยคราบสนิมเลือดเก่า และเซ็นเซอร์ตรวจไม่พบลมหายใจของผู้หญิงคนนี้!',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ไร้สัญญาณชีพและวัตถุเปื้อนเลือด',
          },
        ],
        questionResponses: [
          'งานเลี้ยงจัดที่ห้องไหนครับ? -> "ห้องที่ทุกคนเต้นรำกันไม่หยุดตั้งแต่คืนปี 2550 ไงคะ..."',
          'ในกล่องนั่นคือแหวนเหรอครับ? -> "ไม่ใช่ค่ะ... เป็นนิ้วมือของคนขับลิฟต์คนก่อนต่างหาก..."',
        ],
        admitSafetyEffect: -30,
        rejectSafetyEffect: +10,
        admitLogText: 'ทันทีที่ประตูงับปิด เสียงกรีดร้องและเสียงแก้วแตกดังกึกก้องในลิฟต์! ความปลอดภัยพังยับ!',
        rejectLogText: 'คุณปิดประตูป้องกันไว้ได้ทัน ชุดราตรีสีแดงพลิ้วสะบัดก่อนเลือนหายไปจากโถงทางเดิน',
      },
      {
        isDangerous: false,
        trueIdentity: 'นักดนตรีสาวประจำงานเลี้ยงที่เพิ่งเสร็จงานส่วนตัว',
        riskRating: 'ต่ำ',
        normalBehavior: 'ถอนหายใจโล่งอกเมื่อเห็นลิฟต์และแสดงบัตรผ่านงาน',
        suspiciousBehavior: 'แต่งชุดราตรีสีแดงเดินคนเดียวตอนตีสอง',
        hiddenTraits: ['บัตรผ่านแขกผู้ติดตามห้อง VIP', 'ถือกล่องเครื่องประดับจริง'],
        publicStatementTemplate:
          'โล่งอกที! รองเท้าส้นสูงฉันกัดเท้าจนเดินไม่ไหวแล้ว ขอขึ้นไปพักห้อง {roomNumber} ชั้น {targetFloor} หน่อยนะคะ',
        clues: [
          {
            title: 'บัตรเชิญแขกผู้ติดตามห้อง VIP',
            description:
              'มีบัตรคีย์การ์ดสำรองห้อง {roomNumber} ลงทะเบียนร่วมกับแขกประจำถูกต้อง และนาฬิกาข้อมือเดินตรงเวลา',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ลงทะเบียนแขกร่วมพักจริง',
          },
          {
            title: 'ภาพกล้องวงจรปิดทางเดิน',
            description:
              'กล้องจับภาพเธอเดินถอดรองเท้าส้นสูงเดินกะเผลกออกมาจากห้องพักเพื่อนตามปกติ และมีเงาสะท้อนครบ',
            isSuspicious: false,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'พฤติกรรมปกติและมีเงาสะท้อน',
          },
        ],
        questionResponses: [
          'ทำไมใส่ชุดราตรีเดินตอนดึกครับ? -> "เพิ่งกลับจากงานกาล่าดินเนอร์ข้างนอกค่ะ แล้วแวะมาพักห้อง {roomNumber} กับเพื่อน"',
          'ในกล่องดำถืออะไรไว้ครับ? -> "ตุ้มหูเพชรค่ะ กลัวทำหล่นเลยถือไว้แน่นหน่อย นี่คีย์การ์ดค่ะ"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        admitLogText: 'หญิงสาวในชุดราตรีก้าวขึ้นลิฟต์ด้วยท่าทางเหนื่อยล้าแต่เป็นมิตร เธอขอบคุณที่ช่วยส่งถึงชั้นบน',
        rejectLogText: 'คุณปฏิเสธแขกที่ลงทะเบียนถูกต้อง ทำให้แผนกต้อนรับได้รับคำร้องเรียนและหักคะแนนความปลอดภัย',
      },
    ],
  },
  {
    templateId: 'inspector',
    namePool: ['คุณวิศรุต', 'คุณกิตติพงศ์'],
    identifier: 'ผู้ตรวจการโรงแรมถือแฟ้มเหล็ก',
    personality: 'เข้มงวด จับผิดทุกขั้นตอนการทำงานตามคู่มือ',
    publicIdentity: 'ผู้ตรวจสอบมาตรฐานความปลอดภัยกะดึก (Night Auditor)',
    characterRole: 'CASE_CULPRIT',
    caseId: 'CASE_11',
    lootEvidenceId: 'c11_ev_forged_stamp',
    secondaryLootEvidenceId: 'c11_ev_shredder_lighter',
    testimonyEvidenceId: 'c11_ev_hq_verification',
    portraitVariant: 'inspector',
    visualDescription:
      'ชายวัยกลางคนในเสื้อโค้ทสีเทาเข้ม สวมแว่นสายตากรอบครึ่ง หนีบแฟ้มคลิปบอร์ดอะลูมิเนียมแนบตัว',
    allowedAppearFloors: [1, 4, 5],
    allowedDestFloors: [0, 2, 4, 5],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'ผู้ตรวจการมาตรฐานกะดึกจากสำนักงานใหญ่',
        riskRating: 'ต่ำ',
        normalBehavior: 'จดบันทึกลำดับการทำงานและชมเชยเมื่อตรวจค้นถูกต้อง',
        suspiciousBehavior: 'ถามคำถามกดดันเหมือนจับผิดพนักงาน',
        hiddenTraits: ['รหัสผู้ตรวจการ AUD-99', 'ปฏิเสธผิดตัวจะเสียความปลอดภัยหนัก (-15)'],
        publicStatementTemplate:
          'สวัสดีพนักงานกะดึก ผมมาตรวจมาตรฐานความปลอดภัยรอบ 02:00 น. ขอไปตรวจสอบระบบที่ชั้น {targetFloor}',
        clues: [
          {
            title: 'คำสั่งแต่งตั้งผู้ตรวจการกะดึก',
            description:
              'ระบบแจ้งเตือนผู้บริหารยืนยันตารางตรวจ Night Audit รหัส AUD-99 ลงนามวันนี้ถูกต้อง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ผู้ตรวจการได้รับมอบหมายจากส่วนกลางจริง',
          },
          {
            title: 'คลิปบอร์ดและแบบประเมินมาตรฐาน',
            description:
              'ในแฟ้มเป็นแบบฟอร์มตรวจระบบลิฟต์ OTIS-1974 ฉบับจริงพร้อมตราประทับสำนักงานใหญ่',
            isSuspicious: false,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'เอกสารประเมินมาตรฐานเป็นของจริง',
          },
        ],
        questionResponses: [
          'รหัสยืนยันการตรวจคืนนี้คืออะไรครับ? -> "AUD-99! ดีมากที่สอบถามก่อนรับเข้าลิฟต์ ถือว่าทำตามขั้นตอน"',
          'ถ้าผมตรวจเสร็จแล้วจะเกิดอะไรขึ้น? -> "ถ้าคุณส่งผมถึงชั้น {targetFloor} เรียบร้อย ผมจะบันทึกโบนัสความปลอดภัยและชาร์จระบบให้ด้วย"',
        ],
        admitSafetyEffect: +10,
        rejectSafetyEffect: -15,
        energyBonusOnDeliver: +10,
        cabinTrait: 'VIP',
        admitLogText: 'ผู้ตรวจการพยักหน้าพอใจในขั้นตอนคัดกรองของคุณ (+10 ความปลอดภัย)!',
        rejectLogText: 'คุณปฏิเสธผู้ตรวจการจากสำนักงานใหญ่! รายงานความผิดพลาดร้ายแรงถูกส่งทันที (-15 ความปลอดภัย)',
      },
      {
        isDangerous: true,
        trueIdentity: 'ตัวแฝงที่สวมรอยใบหน้าผู้ตรวจการเพื่อเจาะเข้าห้องควบคุม',
        riskRating: 'อันตรายสูงสุด',
        normalBehavior: 'ทำท่าจดบันทึกลงบนแฟ้มตลอดเวลา',
        suspiciousBehavior: 'หน้ากระดาษในแฟ้มว่างเปล่าไร้ตัวอักษรและบอกรหัสตรวจผิด',
        hiddenTraits: ['กระดาษแฟ้มว่างเปล่า', 'รหัส AUD-00 ผิดพลาด'],
        publicStatementTemplate:
          'เปิดประตูเดี๋ยวนี้! ผมต้องรีบเข้าไปปิดระบบแจ้งเตือนที่ชั้น {targetFloor} ทันที!',
        clues: [
          {
            title: 'ตรวจสอบกระดาษบนคลิปบอร์ด',
            description:
              'ปากกาในมือไม่มีหมึก และกระดาษทั้งปึกมีแต่รอยขูดขีดเป็นคำว่า "เปิดประตู" ซ้ำๆ กันเต็มหน้า!',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'เอกสารปลอมแปลงผิดปกติอย่างรุนแรง',
          },
          {
            title: 'ตรวจสอบตารางตรวจสำนักงานใหญ่',
            description:
              'คืนนี้ไม่มีคำสั่งส่งผู้ตรวจการภายนอกเข้ามาในพื้นที่ และกล้องหน้าตึกไม่พบรถผู้ตรวจการเข้ามาจอด!',
            isSuspicious: true,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'ไม่มีกำหนดการตรวจคืนนี้',
          },
        ],
        questionResponses: [
          'ขอทราบรหัสยืนยันผู้ตรวจการครับ -> "รหัส... 0000... ไม่ต้องถามมาก ให้ฉันขึ้นชั้น {targetFloor} เดี๋ยวนี้!"',
          'ทำไมปากกาไม่มีหมึกครับ? -> [มือบีบคลิปบอร์ดเหล็กจนบิดงอ เสียงกระดูกนิ้วลั่นเปรี๊ยะ]',
        ],
        admitSafetyEffect: -30,
        rejectSafetyEffect: +10,
        admitLogText: 'ผู้ตรวจการปลอมพุ่งเข้าทำลายสวิตช์ตัดไฟฉุกเฉินในลิฟต์! สัญญาณเตือนภัยดังลั่น!',
        rejectLogText: 'คุณปฏิเสธทันท่วงที แฟ้มเหล็กร่วงหล่นกระแทกพื้นก่อนร่างนั้นจะเลือนหายไปในเงามืด',
      },
    ],
  },
  // === V0.4 NEW CASE GHOSTS & CULPRITS (5 TEMPLATES) ===
  {
    templateId: 'piano_ghost',
    namePool: ['คุณรินลดา', 'หญิงสาวเงาเปียโน'],
    identifier: 'นักเปียโนเงาแห่งชั้น 3',
    personality: 'เศร้าสร้อย พูดด้วยจังหวะช้าเหมือนจังหวะเพลงคลาสสิก',
    publicIdentity: 'นักดนตรีสาวที่ขอกลับห้องจัดเลี้ยงชั้น 3',
    characterRole: 'CASE_GHOST',
    caseId: 'CASE_04',
    lootEvidenceId: 'c04_ev_coded_sheet',
    portraitVariant: 'piano_ghost',
    visualDescription:
      'หญิงสาวในชุดราตรีสีดำหม่น ปลายนิ้วมือทั้งสิบเป็นสีม่วงคล้ำ ถือสมุดโน้ตเพลงที่ขาดรุ่งริ่ง',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [3, 5],
    weight: 8,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'วิญญาณนักเปียโนผู้ถูกวางยาพิษในงานเลี้ยงชั้น 3',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'BOSS_GHOST',
        normalBehavior: 'พึมพำโน้ตเพลงและขยับนิ้วในอากาศตามจังหวะเปียโน',
        suspiciousBehavior: 'กลิ่นอัลมอนด์ขมคลุ้งรอบตัวและรอยคล้ำที่ลำคอ',
        hiddenTraits: ['ตายจากไซยาไนด์', 'โน้ตเพลงซ่อนรหัสลักลอบยา', 'ไม่มีเงาสะท้อน'],
        publicStatementTemplate:
          'คืนนี้ตีสามแล้ว... ฉันต้องขึ้นไปเล่นเพลงสุดท้ายที่ชั้น {targetFloor} ให้แขกในห้อง {roomNumber} ฟัง...',
        clues: [
          {
            title: 'กลิ่นอัลมอนด์และปลายนิ้วสีคล้ำ',
            description:
              'เซ็นเซอร์ตรวจจับไอสารพิษไซยาไนด์อ่อนๆ รอบชุดราตรี และปลายนิ้วเย็นเฉียบไร้อุณหภูมิมนุษย์',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'พบร่องรอยพิษไซยาไนด์ที่ปิดชีวิตเหยื่อ',
          },
          {
            title: 'กระดาษโน้ตเพลงซ่อนรหัสครัว 3F',
            description:
              'ด้านหลังแผ่นโน้ตมีลายมือจดรายการเบิกซุปพิเศษจากห้องครัวชั้น 3 วันที่เกิดคดีเสียชีวิตเมื่อหลายปีก่อน',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'หลักฐานเชื่อมโยงเชฟใหญ่ห้องจัดเลี้ยง',
          },
        ],
        questionResponses: [
          'คืนนี้ห้องจัดเลี้ยงชั้น 3 ปิดไม่ใช่เหรอครับ? -> "ปิดตายมานานแล้ว... แต่แขกที่ตายในคืนนั้นยังรอฟังเพลงจบอยู่นะคะ..."',
          'ทำไมนิ้วมือคุณถึงสีม่วงคล้ำ? -> "เพราะซุปถ้วยนั้นจากครัว... รสชาติขมเหมือนอัลมอนด์เลยค่ะ..."',
        ],
        admitSafetyEffect: -28,
        rejectSafetyEffect: +10,
        admitLogText:
          'เสียงเปียโนคอร์ดต่ำกระแทกโสตประสาทจนกระจกลิฟต์ร้าว! ไอเย็นมรณะแผ่กระจายทั่วห้องโดยสาร!',
        rejectLogText:
          'คุณกดปิดประตูลิฟต์ทัน เสียงโน้ตเพลงสุดท้ายแผ่วจางหายไปท่ามกลางเงามืดชั้นทางเดิน',
      },
    ],
  },
  {
    templateId: 'serial_tailor',
    namePool: ['ช่างสมชาย', 'มิสเตอร์วีระ'],
    identifier: 'ช่างตัดสูทลึกลับ',
    personality: 'สุภาพจนน่าขนลุก ยิ้มค้าง และชอบจ้องวัดสัดส่วนลำคอคนอื่น',
    publicIdentity: 'ช่างตัดเสื้อผ้าสั่งตัดพิเศษสำหรับแขก VIP',
    characterRole: 'CASE_CULPRIT',
    caseId: 'CASE_06',
    lootEvidenceId: 'c06_ev_piano_wire_tape',
    testimonyEvidenceId: 'c06_ev_missing_measurements',
    portraitVariant: 'serial_tailor',
    visualDescription:
      'ชายร่างผอมในเสื้อกั๊กช่างตัดเสื้อสีเทาเข้ม ห้อยสายวัดรอบคอและหิ้วกล่องเครื่องมือหนังสีดำสนิท',
    allowedAppearFloors: [1, 2, 4],
    allowedDestFloors: [2, 4, 5],
    weight: 7,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'ฆาตกรช่างตัดสูทที่ซ่อนลวดเปียโนและป้ายชื่อเหยื่อไว้ในเสื้อโค้ท',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'SOLO_KILLER',
        normalBehavior: 'โค้งคำนับสุภาพและพูดเรื่องขนาดเสื้อสูท',
        suspiciousBehavior: 'สายวัดมีแกนลวดเหล็กและกล่องเครื่องมือมีหยดเลือดซึม',
        hiddenTraits: ['ลวดเปียโนสังหาร', 'ป้ายชื่อพนักงานทิวากรที่หายตัวไป'],
        publicStatementTemplate:
          'สวัสดีครับคุณคนขับลิฟต์... คอเสื้อคุณสวยดีนะ ขอผมขึ้นไปวัดตัวแขกห้อง {roomNumber} ชั้น {targetFloor} หน่อยครับ',
        clues: [
          {
            title: 'สายวัดเคลือบลวดเปียโนและคราบเลือด',
            description:
              'เครื่องสแกนโลหะตรวจพบเส้นลวดคมกริบซ่อนในสายวัดผ้า และกล่องหนังมีเข็มเย็บแผลขนาดใหญ่',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'อาวุธสังหารของคดีช่างตัดสูท',
          },
          {
            title: 'ป้ายชื่อพนักงานที่สูญหาย',
            description:
              'ในกระเป๋าเสื้อด้านในโผล่ขอบป้ายชื่อของ "ทิวากร" พนักงานเดินเอกสารที่หายสาบสูญเมื่อเดือนก่อน!',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'มีทรัพย์สินของเหยื่อผู้สูญหายติดตัว',
          },
        ],
        questionResponses: [
          'คุณมาวัดตัวใครตอนตีสองครับ? -> "เวลานี้วัดรอบคอได้แม่นที่สุดครับ เพราะเหยื่อ... เอ่อ แขกกำลังหลับสบาย"',
          'ป้ายชื่อทิวากรในกระเป๋านั่นของใคร? -> [รอยยิ้มหุบลงฉับพลัน มือกำสายวัดแน่นขึ้นจนสั่น]',
        ],
        admitSafetyEffect: -30,
        rejectSafetyEffect: +10,
        admitLogText:
          'ทันทีที่ประตูปิด ช่างตัดสูทสะบัดสายลวดเหล็กเข้าโจมตีด้านหลัง! แผงควบคุมเสียหายหนัก!',
        rejectLogText:
          'คุณล็อคประตูกั้นไว้ทัน กล่องหนังกระแทกบานเหล็กดังปังก่อนเจ้าของจะถอยเข้ามุมมืด',
      },
    ],
  },
  {
    templateId: 'mirror_girl',
    namePool: ['น้องนลิน', 'เด็กฝึกงานซักรีด'],
    identifier: 'หญิงสาวหลบเงากระจก',
    personality: 'ก้มหน้าสั่นเทา พูดเสียงสะท้อนเบาๆ เหมือนพูดมาจากด้านหลังกระจก',
    publicIdentity: 'พนักงานฝึกหัดแผนกซักรีด B1 ที่ลืมกุญแจห้องพัก',
    characterRole: 'CASE_GHOST',
    caseId: 'CASE_07',
    lootEvidenceId: 'c07_ev_drain_ring',
    testimonyEvidenceId: 'c07_ev_mirror_scratch_note',
    portraitVariant: 'mirror_girl',
    visualDescription:
      'หญิงสาวในชุดเอี๊ยมซักรีดสีซีด ผมยาวปรกหน้า ยืนหันหลังให้กระจกลิฟต์ตลอดเวลา',
    allowedAppearFloors: [0, 1, 2],
    allowedDestFloors: [0, 2, 3],
    weight: 8,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'วิญญาณพนักงานซักรีดที่ถูกขังจนขาดอากาศในห้องกระจก B1',
        riskRating: 'สูง',
        cabinChaos: 'BOSS_GHOST',
        normalBehavior: 'ก้มหน้านิ่งและกุมผ้าเช็ดตัวเปียกชื้น',
        suspiciousBehavior: 'เงาสะท้อนในกระจกกลับหันหน้ายิ้มแสยะทั้งที่ตัวจริงก้มหน้าอยู่',
        hiddenTraits: ['เงาสะท้อนดีเลย์ 2 วินาที', 'ถูกใส่ร้ายเรื่องขโมยแหวน'],
        publicStatementTemplate:
          'ช่วยเปิดประตูให้หนูหน่อย... หนูไม่ได้ขโมยแหวน... พาหนูลงไปที่ชั้น {targetFloor} ทีเถอะค่ะ...',
        clues: [
          {
            title: 'ภาพเงาสะท้อนที่ผิดเวลา',
            description:
              'กล้องวงจรปิดจับได้ว่าเงาของเธอในกระจกหันมามองกล้องก่อนตัวจริงขยับตัวถึง 2 วินาที!',
            isSuspicious: true,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'ปรากฏการณ์กระจกดีเลย์จากวิญญาณชั้น B1',
          },
          {
            title: 'รอยเล็บขูดและทะเบียนพนักงานเก่า',
            description:
              'ปลายนิ้วมีเศษกระจกบาดและบันทึกเก่าเผยว่าพนักงานชื่อนลินเสียชีวิตในห้องปิดตายชั้น B1 เมื่อ 3 ปีก่อน',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ผู้เสียชีวิตในคดีห้องกระจกชั้นใต้ดิน',
          },
        ],
        questionResponses: [
          'ทำไมไม่มองกระจกครับ? -> "เพราะในกระจก... ประตูห้องซักรีดยังล็อคอยู่เลยค่ะ..."',
          'แหวนอะไรที่พูดถึง? -> "แหวนหล่นลงท่อระบายน้ำเอง... แต่ไม่มีใครเชื่อหนูเลย..."',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +8,
        admitLogText:
          'บานกระจกในลิฟต์ร้าวแตกเป็นใยแมงมุมทันทีที่เธอก้าวเข้ามา! ความกดอากาศในห้องโดยสารดิ่งวูบ!',
        rejectLogText:
          'คุณกดปิดประตูเบาๆ เงาในกระจกนอกโถงทางเดินโค้งศีรษะให้อย่างเศร้าสร้อยก่อนเลือนหายไป',
      },
    ],
  },
  {
    templateId: 'arson_ghost',
    namePool: ['ช่างนพดล', 'ร่างเปื้อนเขม่า'],
    identifier: 'ร่างเปื้อนเขม่าชั้นใต้ดิน',
    personality: 'เสียงแหบแห้งเหมือนสำลักควัน เคาะประแจเป็นจังหวะ SOS',
    publicIdentity: 'ช่างซ่อมหม้อไอน้ำที่เพิ่งดับไฟจากห้องเครื่อง B1',
    characterRole: 'CASE_GHOST',
    caseId: 'CASE_08',
    lootEvidenceId: 'c08_ev_melted_boot',
    testimonyEvidenceId: 'c08_ev_fake_boiler_invoice',
    portraitVariant: 'arson_ghost',
    visualDescription:
      'ร่างชายในชุดหมีที่ไหม้เกรียมเป็นรอยด่างดำ มือกำประแจเหล็กขึ้นสนิมและส่งกลิ่นกำมะถันจัด',
    allowedAppearFloors: [0, 1],
    allowedDestFloors: [1, 4, 5],
    weight: 8,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'วิญญาณช่างเครื่องผู้ถูกขังตายในห้องหม้อไอน้ำ B1',
        riskRating: 'สูง',
        cabinChaos: 'BOSS_GHOST',
        normalBehavior: 'เคาะประแจสามครั้งติดกันเป็นรหัสขอความช่วยเหลือ',
        suspiciousBehavior: 'อุณหภูมิร่างกายสูง 70°C และรองเท้าบู๊ตละลายติดเศษปูน',
        hiddenTraits: ['ถูกผู้จัดการล็อควาล์วไอน้ำฆ่าปิดปาก', 'รหัส SOS 3-3-3'],
        publicStatementTemplate:
          'วาล์วชั้น B1 มันระเบิด... ใครล็อคประตูข้างนอกไว้... พาผมขึ้นไปหาผู้จัดการที่ชั้น {targetFloor}!',
        clues: [
          {
            title: 'ความร้อนสูงผิดปกติและกลิ่นกำมะถัน',
            description:
              'เซ็นเซอร์ตรวจจับความร้อนแจ้งเตือนอุณหภูมิผิว 70°C พร้อมไอควันร้อนพวยพุ่งจากแขนเสื้อที่ไหม้ดำ!',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'เหยื่อไฟคลอกจากห้องหม้อไอน้ำ B1',
          },
          {
            title: 'ใบเบิกอะไหล่ปลอมและประแจรหัส SOS',
            description:
              'กระเป๋าเสื้อมีสำเนาใบเสร็จเบิกอะไหล่ปลอมของฝ่ายบริหารที่เขาขู่จะแฉก่อนเสียชีวิต',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'แรงจูงใจการฆาตกรรมปิดปากในชั้นใต้ดิน',
          },
        ],
        questionResponses: [
          'ใครขังคุณไว้ในห้อง B1? -> "ผู้จัดการ... มันตัดงบหม้อไอน้ำแล้วลิ่มเหล็กค้ำประตูไว้..."',
          'ทำไมเคาะประแจไม่หยุดครับ? -> "... --- ... ไม่มีใครลงมาเปิดให้ผมเลย..."',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +8,
        admitLogText:
          'ไอร้อนและเขม่าไฟพุ่งทะลักเข้าลิฟต์จนสัญญาณไฟเตือนเพลิงไหม้กรีดร้อง! ความปลอดภัยเสียหาย!',
        rejectLogText:
          'คุณปิดประตูนิรภัยทัน ร่างเปื้อนเขม่าหยุดเคาะประแจแล้วยอมถอยกลับเข้าปล่องบันไดชั้น B1',
      },
    ],
  },
  {
    templateId: 'corrupt_manager',
    namePool: ['ผอ.ธนัช', 'คุณเกรียงไกร'],
    identifier: 'ผู้จัดการใหญ่ Grand Nocturne',
    personality: 'วางอำนาจ สุขุมเยือกเย็น แต่เร่งรีบหนีเอาตัวรอดผิดสังเกต',
    publicIdentity: 'ผู้บริหารระดับสูงของโรงแรมที่ลงมาตรวจงานรอบดึก',
    characterRole: 'CASE_CULPRIT',
    caseId: 'CASE_14',
    lootEvidenceId: 'c14_ev_black_ledger',
    secondaryLootEvidenceId: 'c14_ev_brake_cut_order',
    testimonyEvidenceId: 'c14_ev_control_room_memo',
    portraitVariant: 'corrupt_manager',
    visualDescription:
      'ชายวัย 50 ในชุดทักซิโด้ดำเนี้ยบกริบ สวมเข็มกลัดทองของโรงแรม หิ้วกระเป๋าหนังสีดำใบใหญ่',
    allowedAppearFloors: [4, 5],
    allowedDestFloors: [0, 1],
    weight: 7,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'ผู้บงการใหญ่เบื้องหลังคดีปกปิดทั้งหมดของ Grand Nocturne',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'SOLO_KILLER',
        normalBehavior: 'อ้างตำแหน่งบริหารสั่งให้พนักงานรีบพาลิฟต์ลงล็อบบี้',
        suspiciousBehavior: 'หอบสมุดบัญชีลับปกดำและกุญแจมาสเตอร์คีย์ที่ขโมยจากห้องควบคุม',
        hiddenTraits: ['บัญชีสินบนปี 2549–2558', 'คำสั่งตัดสายเบรกลิฟต์ Car #4'],
        publicStatementTemplate:
          'ผมเป็นผู้จัดการใหญ่! รีบพาผมลงชั้น {targetFloor} เดี๋ยวนี้ คืนนี้ตึกนี้ไม่ปลอดภัยแล้ว ห้ามถามอะไรทั้งนั้น!',
        clues: [
          {
            title: 'สมุดบัญชีลับปกหนังดำและตราประทับปลอม',
            description:
              'เครื่องสแกนเห็นสมุดบัญชีโอนเงินปิดปากคดีแท็งก์น้ำ 5F, ไฟไหม้ 305 และงบทุจริต B1 ซุกอยู่ในกระเป๋า!',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'หลักฐานมัดตัวผู้บงการใหญ่ทุกโศกนาฏกรรม',
          },
          {
            title: 'คำสั่งด่วนตัดระบบเบรกลิฟต์ Car #4',
            description:
              'บันทึกห้องสื่อสารตรวจพบว่าเขาเพิ่งสั่งรีเซ็ตลบกล้องวงจรปิดทั้งหมดและวางแผนหนีออกทางชั้นใต้ดิน!',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ผู้ต้องสงสัยกำลังหลบหนีและทำลายหลักฐาน',
          },
        ],
        questionResponses: [
          'ทำไมคุณรีบขนสมุดบัญชีหนีตอนตีสี่ครับ? -> "หุบปาก! แค่คนขับลิฟต์อย่ามาสอดรู้เรื่องผู้บริหาร!"',
          'เรื่องแท็งก์น้ำปี 2558 กับไฟไหม้ 305 คือฝีมือคุณใช่ไหม? -> [สีหน้าซีดเผือด ล้วงมือเข้ากระเป๋าคว้าปืนพกสีดำ!]',
        ],
        admitSafetyEffect: -35,
        rejectSafetyEffect: +15,
        admitLogText:
          'ผู้จัดการทุจริตชักปืนขู่ให้คุณปล่อยหนีและยิงใส่แผงรีเลย์กล้องวงจรปิด! ความปลอดภัยดิ่งหนัก!',
        rejectLogText:
          'คุณขังประตูนิรภัยกักตัวผู้จัดการใหญ่ไว้หน้าห้องโถงรอตำรวจเข้าจับกุม! ความจริงกำลังจะถูกเปิดโปง!',
      },
    ],
  },

  // === V0.4 ORDINARY EVERYDAY NPCs (9 TEMPLATES — ~70% SUPPORTING CAST) ===
  {
    templateId: 'delivery_rider',
    namePool: ['ไบค์', 'บอส', 'เต้'],
    identifier: 'ไรเดอร์ส่งอาหารรอบดึก',
    personality: 'อัธยาศัยดี ขี้บ่นเรื่องออร์เดอร์ตีสอง แต่ใจดีชอบแบ่งของกิน',
    publicIdentity: 'พนักงานส่งอาหารเดลิเวอรีที่เข้ามาส่งก๋วยเตี๋ยวรอบดึก',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'delivery_rider',
    visualDescription:
      'หนุ่มสวมแจ็กเก็ตส่งอาหารสีเขียวสะท้อนแสง ถือหมวกกันน็อคและถุงก๋วยเตี๋ยวร้อนส่งกลิ่นหอม',
    allowedAppearFloors: [1, 2],
    allowedDestFloors: [2, 3, 4],
    weight: 10,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'ไรเดอร์ส่งอาหารตัวจริงที่โดนลูกค้าปักหมุดผิดมาส่งตอนตีสอง',
        riskRating: 'ต่ำ',
        normalBehavior: 'เช็คแอปมือถือตลอดและบ่นเรื่องทางเดินโรงแรมสลัว',
        suspiciousBehavior: 'ใส่หมวกคลุมหัวเดินวนไปมาหาเลขห้องไม่เจอ',
        hiddenTraits: ['สลิปออร์เดอร์ห้องจริง', 'แถมกาแฟกระป๋องให้คนขับลิฟต์ (+5 พลังงาน)'],
        publicStatementTemplate:
          'โอ๊ยพี่! นึกว่าจะติดอยู่โถงมืดซะแล้ว ลูกค้าห้อง {roomNumber} ชั้น {targetFloor} สั่งบะหมี่ต้มยำครับ กลิ่นหอมฟุ้งเลย!',
        clues: [
          {
            title: 'สมุดรับฝากส่งอาหารหน้าล็อบบี้',
            description:
              'รปภ. หน้าเคาน์เตอร์ลงบันทึกอนุญาตให้ไรเดอร์ขึ้นส่งห้อง {roomNumber} ตรวจสอบสลิปในแอปตรงกัน',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ออร์เดอร์ส่งอาหารได้รับการยืนยันจากหน้าเคาน์เตอร์',
          },
          {
            title: 'เซ็นเซอร์ความร้อนถุงอาหาร',
            description:
              'อุณหภูมิถุงอาหารอุ่น +68°C กลิ่นมะนาวพริกสดแท้ และอุณหภูมิร่างกายไรเดอร์ปกติ 36.7°C',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'อาหารและบุคคลปกติ 100%',
          },
        ],
        questionResponses: [
          'ตีสองยังมีคนสั่งก๋วยเตี๋ยวอีกเหรอ? -> "ห้อง {roomNumber} สั่งพิเศษไม่ใส่ถั่วงอกครับพี่ ผมยังมีกาแฟกระป๋องติดมือมาฝากพี่ด้วยนะ!"',
          'ข้างนอกมีอะไรแปลกๆ ไหม? -> "เห็นคนใส่สูทเปียกๆ เดินแถวบันไดหนีไฟด้วยครับ ทั้งที่ข้างนอกดาวเต็มฟ้า ไม่มีฝนสักหยด!"',
        ],
        admitSafetyEffect: +3,
        rejectSafetyEffect: -8,
        energyBonusOnAdmit: +5,
        admitLogText:
          'ไรเดอร์ยื่นกาแฟกระป๋องเย็นๆ ให้คุณแก้ง่วง! พลังงานฟื้น +5 และบรรยากาศในลิฟต์ดูมีชีวิตชีวาขึ้น',
        rejectLogText:
          'คุณปฏิเสธไรเดอร์ส่งอาหาร ลูกค้าห้องพักโทรร้องเรียนลงเคาน์เตอร์ทำให้เสียคะแนนบริการ',
      },
    ],
  },
  {
    templateId: 'office_worker',
    namePool: ['คุณธีระ', 'คุณปิยะ', 'คุณก้อง'],
    identifier: 'พนักงานออฟฟิศโอทีดึก',
    personality: 'ง่วงซึม สะพายเป้โน้ตบุ๊ก คุยเรื่องงานค้างกับลูกค้า',
    publicIdentity: 'พนักงานบริษัทที่มาพักชั่วคราวหลังตกรถไฟฟ้าขบวนสุดท้าย',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'office_worker',
    visualDescription:
      'ชายหนุ่มในเสื้อเชิ้ตขาวพับแขนคลายเนคไท ใต้ตาคล้ำ สะพายกระเป๋าเป้ใส่โน้ตบุ๊กหนักอึ้ง',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [2, 3, 4],
    weight: 10,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'โปรแกรมเมอร์ที่เปิดห้องพักค้างคืนหนีงานแก้บั๊กด่วน',
        riskRating: 'ต่ำ',
        normalBehavior: 'หาวหวอดๆ และหยิบคีย์การ์ดออกจากกระเป๋ากางเกง',
        suspiciousBehavior: 'หน้าซีดขอบตาดำคล้ำจากการอดนอนต่อเนื่อง',
        hiddenTraits: ['แขก Walk-in ห้องจริง', 'อดนอนไม่ใช่ผี'],
        publicStatementTemplate:
          'หาวว... เพิ่งแก้ระบบให้ลูกค้าเสร็จเมื่อกี้ ขอขึ้นห้อง {roomNumber} ชั้น {targetFloor} ไปนอนสักงีบเถอะครับไม่ไหวแล้ว',
        clues: [
          {
            title: 'ทะเบียนเช็คอิน Walk-in รอบเที่ยงคืน',
            description:
              'ชำระเงินผ่านบัตรเครดิตสำหรับห้อง {roomNumber} เรียบร้อย พร้อมบัตรพนักงานบริษัทไอทีตรงกัน',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ผู้เข้าพักลงทะเบียนถูกต้องตามเวลาจริง',
          },
          {
            title: 'สัญญาณชีพและกระเป๋าโน้ตบุ๊ก',
            description:
              'หน้าจอแล็ปท็อปในเป้ยังเปิดเทอร์มินัลค้างไว้ ร่างกายอุ่นปกติแค่ชีพจรเหนื่อยล้าจากการอดนอน',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'ปานกลาง',
            linkedFact: 'ลักษณะอ่อนเพลียเกิดจากการทำงานหนัก',
          },
        ],
        questionResponses: [
          'ทำไมหน้าซีดจังครับ ไหวไหม? -> "ปั่นงานตั้งแต่แปดโมงเช้าครับพี่ ไม่ได้โดนผีหลอก แค่โดนลูกค้าแก้สเปกรอบสาม!"',
          'ขอดูคีย์การ์ดห้อง {roomNumber} หน่อย -> "นี่ครับการ์ดห้อง {roomNumber} ช่วยพาส่งชั้น {targetFloor} ไวๆ ทีนะครับ"',
        ],
        admitSafetyEffect: +3,
        rejectSafetyEffect: -8,
        admitLogText: 'พนักงานออฟฟิศพิงผนังลิฟต์หลับตาพักอย่างสงบ ไม่มีสิ่งผิดปกติใดๆ',
        rejectLogText: 'คุณทิ้งแขกที่เหนื่อยล้าไว้นอกประตูลิฟต์ ทำให้โดนรายงานเรื่องการบริการ',
      },
    ],
  },
  {
    templateId: 'night_student',
    namePool: ['น้องมินท์', 'น้องข้าวฟ่าง'],
    identifier: 'นักศึกษาอ่านหนังสือสอบ',
    personality: 'สุภาพ ช่างสังเกต แต่แอบตื่นกลัวเวลาไฟทางเดินกะพริบ',
    publicIdentity: 'นักศึกษาที่มาเช่าห้องเงียบๆ อ่านหนังสือเตรียมสอบไฟนอล',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'night_student',
    visualDescription:
      'นักศึกษาหญิงในเสื้อฮู้ดสีกรมท่า กอดแฟ้มชีทเรียนเล่มหนาและกระบอกน้ำเก็บความเย็น',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [1, 2, 3],
    weight: 10,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'นักศึกษาที่ลงมาซื้อน้ำอัดลมจากตู้หยอดเหรียญชั้นล่าง',
        riskRating: 'ต่ำ',
        normalBehavior: 'ถือกระป๋องชาเขียวและคีย์การ์ดคล้องคอชัดเจน',
        suspiciousBehavior: 'เหลียวมองซ้ายขวาเพราะได้ยินเสียงแปลกๆ ตรงโถงทางเดิน',
        hiddenTraits: ['คีย์การ์ดคล้องคอแท้', 'ช่วยสังเกตความผิดปกติของชั้น'],
        publicStatementTemplate:
          'พี่คะ หนูลงมาซื้อเครื่องดื่มแล้วลิฟต์ช้ามาก ทางเดินตรงนั้นเสียงแปลกๆ ด้วย พาหนูกลับห้อง {roomNumber} ชั้น {targetFloor} ทีค่ะ!',
        clues: [
          {
            title: 'บัตรนักศึกษาและคีย์การ์ดห้องพัก',
            description:
              'สายคล้องคอมีบัตรนักศึกษาและคีย์การ์ดห้อง {roomNumber} ลงทะเบียนจอง 2 คืนถูกต้อง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ผู้เช่าห้องพักจริง',
          },
          {
            title: 'กล้องวงจรปิดบริเวณตู้กดน้ำ',
            description:
              'CCTV บันทึกภาพเธอเดินลงมากดน้ำจากตู้หยอดเหรียญล็อบบี้เมื่อ 3 นาทีก่อนและมีเงาสะท้อนปกติ',
            isSuspicious: false,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'ยืนยันเส้นทางเดินจริงในอาคาร',
          },
        ],
        questionResponses: [
          'ทำไมยังไม่นอนครับดึกแล้ว? -> "พรุ่งนี้สอบกฎหมายอาญาแปดโมงเช้าค่ะ เลยลงมาซื้อกาแฟกระป๋อง"',
          'ได้ยินเสียงอะไรตรงทางเดินเหรอ? -> "เหมือนเสียงเคาะประตูห้อง 305 เบาๆ ค่ะ ทั้งที่ชั้นนั้นดูเงียบมาก"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -8,
        admitLogText: 'น้องนักศึกษาถอนหายใจโล่งอกและชวนคุยลดบรรยากาศอึดอัดในลิฟต์ได้เป็นอย่างดี',
        rejectLogText: 'คุณปล่อยนักศึกษาหญิงยืนรอในโถงมืดเพียงลำพัง คะแนนความปลอดภัยลดลง',
      },
    ],
  },
  {
    templateId: 'nurse',
    namePool: ['พยาบาลแก้ว', 'พยาบาลอรุณี'],
    identifier: 'พยาบาลเวรดึกกลับที่พัก',
    personality: 'ใจเย็น มีสติ พูดจาปลอบขวัญเก่ง',
    publicIdentity: 'พยาบาลจากโรงพยาบาลใกล้เคียงที่จองห้องพักช่วงเปลี่ยนเวร',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'nurse',
    visualDescription:
      'หญิงสาวในชุดสครับสีฟ้าอ่อน สะพายกระเป๋าผ้าแคนวาสและคล้องบัตรประจำตัวโรงพยาบาล',
    allowedAppearFloors: [1, 2, 4],
    allowedDestFloors: [2, 3, 4],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'พยาบาลเวรดึกตัวจริงที่เพิ่งออกเวรฉุกเฉินมาพักผ่อน',
        riskRating: 'ต่ำ',
        normalBehavior: 'พูดจานุ่มนวลและสังเกตอาการผิดปกติของผู้คนรอบข้าง',
        suspiciousBehavior: 'กลิ่นแอลกอฮอล์ล้างแผลติดเสื้อคลุม',
        hiddenTraits: ['บัตรพยาบาลของแท้', 'ช่วยปฐมพยาบาลลดความเครียด (+5 ความปลอดภัย)'],
        publicStatementTemplate:
          'สวัสดีค่ะคุณคนขับลิฟต์ เพิ่งออกเวรห้องฉุกเฉินมาเหนื่อยมากเลย ขอขึ้นห้อง {roomNumber} ชั้น {targetFloor} นะคะ',
        clues: [
          {
            title: 'บัตรเจ้าหน้าที่โรงพยาบาลและคีย์การ์ด',
            description:
              'มีคีย์การ์ดห้อง {roomNumber} รายสัปดาห์สำหรับบุคลากรทางการแพทย์ กลิ่นบนเสื้อคือแอลกอฮอล์ 70% ทางการแพทย์',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ผู้เข้าพักรายสัปดาห์ที่มีตัวตนจริง',
          },
          {
            title: 'สัญญาณชีพและกระเป๋ายาสามัญ',
            description:
              'ชีพจรสงบสม่ำเสมอ 72 ครั้ง/นาที อุณหภูมิร่างกาย 36.5°C ไม่มีวัตถุอันตราย',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'สัญญาณชีพมนุษย์สมบูรณ์',
          },
        ],
        questionResponses: [
          'กลิ่นแอลกอฮอล์แรงจังครับ? -> "เพิ่งล้างมือหลังออกเวรที่โรงพยาบาลฝั่งตรงข้ามค่ะ มีพลาสเตอร์กับยาหม่องติดมาฝากด้วยนะ"',
          'คุณรู้ข่าวเรื่องห้อง 206 ไหมครับ? -> "ได้ยินพยาบาลเก่าเล่าว่าเคยมีคลินิกเถื่อนแอบทำแท้งกับยาพิษในตึกนี้ สมัยก่อนน่ากลัวมากค่ะ"',
        ],
        admitSafetyEffect: +8,
        rejectSafetyEffect: -10,
        admitLogText: 'พยาบาลสาวแบ่งยาหม่องและช่วยตรวจเช็คความปลอดภัยในลิฟต์ (+8 ความปลอดภัย)!',
        rejectLogText: 'คุณปฏิเสธบุคลากรทางการแพทย์ที่พักประจำ ทำให้เสียคะแนนความไว้วางใจ',
      },
    ],
  },
  {
    templateId: 'concierge',
    namePool: ['คุณภพ', 'คุณณัฐ'],
    identifier: 'พนักงานต้อนรับกะดึก',
    personality: 'ช่างพูด รู้ประวัติแขกและข่าวลือโรงแรมเกือบทุกห้อง',
    publicIdentity: 'เจ้าหน้าที่กะดึกแผนกต้อนรับที่เดินขึ้นมาส่งเอกสาร',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'concierge',
    visualDescription:
      'ชายหนุ่มในชุดสูทกั๊กสีเบอร์กันดีติดป้ายชื่อ Grand Nocturne ถือซองจดหมายและกุญแจสำรอง',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [1, 3, 4],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'พนักงานต้อนรับเวรดึกที่เอาบิลค่าห้องไปเสียบหน้าห้องแขก',
        riskRating: 'ต่ำ',
        normalBehavior: 'เช็ครายชื่อห้องบนคลิปบอร์ดและอัปเดตข่าวลือในตึก',
        suspiciousBehavior: 'พูดพึมพำเรื่องแขกที่หายตัวไปเมื่อปีก่อน',
        hiddenTraits: ['พกสมุดรายชื่อแขกของจริง', 'แบ่งปันข้อมูลโรงแรม'],
        publicStatementTemplate:
          'คืนนี้แขกเดินกันวุ่นเลยนะเพื่อน ฝากเอาบิลไปเสียบหน้าห้อง {roomNumber} ชั้น {targetFloor} ด้วย เดี๋ยวลงไปเฝ้าเคาน์เตอร์ต่อ',
        clues: [
          {
            title: 'ป้ายชื่อพนักงานฟรอนต์กะดึก',
            description:
              'ตารางเข้าเวรเวลา 23:00–07:00 น. ลงชื่อตรงกับบัตรพนักงานและมีกุญแจล็อบบี้แท้',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'พนักงานแผนกต้อนรับตัวจริง',
          },
          {
            title: 'เบาะแสพาดพิงประวัติโรงแรม',
            description:
              'เขาเล่าว่าเมื่อปี 2558 เคยมีผู้ตรวจสอบบัญชีหายตัวไปบนดาดฟ้าชั้น 5 และผู้จัดการเก่าก็รีบโบกปูนทับแท็งก์น้ำ',
            isSuspicious: false,
            source: 'คำให้การพาดพิง',
            confidence: 'สูง',
            linkedFact: 'ข้อมูลเบาะแสเชิงเรื่องราวโรงแรม',
          },
        ],
        questionResponses: [
          'ข้างล่างเรียบร้อยดีไหมครับ? -> "วุ่นนิดหน่อยครับ มีคนอ้างชื่อห้อง 309 ทั้งที่ชั้น 3 มีถึงแค่ 308 ระวังตัวไว้ด้วย!"',
          'ทำไมต้องขึ้นมาเดินแจกบิลเอง? -> "เบลบอยใหม่หลงทางบ่อยน่ะสิ เลยต้องขึ้นมาเอง"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -10,
        admitLogText: 'พนักงานต้อนรับช่วยตรวจเช็คแผงรายชื่อแขกและให้กำลังใจคุณก่อนส่งถึงชั้น',
        rejectLogText: 'คุณทิ้งเพื่อนร่วมงานกะดึกไว้นอกลิฟต์ ทำให้การประสานงานหน้าเคาน์เตอร์ติดขัด',
      },
    ],
  },
  // === UNLOCKED AFTER CLEARING >= 1 CASE ===
  {
    templateId: 'gambler',
    namePool: ['เสี่ยชัย', 'คุณมาร์ค'],
    identifier: 'นักเสี่ยงโชคชุดสูทลำลอง',
    personality: 'พูดจาโผงผาง ติดตลก ถือซองเงินสดและชิปพนัน',
    publicIdentity: 'นักพนันที่เพิ่งกลับจากบ่อนลับมาพักชั้น 4',
    characterRole: 'ORDINARY_NPC',
    unlockedAfterFirstClear: true,
    portraitVariant: 'gambler',
    visualDescription:
      'ชายใส่แจ็กเก็ตกำมะหยี่สีแดงเลือดนก แว่นกันแดดสีชา ดีดเหรียญทองเล่นในมือตลอดเวลา',
    allowedAppearFloors: [1, 2, 4],
    allowedDestFloors: [1, 4, 5],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'นักเสี่ยงโชคอารมณ์ดีที่เพิ่งได้กำไรและแบ่งทิปค่าไฟให้พนักงาน',
        riskRating: 'ต่ำ',
        normalBehavior: 'คุยโม้เรื่องไพ่และแสดงคีย์การ์ดสวีทอย่างเปิดเผย',
        suspiciousBehavior: 'เสียงหัวเราะดังก้องและกระเป๋าเสื้อมีซองธนบัตรปึกใหญ่',
        hiddenTraits: ['คีย์การ์ดห้อง VIP จริง', 'ให้ทิปพลังงานเสริม (+5 พลังงานเมื่อส่งถึง)'],
        publicStatementTemplate:
          'คืนนี้มือขึ้นสุดๆ น้องชาย! พาเสี่ยขึ้นไปห้อง {roomNumber} ชั้น {targetFloor} ที มีรางวัลตอบแทนให้ตอนลงด้วยนะ!',
        clues: [
          {
            title: 'คีย์การ์ดสวีทและใบเสร็จเช็คอิน',
            description:
              'ระบบยืนยันการจองห้อง {roomNumber} ในชื่อของเขา พร้อมใบเสร็จมัดจำเงินสดถูกต้อง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'แขกตัวจริงที่มีสถานะเช็คอินถูกต้อง',
          },
          {
            title: 'สัญญาณชีพและเหรียญโลหะ',
            description:
              'ตรวจไม่พบอาวุธ มีเพียงชิปพลาสติกและธนบัตร สัญญาณชีพร่างกายแข็งแรงปกติ',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'ปานกลาง',
            linkedFact: 'ไม่พบวัตถุอันตราย',
          },
        ],
        questionResponses: [
          'ทำไมกลับดึกขนาดนี้ครับ? -> "เพิ่งปิดวงไพ่มา! คืนนี้ดวงดีเจอแต่เรื่องสนุกๆ อย่าทำหน้าเครียดนักสิพ่อหนุ่ม"',
          'กระเป๋าหนักจังมีอะไรข้างใน? -> "เงินสดทั้งนั้น เดี๋ยวถึงชั้น {targetFloor} แบ่งค่ากาแฟให้!"',
        ],
        admitSafetyEffect: +3,
        rejectSafetyEffect: -8,
        energyBonusOnDeliver: +8,
        admitLogText: 'นักเสี่ยงโชคฮัมเพลงอารมณ์ดีระหว่างโดยสาร ไม่พบความผิดปกติใดๆ',
        rejectLogText: 'คุณปฏิเสธแขกที่จ่ายเงินค่าห้องราคาแพง ทำให้เกิดข้อร้องเรียนจากแผนกลูกค้า VIP',
      },
      {
        isDangerous: true,
        trueIdentity: 'วิญญาณนักพนันที่ถูกยิงดับหลังห้อง VIP เพราะโกงไพ่',
        riskRating: 'สูง',
        normalBehavior: 'ดีดเหรียญวนไปมาเป็นจังหวะสม่ำเสมอ',
        suspiciousBehavior: 'หน้าอกเสื้อมีรูกระสุนสีดำคล้ำและเหรียญหล่นทะลุฝ่ามือ',
        hiddenTraits: ['รูกระสุนใต้อกเสื้อ', 'เช็คเอาท์ไปแล้วเมื่อ 8 ปีก่อน'],
        publicStatementTemplate:
          'ตาสุดท้ายแล้ว... พาข้ากลับไปล้างตาที่ห้อง {roomNumber} ชั้น {targetFloor}... เหรียญมันตกลงไปในลิฟต์...',
        clues: [
          {
            title: 'รอยคราบเขม่าปืนที่หน้าอก',
            description:
              'กล้องความร้อนตรวจพบช่องกลวงเย็นเฉียบกลางหน้าอกตรงจุดกระสุนเจาะ และเหรียญที่ตกไม่มีเสียงกระทบพื้น!',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ร่องรอยบาดแผลฉกรรจ์และวัตถุไร้มวล',
          },
          {
            title: 'ทะเบียนแขกเก่าปี 2561',
            description:
              'ชื่อนี้ไม่ได้เข้าพักคืนนี้ แต่เคยมีประวัติเสียชีวิตจากเหตุวิวาทในห้องชุดเมื่อ 8 ปีก่อน',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'บุคคลเสียชีวิตในอดีต',
          },
        ],
        questionResponses: [
          'เสื้อคุณเปื้อนอะไรตรงหน้าอกครับ? -> "แค่รอยแพ้พนันน่ะ... อยากลองเล่นเกมทายชีวิตในลิฟต์ไหม?"',
          'ขอดูคีย์การ์ดหน่อย -> [ยื่นไพ่โพดำเปื้อนเลือดแห้งสีคล้ำมาจ่อกระจก]',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +8,
        admitLogText:
          'ไพ่และเหรียญนับสิบปลิวว่อนกระแทกหลอดไฟแตก! ความดันในห้องโดยสารแปรปรวนรุนแรง!',
        rejectLogText: 'คุณปิดประตูป้องกันไว้ทัน เหรียญทองเหลืองเก่ากลิ้งกระทบพื้นแล้วสลายหายไป',
      },
    ],
  },
  {
    templateId: 'musician',
    namePool: ['คุณแทน', 'คุณซัน'],
    identifier: 'นักดนตรีแจ๊สกลางคืน',
    personality: 'อารมณ์สุนทรีย์ ชอบฟังเสียงก้องในปล่องลิฟต์และเล่าตำนานเสียงเพลง',
    publicIdentity: 'นักดนตรีฟรีแลนซ์ที่มาเล่นประจำที่บาร์ใกล้เคียง',
    characterRole: 'ORDINARY_NPC',
    unlockedAfterFirstClear: true,
    portraitVariant: 'musician',
    visualDescription:
      'ชายหนุ่มสวมหมวกเบเรต์และเสื้อคอเต่าสีดำ สะพายกล่องใส่เครื่องดนตรีแข็งสีน้ำตาล',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [1, 3, 4],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'นักเปียโน/แซกโซโฟนแจ๊สที่มาพักหลังเลิกงานดึก',
        riskRating: 'ต่ำ',
        normalBehavior: 'ดีดนิ้วตามจังหวะเพลงและเปิดกล่องโชว์เครื่องดนตรีจริง',
        suspiciousBehavior: 'สะพายกล่องแข็งทรงยาวคล้ายกล่องอาวุธ',
        hiddenTraits: ['ข้างในเป็นแซกโซโฟนจริง', 'เคยได้ยินเสียงเปียโนปริศนาชั้น 3'],
        publicStatementTemplate:
          'ดึกป่านนี้ห้องอาหารชั้น 3 ยังมีคนเล่นเปียโนด้วยเหรอครับ? พาผมขึ้นห้อง {roomNumber} ชั้น {targetFloor} หน่อยนะครับ',
        clues: [
          {
            title: 'ตรวจกล่องเครื่องดนตรีและคีย์การ์ด',
            description:
              'เครื่องสแกนเห็นท่อทองเหลืองรูปตัว S ของแซกโซโฟนแท้ พร้อมคีย์การ์ดห้อง {roomNumber} ลงทะเบียนถูกต้อง',
            isSuspicious: false,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'สัมภาระเป็นเครื่องดนตรีจริงและมีสิทธิ์เข้าพัก',
          },
          {
            title: 'ข้อมูลเสริมเรื่องเสียงเพลงชั้น 3',
            description:
              'เขาบอกว่าทุกคืนตีสามมักได้ยินเสียงเปียโนคอร์ดเศร้าดังจากชั้น 3 ทั้งที่ไม่มีนักดนตรีจ้างในคืนนี้',
            isSuspicious: false,
            source: 'คำให้การพาดพิง',
            confidence: 'ปานกลาง',
            linkedFact: 'ยืนยันเบาะแสเหตุการณ์เปียโนชั้น 3',
          },
        ],
        questionResponses: [
          'ในกล่องสีน้ำตาลคืออะไรครับ? -> "แซกโซโฟนคู่ใจครับ ไม่ใช่ปืนนะ! เพิ่งเล่นจบเซตจากเลานจ์ปากซอย"',
          'คุณได้ยินเสียงเปียโนที่ชั้น 3 เหรอ? -> "ใช่ครับ ทำนองคลาสสิกเศร้าๆ เหมือนคนเล่นกำลังร้องไห้"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -8,
        admitLogText: 'นักดนตรีแจ๊สฮัมทำนองเบาๆ ช่วยลดความตึงเครียดให้ห้องโดยสารสงบขึ้น (+5 ความปลอดภัย)',
        rejectLogText: 'คุณปฏิเสธแขกประจำของโรงแรมโดยไม่มีเหตุอันควร ความปลอดภัยลดลง',
      },
    ],
  },
  {
    templateId: 'plumber',
    namePool: ['ช่างตี๋', 'ช่างอ๊อด'],
    identifier: 'ช่างประปาฉุกเฉิน',
    personality: 'คล่องแคล่ว พูดเร็ว ชอบแซวระบบท่อเก่าปี 1974 ของโรงแรม',
    publicIdentity: 'ช่างประปาภายนอกที่โรงแรมเรียกมาซ่อมท่อน้ำรั่ว',
    characterRole: 'ORDINARY_NPC',
    unlockedAfterFirstClear: true,
    portraitVariant: 'plumber',
    visualDescription:
      'ชายร่างกำยำในชุดเอี๊ยมช่างสีน้ำเงินเข้ม ถือประแจคอห่านและกล่องอะไหล่ท่อ PVC',
    allowedAppearFloors: [0, 1, 2],
    allowedDestFloors: [0, 2, 3],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'ช่างประปาที่ถูกเรียกมาซ่อมท่อแตกชั้นล่างและช่วยเช็คแผงไฟ',
        riskRating: 'ต่ำ',
        normalBehavior: 'ถือใบงานซ่อมด่วนและประแจคอม้าแท้',
        suspiciousBehavior: 'รองเท้าเปื้อนน้ำแฉะคล้ายคนเพิ่งลุยน้ำท่วม',
        hiddenTraits: ['ใบแจ้งซ่อมท่อประปาจริง', 'ช่วยเช็คระบบไฟ (+8 พลังงาน)'],
        publicStatementTemplate:
          'โอ้โห น้ำตรงท่อเมนชั้น 2 พุ่งอย่างกับน้ำพุ! ขอผมรีบขึ้นไปปิดวาล์วชั้น {targetFloor} ก่อนตึกจมน้ำที!',
        clues: [
          {
            title: 'ใบสั่งซ่อมบำรุงฉุกเฉินจากล็อบบี้',
            description:
              'มีใบแจ้งงานซ่อมท่อประปารั่วเวลา 01:40 น. พร้อมตราประทับแผนกช่างและหมายเลขทะเบียนบริษัทรับเหมา',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'มีเหตุท่อน้ำแตกและเรียกช่างประปาจริง',
          },
          {
            title: 'ตรวจสอบหยดน้ำและอุปกรณ์ช่าง',
            description:
              'น้ำที่รองเท้าคือน้ำประปาใสมีกลิ่นคลอรีนปกติ กล่องอุปกรณ์มีเทปพันเกลียวและวาล์วทองเหลืองใหม่เอี่ยม',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'อุปกรณ์ซ่อมแซมและน้ำประปาปกติ',
          },
        ],
        questionResponses: [
          'ทำไมตัวเปียกนิดหน่อยครับ? -> "ท่อประปาตรงบันไดชั้น 1 เพิ่งแตกไปหยกๆ นี่ไง! ดีนะปิดวาล์วทัน"',
          'ระบบชั้นใต้ดินเป็นไงบ้างช่าง? -> "ท่อ B1 เก่ากึกเลย มีรอยเคาะท่อดังแปลกๆ ด้วย ผมเลยรีบขึ้นมา!"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -8,
        energyBonusOnAdmit: +8,
        cabinTrait: 'ENGINEER',
        admitLogText: 'ช่างประปาช่วยขันน็อตแผงฟิวส์เสริมให้ลิฟต์เดินเรียบขึ้น! พลังงาน +8!',
        rejectLogText: 'คุณทิ้งช่างซ่อมท่อไว้นอกลิฟต์ น้ำรั่วซึมอาจสร้างความเสียหายต่อปล่องลิฟต์',
      },
    ],
  },
  {
    templateId: 'photographer',
    namePool: ['คุณวิน', 'คุณพลอย'],
    identifier: 'ช่างภาพสถาปัตยกรรม',
    personality: 'ช่างสังเกต รอบคอบ ชอบถ่ายรายละเอียดความผิดเพี้ยนของแสงเงา',
    publicIdentity: 'ช่างภาพอิสระที่ได้รับอนุญาตมาถ่ายภาพอาคารยุค 1974',
    characterRole: 'ORDINARY_NPC',
    unlockedAfterFirstClear: true,
    portraitVariant: 'photographer',
    visualDescription:
      'คนหนุ่มในเสื้อกั๊กช่างภาพหลายกระเป๋า คล้องกล้อง DSLR ติดแฟลชใหญ่และสะพายขาตั้งกล้อง',
    allowedAppearFloors: [1, 3, 4],
    allowedDestFloors: [1, 4, 5],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'ช่างภาพนิตยสารสถาปัตยกรรมที่ขออนุญาตถ่ายตึกช่วงปลอดคน',
        riskRating: 'ต่ำ',
        normalBehavior: 'เช็คไฟล์รูปในจอหลังกล้องและแสดงหนังสือขออนุญาต',
        suspiciousBehavior: 'แฟลชกล้องลั่นเองเป็นระยะในที่มืด',
        hiddenTraits: ['หนังสืออนุญาตถ่ายภาพแท้', 'ภาพถ่ายเงาในกระจกช่วยเตือนภัย'],
        publicStatementTemplate:
          'คืนนี้แสงในโถงโรงแรมคลาสสิกมากครับ ขออนุญาตขึ้นไปเก็บภาพโถงชั้น {targetFloor} ก่อนตีสี่นะครับ',
        clues: [
          {
            title: 'หนังสืออนุญาตถ่ายทำจากผู้ดูแลตึก',
            description:
              'เอกสารลงนามอนุญาตให้บันทึกภาพสถาปัตยกรรมช่วง 01:00–04:00 น. พร้อมรหัสผู้ติดต่อถูกต้อง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ได้รับอนุญาตเข้าพื้นที่อย่างถูกต้อง',
          },
          {
            title: 'ไฟล์ภาพถ่ายมุมทางเดิน',
            description:
              'จอหลังกล้องแสดงภาพถ่ายโถงทางเดินคมชัด กล้องและตัวช่างภาพมีเงาสะท้อนปกติในกระจก',
            isSuspicious: false,
            source: 'กล้องวงจรปิด',
            confidence: 'ปานกลาง',
            linkedFact: 'ตัวตนและอุปกรณ์เป็นของจริง',
          },
        ],
        questionResponses: [
          'ทำไมมาถ่ายรูปตอนตีสองครับ? -> "กลางวันมีแขกเดินพลุกพล่านครับ เลยขออนุญาตถ่ายตอนดึก แต่เมื่อกี้ถ่ายกระจกชั้นล่างแล้วเงาในรูปมันขยับช้ากว่าตัวจริงแฮะ..."',
          'รูปที่ถ่ายมาแปลกยังไง? -> "เห็นคราบเขม่าตรงห้อง 305 ชัดเลยครับ เหมือนเคยมีไฟไหม้ใหญ่"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -8,
        admitLogText: 'ช่างภาพช่วยยิงแฟลชส่องสำรวจมุมอับในลิฟต์ทำให้ทัศนวิสัยปลอดภัยขึ้น (+5 ความปลอดภัย)',
        rejectLogText: 'คุณปฏิเสธแขกที่มีหนังสืออนุญาตถูกต้อง ทำให้เกิดปัญหาการประสานงาน',
      },
    ],
  },

  // === V0.5 EXPANDED ORDINARY MIXED NPCs (12 TEMPLATES — GOOD / FUNNY / GOSSIPY / SHADY / CHAOTIC) ===
  {
    templateId: 'night_chef',
    namePool: ['เชฟป้อม', 'เชฟบอย'],
    identifier: 'เชฟครัวดึกถือหม้อซุป',
    personality: 'ขี้บ่นเรื่องออร์เดอร์รอบดึก แต่ใจดีชอบแจกข้าวกล่องให้พนักงาน',
    publicIdentity: 'กุ๊กกะดึกจากโรงอาหารพนักงานชั้นล่าง',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'night_chef',
    visualDescription:
      'ชายร่างล่ำสวมผ้าโพกหัวเชฟสีกรมท่า ผ้ากันเปื้อนเปรอะซอส ถือหม้อสเตนเลสและกระบวยขนาดใหญ่',
    allowedAppearFloors: [1, 2],
    allowedDestFloors: [0, 3, 4],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'กุ๊กเวรดึกตัวจริงที่ต้มข้าวต้มกุ้งไปฝาก รปภ.',
        riskRating: 'ต่ำ',
        normalBehavior: 'กลิ่นกระเทียมเจียวและพริกไทยหอมฉุย',
        suspiciousBehavior: 'ถือกระบวยเหล็กใบใหญ่ท่าทางเหนื่อยล้า',
        hiddenTraits: ['แบ่งข้าวต้มอุ่นๆ (+6 พลังงาน)', 'รหัสครัวล่างถูกต้อง'],
        publicStatementTemplate:
          'ตีสองแล้วหิวจังไอ้น้อง! ลุงต้มข้าวต้มกุ้งเสร็จจะเอาไปส่งชั้น {targetFloor} แบ่งให้ถ้วยนึงด้วยเอาไหม?',
        clues: [
          {
            title: 'ใบเบิกวัตถุดิบโรงอาหารพนักงาน',
            description:
              'ทะเบียนครัวพนักงานลงเวลาเข้ากะ 00:00 น. และหม้อสเตนเลสอุ่น +80°C ส่งกลิ่นข้าวต้มแท้',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'อาหารและพนักงานมีตัวตนจริง',
          },
          {
            title: 'สัญญาณชีพปกติ',
            description: 'อุณหภูมิร่างกาย 36.8°C ชีพจรปกติ ไม่มีวัตถุมีคมซุกซ่อน',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ไม่พบอาวุธหรือความผิดปกติ',
          },
        ],
        questionResponses: [
          'ข้าวต้มกลิ่นหอมจังครับ -> "จัดเต็มกุ้งสดๆ เลย! รับลุงขึ้นลิฟต์เดี๋ยวตักใส่ถ้วยกระดาษให้เติมพลัง!"',
          'ข้างนอกเงียบไหมครับ? -> "เงียบวังเวงเชียว เห็นคนชุดกันฝนเดินวนบันไดชั้น 2 ด้วยนะ"',
        ],
        admitSafetyEffect: +3,
        rejectSafetyEffect: -8,
        energyBonusOnAdmit: +6,
        admitLogText: 'เชฟป้อมแบ่งข้าวต้มร้อนๆ ให้คุณทานรองท้อง พลังงาน +6!',
        rejectLogText: 'คุณปฏิเสธกุ๊กประจำกะดึก อดได้มื้อดึกและเสียคะแนนประสานงาน',
      },
      {
        isDangerous: true,
        trueIdentity: 'ผู้บุกรุกถือมีดอีโต้สวมชุดกุ๊กโรงอาหาร',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'SOLO_KILLER',
        normalBehavior: 'ทำท่ายิ้มและชวนคุยเรื่องอาหารรอบดึก',
        suspiciousBehavior: 'ในหม้อมีแต่ผ้าขี้ริ้วเปื้อนเลือดกับมีดอีโต้ขึ้นสนิม',
        hiddenTraits: ['ไม่มีชื่อในเวรกุ๊ก', 'ซ่อนมีดอีโต้ในหม้อซุป'],
        publicStatementTemplate:
          'เปิดประตูหน่อย... ในหม้อนี้มี "วัตถุดิบสดใหม่" ต้องรีบขึ้นไปจัดการที่ชั้น {targetFloor}...',
        clues: [
          {
            title: 'สแกนโลหะในหม้อซุป',
            description:
              'เครื่องสแกนตรวจพบมีดอีโต้ยาว 10 นิ้วและคราบเลือดสดในหม้อเย็นเฉียบ ไม่มีกลิ่นอาหารเลย!',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ซ่อนอาวุธร้ายแรงในภาชนะ',
          },
          {
            title: 'ตารางเวรโรงอาหารพนักงาน',
            description: 'เชฟป้อมตัวจริงเข้ากะพักเบรกอยู่ที่ชั้น 1 แล้ว ไม่ได้เดินเรียกลิฟต์อยู่ชั้นนี้',
            isSuspicious: true,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ผู้แอบอ้างสวมรอยพนักงาน',
          },
        ],
        questionResponses: [
          'ทำไมหม้อดูหนักและเย็นจังครับ? -> "ก้อนเนื้อสดๆ เพิ่งชำแหละน่ะ... อยากลงไปนอนในหม้อไหม?"',
          'รหัสเวรคืออะไร? -> [เงื้อกระบวยเหล็กจ้องหน้าคุณไม่กะพริบ]',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +10,
        admitLogText: 'คนร้ายสวมชุดเชฟลอบพกมีดเข้ามาในห้องโดยสาร! หากอยู่ร่วมกับแขกอื่นอาจเกิดอันตรายถึงชีวิต!',
        rejectLogText: 'คุณปิดประตูสกัดคนร้ายได้ทันท่วงที เสียงมีดกระแทกบานเหล็กดังเคร้ง!',
      },
    ],
  },
  {
    templateId: 'private_eye',
    namePool: ['นักสืบเอก', 'สารวัตรเก่าธนา'],
    identifier: 'นักสืบเอกชนตกอับ',
    personality: 'ช่างซักไซ้ ชอบจดบันทึกทุกอย่างลงสมุดโน้ตหนังเก่าๆ',
    publicIdentity: 'นักสืบอิสระที่เข้ามาพักตามแกะรอยคดีคนหาย',
    characterRole: 'ORDINARY_NPC',
    testimonyEvidenceId: 'npc_memo_detective_notes',
    portraitVariant: 'private_eye',
    visualDescription:
      'ชายวัยกลางคนในหมวกเฟโดร่าและเสื้อเทรนช์โค้ทสีน้ำตาลเก่า มือจดยิกๆ ลงสมุดโน้ต',
    allowedAppearFloors: [1, 2, 4],
    allowedDestFloors: [2, 3, 4],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'นักสืบเอกชนที่แขกจ้างมาสืบคดีโรงแรมอย่างถูกกฎหมาย',
        riskRating: 'ต่ำ',
        normalBehavior: 'แอบจดทะเบียนเลขห้องและแชร์คำใบ้ฆาตกรซ่อนตัว',
        suspiciousBehavior: 'ถามข้อมูลแขกคนอื่นเหมือนคนสอดแนม',
        hiddenTraits: ['แขกห้องพักถูกต้อง', 'มีบันทึกคำเตือนเรื่องฆาตกรในลิฟต์'],
        publicStatementTemplate:
          'ชู่ว... เบาเสียงหน่อยเจ้าหนุ่ม ลุงสะกดรอยแขกต้องสงสัยอยู่ ขอขึ้นห้อง {roomNumber} ชั้น {targetFloor} แป๊บเดียว!',
        clues: [
          {
            title: 'ใบอนุญาตนักสืบเอกชนและคีย์การ์ด',
            description:
              'ลงทะเบียนเข้าพักห้อง {roomNumber} จริง และมีบัตรประจำตัวผู้ประกอบวิชาชีพนักสืบถูกต้อง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'แขกถูกต้องตามระบบโรงแรม',
          },
          {
            title: 'สมุดจดพฤติกรรมแขกในโรงแรม',
            description:
              'จดเตือนไว้ว่า: "ฆาตกรตัวจริงมักเล็งผู้โดยสารที่ไร้คนคุ้มกันในลิฟต์ หากมี รปภ. หรืออาสาอยู่ด้วยจะปลอดภัย"',
            isSuspicious: false,
            source: 'คำให้การพาดพิง',
            confidence: 'สูง',
            linkedFact: 'ข้อมูลช่วยประเมินภัยในห้องโดยสาร',
          },
        ],
        questionResponses: [
          'คุณมาสืบอะไรในโรงแรมครับ? -> "คดีคนหายหลายรายน่ะสิ! เก็บใบคำให้การของลุงไว้ในแฟ้มได้เลย"',
          'มีคำแนะนำไหมครับ? -> "อย่ารับคนอันตรายขึ้นลิฟต์พร้อมเหยื่อคนอื่นถ้าไม่มี รปภ. คุ้มกันนะไอ้หนู!"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -8,
        admitLogText: 'นักสืบเอกชนแชร์ข้อสังเกตเรื่องความปลอดภัยระหว่างทาง (+5 ความปลอดภัย)',
        rejectLogText: 'คุณปฏิเสธแขกที่มีบัตรห้องพักถูกต้อง เสียคะแนนบริการโรงแรม',
      },
    ],
  },
  {
    templateId: 'drunk_vip',
    namePool: ['เสี่ยโต้ง', 'คุณเบียร์'],
    identifier: 'แขกขี้เมา VIP',
    personality: 'เสียงดังโวยวาย เมากรึ่ม พูดลิ้นพันกันแต่ใจป้ำแจกทิปหนัก',
    publicIdentity: 'แขกกระเป๋าหนักที่เพิ่งเมาเดินโซเซขึ้นมาจากเลานจ์',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'drunk_vip',
    visualDescription:
      'ชายในสูทแบรนด์เนมที่หลุดลุ่ย เนคไทเบี้ยว หิ้วขวดวิสกี้สีเขียวและร้องเพลงอ้อแอ้',
    allowedAppearFloors: [1, 2],
    allowedDestFloors: [4, 5],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'แขก VIP ขี้เมาที่สร้างความวุ่นวายระหว่างเดินทางแต่ให้ทิปสูงเมื่อส่งถึง',
        riskRating: 'ปานกลาง',
        cabinChaos: 'TROUBLEMAKER',
        normalBehavior: 'โวยวายกดปุ่มลิฟต์เล่นและเล่ามุกตลกฝืดๆ',
        suspiciousBehavior: 'ส่งเสียงเอะอะทำให้ผู้โดยสารอื่นแตกตื่น (-4 ความปลอดภัยระหว่างทาง)',
        hiddenTraits: ['ตัวป่วนห้องโดยสาร', 'ให้ทิปพลังงาน +10 เมื่อส่งถึงชั้น!'],
        publicStatementTemplate:
          'เอิ๊ก... น้องชาย! พาเสี่ยขึ้นไปห้อง {roomNumber} ชั้น {targetFloor} หน่อย เดี๋ยวถึงแล้วให้ทิปค่ากาแฟหนักๆ เลย!',
        clues: [
          {
            title: 'การ์ด VIP ห้องเพนท์เฮาส์',
            description:
              'ระบบตรวจพบสิทธิ์ VIP ห้อง {roomNumber} จริง แต่ระดับแอลกอฮอล์สูงอาจก่อความวุ่นวายในลิฟต์ได้',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'เป็นแขกจริงแต่เป็นตัวป่วนระหว่างโดยสาร',
          },
          {
            title: 'สัญญาณชีพอุ่นปกติ',
            description: 'ตัวอุ่นมีกลิ่นวิสกี้แท้จากบาร์โรงแรม ไม่มีอาวุธอันตรายใดๆ',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'มนุษย์ธรรมดาที่เมาสุรา',
          },
        ],
        questionResponses: [
          'ไหวมั้ยครับคุณลูกค้า? -> "ไหวเซ่! แค่เผลอกดปุ่มลิฟต์เล่นนิดหน่อยเอง เอิ๊ก..."',
          'จะไปห้องไหนนะครับ? -> "ห้อง {roomNumber} ชั้น {targetFloor} ไงเล่า! รีบส่งที เดี๋ยวเสี่ยทิปให้เต็มๆ"',
        ],
        admitSafetyEffect: 0,
        rejectSafetyEffect: -10,
        energyBonusOnDeliver: +10,
        cabinTrait: 'VIP',
        admitLogText: 'แขกขี้เมาโซเซเข้าลิฟต์ พูดจาวุ่นวายแต่ถือคีย์การ์ดถูกต้อง (ส่งถึงจะได้พลังงาน +10)',
        rejectLogText: 'คุณปฏิเสธแขก VIP ขี้เมา ฝ่ายบริหารหักคะแนนฐานละเลยแขกห้องสวีท (-10 ความปลอดภัย)',
      },
    ],
  },
  {
    templateId: 'funeral_photo',
    namePool: ['ช่างภาพมืด', 'คุณกฤต'],
    identifier: 'ช่างภาพงานศพชุดดำ',
    personality: 'พูดน้อย สีหน้าเรียบเฉย ชอบขอถ่ายภาพมุมมืดในโรงแรม',
    publicIdentity: 'ช่างภาพฟรีแลนซ์รับถ่ายงานพิธีที่พักชั่วคราว',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'funeral_photo',
    visualDescription:
      'ชายผิวซีดในชุดสูทสีดำสนิท คล้องกล้องฟิล์มโบราณมีหลอดแฟลชขนาดใหญ่',
    allowedAppearFloors: [0, 1, 3],
    allowedDestFloors: [1, 3, 4],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'ช่างภาพงานพิธีที่บังเอิญมาพักหลังเลิกงานดึก',
        riskRating: 'ต่ำ',
        normalBehavior: 'เช็ดเลนส์กล้องอย่างทะนุถนอมและแสดงคีย์การ์ด',
        suspiciousBehavior: 'ใส่ชุดดำล้วนตอนตีสองจนชวนขนลุก',
        hiddenTraits: ['คีย์การ์ดจริง', 'กล้องฟิล์มธรรมดา'],
        publicStatementTemplate:
          'ขอโทษที่แต่งชุดดำล้วนครับ เพิ่งเสร็จงานเก็บภาพพิธีดึก ขอขึ้นห้อง {roomNumber} ชั้น {targetFloor} นะครับ',
        clues: [
          {
            title: 'ใบเสร็จเช็คอินและนามบัตรช่างภาพ',
            description: 'ลงชื่อห้อง {roomNumber} ถูกต้อง กล้องเป็นกล้องฟิล์มมีเดียฟิล์มจริง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'แขกจริงที่มีอาชีพถ่ายภาพพิธีการ',
          },
          {
            title: 'เงาในกระจกและสัญญาณชีพ',
            description: 'มีเงาสะท้อนปกติ อุณหภูมิร่างกาย 36.4°C',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'สัญญาณชีพมนุษย์ปกติ',
          },
        ],
        questionResponses: [
          'ทำไมแต่งชุดดำล้วนครับ? -> "เพิ่งเก็บงานพิธีศพเสร็จดึกครับ ยังไม่ได้อาบน้ำเลย"',
          'ช่วยถ่ายรูปมุมมืดตรงประตูให้หน่อยสิ -> "ได้เลยครับ ไม่มีเงาอะไรนะ ปกติดี"',
        ],
        admitSafetyEffect: +4,
        rejectSafetyEffect: -8,
        admitLogText: 'ช่างภาพชุดดำก้าวเข้าลิฟต์อย่างเงียบเชียบและสุภาพ (+4 ความปลอดภัย)',
        rejectLogText: 'คุณตัดสินจากรูปลักษณ์ภายนอกแล้วปฏิเสธแขกจริง (-8 ความปลอดภัย)',
      },
      {
        isDangerous: true,
        trueIdentity: 'ผีหัวขาดสะพายกล้องอาถรรพ์จากอุโมงค์เก่า',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'BOSS_GHOST',
        normalBehavior: 'ยืนนิ่งไม่หายใจ จ้องเลนส์กล้องมาที่ลิฟต์',
        suspiciousBehavior: 'แฟลชกล้องกระพริบเป็นสีเลือดและภาพถ่ายไม่มีตัวเขาอยู่ในเฟรม',
        hiddenTraits: ['ผีบอสคุกคามทั้งลิฟต์', 'ไร้เงาสะท้อน'],
        publicStatementTemplate:
          'ยิ้มหน่อยสิ... ให้ผมถ่ายรูปทุกคนในลิฟต์ก่อนขึ้นชั้น {targetFloor} นะ...',
        clues: [
          {
            title: 'ภาพสแกนและแฟลชสีแดงคล้ำ',
            description:
              'กล้องในมือไม่มีฟิล์ม แต่เมื่อแสงแฟลชวาบขึ้นกลับมีเสียงคนกรีดร้องและไม่พบสัญญาณชีพ!',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'วิญญาณอาฆาตระดับอันตรายสูง',
          },
          {
            title: 'ทะเบียนแขกห้อง {roomNumber}',
            description: 'ห้อง {roomNumber} ไม่มีชื่อบุคคลนี้เข้าพัก และภาพ CCTV ทางเดินไม่ปรากฏเงาของเขา!',
            isSuspicious: true,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'ไม่มีตัวตนในระบบโรงแรมและไร้เงา',
          },
        ],
        questionResponses: [
          'ขอเช็คไฟล์ภาพหน่อยครับ -> "ในกล้องมีแต่รูปคนที่ตายในลิฟต์นี้ทั้งนั้นเลย..."',
          'คุณพักห้องไหน? -> [คอพับลง 45 องศา เสียงชัตเตอร์ลั่นถี่จนแสบตา!]',
        ],
        admitSafetyEffect: -30,
        rejectSafetyEffect: +10,
        admitLogText: 'แฟลชอาถรรพ์ระเบิดแสงสีชาดในลิฟต์! ทุกคนในห้องโดยสารตกอยู่ในอันตรายวิกฤต!',
        rejectLogText: 'คุณกดปิดประตูสกัดวิญญาณช่างภาพได้เฉียดฉิว แสงแฟลชดับวูบนอกบานเหล็ก',
      },
    ],
  },
  {
    templateId: 'street_vendor',
    namePool: ['เจ๊หมวย', 'ป้าติ๋ม'],
    identifier: 'แม่ค้ารถเข็นกะดึก',
    personality: 'คุยเก่ง เสียงใส ชอบเมาท์เรื่องแขกหน้าล็อบบี้และใจดีแจกของกิน',
    publicIdentity: 'แม่ค้าโต้รุ่งหน้าโรงแรมที่แอบเอาข้าวเหนียวหมูปิ้งขึ้นมาส่งลูกค้า',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'street_vendor',
    visualDescription:
      'หญิงวัยกลางคนใส่หมวกแก๊ปกันแดดและผ้ากันเปื้อนสีส้ม ถือถาดโฟมห่อขนมและนมถั่วเหลืองอุ่น',
    allowedAppearFloors: [1, 2],
    allowedDestFloors: [2, 3, 4],
    weight: 10,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'แม่ค้าหน้าโรงแรมตัวจริงที่มาส่งหมูปิ้งรอบดึกให้แม่บ้าน',
        riskRating: 'ต่ำ',
        normalBehavior: 'หัวเราะอารมณ์ดีและบ่นเรื่องทางเดินแอร์เย็นเกินไป',
        suspiciousBehavior: 'ถือถุงพลาสติกใบใหญ่และเดินบ่นคนเดียวเรื่องค่าไฟแพง',
        hiddenTraits: ['ขนมและน้ำเต้าหู้อุ่น (+8 พลังงาน)', 'รู้จักพนักงานกะดึกทุกคน'],
        publicStatementTemplate:
          'พ่อหนุ่ม! ป้าเอาหมูปิ้งกับน้ำเต้าหู้มาส่งให้ห้อง {roomNumber} ชั้น {targetFloor} หิวไหมลูกป้าให้ฟรีไม้นึง!',
        clues: [
          {
            title: 'สมุดแลกบัตรผู้มาติดต่อหน้าป้อม รปภ.',
            description:
              'รปภ. ประตูหน้าลงชื่อ "เจ๊หมวย/ป้าติ๋ม" ออกบัตร Visitor ชั่วคราวส่งอาหารเวลา 02:10 น. ถูกต้อง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'ผ่านจุดตรวจ รปภ. หน้าอาคารจริง',
          },
          {
            title: 'ความร้อนและกลิ่นหมูปิ้งแท้',
            description: 'ถุงอาหารอุ่น +65°C ส่งกลิ่นถ่านย่างหอมอบอวล ร่างกายปกติสมบูรณ์',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'อาหารปรุงสุกใหม่และมนุษย์ปกติ',
          },
        ],
        questionResponses: [
          'ตีสองยังมีคนกินหมูปิ้งอีกเหรอครับป้า? -> "โอ๊ย พนักงานกะดึกหิวโซกันทุกคนแหละลูก เอาสักแก้วไหมน้ำเต้าหู้ร้อนๆ!"',
          'เจอใครแปลกๆ หน้าตึกไหม? -> "เห็นคนใส่หมวกแก๊ปด้อมๆ มองๆ กระเป๋าคนอื่นแถวชั้น 1 ระวังพวกล้วงกระเป๋าด้วยนะ"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -6,
        energyBonusOnAdmit: +8,
        admitLogText: 'แม่ค้ารถเข็นยื่นหมูปิ้งกับน้ำเต้าหู้อุ่นให้คุณ! พลังงาน +8 ความปลอดภัย +5!',
        rejectLogText: 'คุณปฏิเสธแม่ค้าที่มีบัตร Visitor ถูกต้อง อดของกินแถมพนักงานชั้นบนหิวต่อไป',
      },
    ],
  },
  {
    templateId: 'pickpocket',
    namePool: ['ไอ้จืด', 'นายต้นแฝง'],
    identifier: 'ชายลุกลี้ลุกลนริมประตู',
    personality: 'สายตาวอกแวก มือซุกกระเป๋าเสื้อตลอดเวลา พูดจาขอโดยสารฟรี',
    publicIdentity: 'แขกที่อ้างว่าทำคีย์การ์ดหล่นและขอลิฟต์ขึ้นไปหาเพื่อน',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'pickpocket',
    visualDescription:
      'ชายหนุ่มสวมหมวกไหมพรมสีเทา ผ้าพันคอสูงปิดคาง ตากลอกไปมาจ้องกระเป๋าคนอื่น',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [1, 4, 5],
    weight: 9,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'มิจฉาชีพล้วงกระเป๋าที่แฝงตัวเข้ามาก่อเหตุขโมยของและตัดไฟแผงลิฟต์',
        riskRating: 'สูง',
        cabinChaos: 'THIEF',
        normalBehavior: 'แสร้งทำเป็นขี้หนาวและยืนเบียดชิดผู้โดยสารอื่น',
        suspiciousBehavior: 'ซ่อนคีมตัดและคีย์การ์ดหลายใบที่ขโมยมาจากแขก',
        hiddenTraits: ['โจรล้วงกระเป๋า (-5 พลังงาน / -6 ความปลอดภัยต่อเที่ยว)', 'ไม่มีชื่อในทะเบียน'],
        publicStatementTemplate:
          'เปิดให้ขึ้นหน่อยเพื่อน หนาวจะตายอยู่แล้ว ขอขึ้นไปหาเพื่อนที่ชั้น {targetFloor} เดี๋ยวลง!',
        clues: [
          {
            title: 'ตรวจพบคีย์การ์ดซ้ำหลายใบในกระเป๋าเสื้อ',
            description:
              'เครื่องสแกนจับสัญญาณ RFID คีย์การ์ดถึง 4 ใบต่างห้องซุกอยู่ในกระเป๋าเสื้อแจ็กเก็ต ทั้งที่เจ้าตัวอ้างว่าทำบัตรหาย!',
            isSuspicious: true,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ครอบครองทรัพย์สินต้องสงสัยของแขกหลายราย',
          },
          {
            title: 'ภาพกล้องวงจรปิดล็อบบี้',
            description:
              'กล้องจับภาพเขาก้มล้วงกระเป๋าแขกที่นั่งหลับหน้าล็อบบี้ก่อนวิ่งหนีเข้าโถงลิฟต์!',
            isSuspicious: true,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'มีพฤติกรรมลักทรัพย์ในโรงแรม',
          },
        ],
        questionResponses: [
          'เพื่อนคุณพักห้องไหนครับ? -> "เอ่อ... ห้อง 402... ไม่ใช่สิ 405! ถามมากจริงเปิดสักที!"',
          'ทำไมกระเป๋าเสื้อมีบัตรหลายใบ? -> [รีบกุมกระเป๋าเสื้อแน่นและถอยหลบมุมกล้อง]',
        ],
        admitSafetyEffect: -15,
        rejectSafetyEffect: +8,
        admitLogText: 'โจรล้วงกระเป๋าแทรกตัวเข้ามาในลิฟต์! ระวังถูกขโมยพลังงานและทรัพย์สินระหว่างเดินทาง!',
        rejectLogText: 'คุณจับพิรุธมิจฉาชีพได้ทันและปิดประตูล็อคใส่หน้า รปภ. ตามรวบตัวได้สำเร็จ (+8 ความปลอดภัย)',
      },
      {
        isDangerous: false,
        trueIdentity: 'แขกขี้ลืมตัวจริงที่ทำกระเป๋าสตางค์หล่นแถวบันได',
        riskRating: 'ต่ำ',
        normalBehavior: 'ตื่นเต้นและพยายามอธิบายเลขห้องตัวเองชัดเจน',
        suspiciousBehavior: 'แต่งตัวมิดชิดและดูลนลานเพราะกลัวของหาย',
        hiddenTraits: ['คีย์การ์ดจริงตรงตัว', 'ลนลานเพราะทำมือถือตก'],
        publicStatementTemplate:
          'พี่ครับ! ผมลนลานหาโทรศัพท์ตั้งนาน เพิ่งเจอใต้โซฟา ขอขึ้นห้อง {roomNumber} ชั้น {targetFloor} หน่อยครับ',
        clues: [
          {
            title: 'ทะเบียนห้องพักถูกต้อง',
            description: 'มีชื่อเช็คอินห้อง {roomNumber} และบัตรประชาชนตรงกัน 100%',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'เป็นแขกผู้เข้าพักจริง',
          },
          {
            title: 'ไม่มีวัตถุต้องสงสัย',
            description: 'พบเพียงสมาร์ทโฟนและคีย์การ์ดใบเดียว ชีพจรเร็วเล็กน้อยเพราะวิ่งหาของ',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ไม่ใช่มิจฉาชีพ',
          },
        ],
        questionResponses: [
          'ทำไมดูลุกลี้ลุกลนจัง? -> "นึกว่าทำมือถือหายครับพี่ นี่บัตรห้อง {roomNumber} ของผมเอง"',
          'โอเคครับ เชิญตรวจ -> "ขอบคุณมากครับพี่คนขับ!"',
        ],
        admitSafetyEffect: +3,
        rejectSafetyEffect: -8,
        admitLogText: 'แขกขี้ลืมถอนหายใจโล่งอกเมื่อขึ้นลิฟต์มาได้อย่างปลอดภัย',
        rejectLogText: 'คุณเข้าใจผิดคิดว่าแขกจริงเป็นโจร ทำให้เกิดข้อร้องเรียน (-8 ความปลอดภัย)',
      },
    ],
  },
  {
    templateId: 'volunteer_cop',
    namePool: ['อาสาวิชัย', 'ดาบมานพ'],
    identifier: 'อาสาสมัครสายตรวจกะดึก',
    personality: 'เสียงเข้ม หนักแน่น พร้อมช่วยสอดส่องความเรียบร้อยในลิฟต์',
    publicIdentity: 'เจ้าหน้าที่สายตรวจอาสาที่เข้ามารับแจ้งเหตุตรวจตราตึกเก่า',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'volunteer_cop',
    visualDescription:
      'ชายวัยกลางคนสวมเสื้อกั๊กสะท้อนแสงและหมวกสายตรวจ ถือไฟฉายยุทธวิธีและวิทยุคลื่นราชการ',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [2, 4, 5],
    weight: 8,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'สายตรวจอาสาสมัครที่ช่วยคุ้มครองผู้โดยสารในห้องลิฟต์ (PROTECTOR)',
        riskRating: 'ต่ำ',
        cabinTrait: 'PROTECTOR',
        normalBehavior: 'สอดส่องสายตามองผู้โดยสารอื่นตลอดเวลาอย่างมืออาชีพ',
        suspiciousBehavior: 'เสียงดังเฉียบขาดเหมือนจับผิดคนร้าย',
        hiddenTraits: ['เกราะคุ้มกันในลิฟต์ (PROTECTOR)', 'ป้องกันฆาตกรและผีทำร้ายแขก'],
        publicStatementTemplate:
          'สวัสดีน้อง! พี่ได้รับแจ้งให้ขึ้นมาตรวจความเรียบร้อยชั้น {targetFloor} ถ้ามีผู้ต้องสงสัยในลิฟต์ เดี๋ยวพี่ช่วยคุมให้เอง!',
        clues: [
          {
            title: 'สมุดลงชื่อสายตรวจอาสาหน้าโรงแรม',
            description: 'ลงนามตรวจพื้นที่เขตน็อคเทิร์นรอบตีสองถูกต้อง พร้อมวิทยุสื่อสารจริง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'เจ้าหน้าที่สายตรวจตัวจริง',
          },
          {
            title: 'อุปกรณ์สายตรวจมาตรฐาน',
            description: 'มีไฟฉาย กุญแจมือ และนกหวีด สัญญาณชีพแข็งแรงปกติ',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ตัวตนถูกต้อง 100%',
          },
        ],
        questionResponses: [
          'พี่อยู่ช่วยในลิฟต์ได้ไหมครับ? -> "ได้เลย! ตราบใดที่พี่อยู่ในห้องโดยสาร ไม่มีโจรหรือผีหน้าไหนทำร้ายแขกได้!"',
          'ข้างนอกมีคนน่าสงสัยไหม? -> "จับตาดูพวกแอบอ้างถือของมีคมไว้ให้ดีล่ะ"',
        ],
        admitSafetyEffect: +10,
        rejectSafetyEffect: -12,
        admitLogText: 'สายตรวจอาสาเข้าประจำการในห้องโดยสาร (+10 ความปลอดภัย และคุ้มครองแขกทุกคนจากภัยคุกคาม!)',
        rejectLogText: 'คุณปฏิเสธเจ้าหน้าที่คุ้มกันความปลอดภัย ทำลายโอกาสป้องกันภัยในลิฟต์ (-12 ความปลอดภัย)',
      },
    ],
  },
  {
    templateId: 'tarot_reader',
    namePool: ['แม่หมอลิลลี่', 'หมอดูเรย์'],
    identifier: 'หมอดูไพ่ทาโรต์ใต้ผ้าคลุม',
    personality: 'พูดเป็นปริศนา ชวนขนลุกนิดๆ แต่คำทำนายมักแม่นอย่างน่าประหลาด',
    publicIdentity: 'นักพยากรณ์อิสระที่เช่าห้องจัดไพ่ดูดวงออนไลน์รอบดึก',
    characterRole: 'ORDINARY_NPC',
    lootEvidenceId: 'npc_memo_tarot_omen',
    portraitVariant: 'tarot_reader',
    visualDescription:
      'หญิงสาวในผ้าคลุมสีครามเข้ม ประดับจี้ทองบนหน้าผาก มือสับสำรับไพ่ทาโรต์สีทองหม่น',
    allowedAppearFloors: [1, 2, 4],
    allowedDestFloors: [2, 3, 4],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'หมอดูไพ่ทาโรต์สายไลฟ์สดที่ช่วยสแกนลางร้ายให้คนขับลิฟต์',
        riskRating: 'ต่ำ',
        normalBehavior: 'พลิกไพ่โชว์คำเตือนและยิ้มอ่อนโยน',
        suspiciousBehavior: 'แต่งตัวลึกลับและพูดเรื่องดวงวิญญาณไม่หยุด',
        hiddenTraits: ['คีย์การ์ดห้องจริง', 'มอบไพ่ทาโรต์บอกลางร้าย'],
        publicStatementTemplate:
          'ไพ่ใบนี้บอกให้ฉันรีบขึ้นไปห้อง {roomNumber} ชั้น {targetFloor} ก่อนตีสาม... แต่เอ๊ะ ลิฟต์นี้มีออร่าคนร้ายปนอยู่ด้วยนะ',
        clues: [
          {
            title: 'การจองห้องพักรายคืน',
            description: 'ตรวจพบการจองห้อง {roomNumber} ตรงตามชื่อจริง และในกระเป๋ามีขาตั้งไฟไลฟ์สด',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'แขกที่พักจริงทำอาชีพไลฟ์สดดูดวง',
          },
          {
            title: 'สัญญาณชีพและเงาสะท้อน',
            description: 'มีเงาสะท้อนคมชัดและอุณหภูมิร่างกายปกติ 36.6°C',
            isSuspicious: false,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'มนุษย์ปกติ 100%',
          },
        ],
        questionResponses: [
          'ไพ่เตือนเรื่องอะไรครับแม่หมอ? -> "รับไพ่ใบนี้เก็บเข้าแฟ้มสิ... ระวังคนซ่อนอาวุธในกล่องหรือหม้อซุป!"',
          'แต่งชุดนี้ไม่ร้อนเหรอครับ? -> "ทำคอนเทนต์ไลฟ์สดน่ะจ้ะ ยอดคนดูตอนตีสองเยอะดี!"',
        ],
        admitSafetyEffect: +4,
        rejectSafetyEffect: -6,
        admitLogText: 'แม่หมอไพ่ทาโรต์ก้าวเข้าลิฟต์อย่างสงบ พร้อมอวยพรให้พ้นภัยอาถรรพ์ (+4 ความปลอดภัย)',
        rejectLogText: 'คุณทิ้งแขกสายมูไว้หน้าประตู เสียคะแนนบริการเล็กน้อย',
      },
    ],
  },
  {
    templateId: 'ghost_dj',
    namePool: ['ดีเจโต้', 'ดีเจมืด'],
    identifier: 'ดีเจรายการผีถือไมค์',
    personality: 'ตื่นเต้นตลอดเวลา พูดจ้อใส่ไมค์ไลฟ์สดทำให้ผู้โดยสารอื่นประสาทเสีย',
    publicIdentity: 'พิธีกรรายการวิทยุเรื่องผีที่แอบมาหาคอนเทนต์ถ่ายคลิป',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'ghost_dj',
    visualDescription:
      'ชายหนุ่มสวมหูฟังครอบหัวสีแดง ถือไมโครโฟนไร้สายและไฟวงแหวนเล็กๆ กำลังไลฟ์เสียง',
    allowedAppearFloors: [1, 2, 3],
    allowedDestFloors: [3, 4, 5],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'ดีเจรายการผีขี้โม้ที่ปั่นป่วนคนอื่นในลิฟต์ด้วยเรื่องเล่าหลอน (-4S) แต่มีบัตรพักจริง',
        riskRating: 'ปานกลาง',
        cabinChaos: 'TROUBLEMAKER',
        normalBehavior: 'บรรยายสดเสียงตื่นเต้นใส่ไมค์ทุกวินาที',
        suspiciousBehavior: 'เล่าเรื่องหลอนเสียงดังลั่นปลุกระดมความกลัวในลิฟต์ (-4 ความปลอดภัยระหว่างทาง)',
        hiddenTraits: ['ตัวป่วนบรรยากาศ (TROUBLEMAKER)', 'จ่ายค่าโปรโมตพลังงาน +5 เมื่อถึงชั้น'],
        publicStatementTemplate:
          'สวัสดีผู้ฟังทุกท่าน! ตอนนี้เราอยู่หน้าลิฟต์อาถรรพ์ชั้นนี้แล้ว เดี๋ยวขึ้นไปท้าพิสูจน์ชั้น {targetFloor} ห้อง {roomNumber} กันต่อ!',
        clues: [
          {
            title: 'บัตรเช็คอินและอุปกรณ์จัดรายการ',
            description: 'มีคีย์การ์ดห้อง {roomNumber} ถูกต้อง แต่กำลังไลฟ์เสียงเล่าเรื่องผีซึ่งสร้างความตื่นตระหนกได้',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'เป็นแขกจริงแต่ชอบสร้างความปั่นป่วน',
          },
          {
            title: 'ตรวจอุปกรณ์บันทึกเสียง',
            description: 'พบแค่ไมโครโฟนและพาวเวอร์แบงก์ ไม่มีสิ่งเหนือธรรมชาติ',
            isSuspicious: false,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'อุปกรณ์ถ่ายทำธรรมดา',
          },
        ],
        questionResponses: [
          'ช่วยลดเสียงหน่อยครับแขกอื่นตกใจหมด -> "โทษทีครับพี่คนขับ ยอดแชร์กำลังพุ่งเลย!"',
          'มีแบตสำรองแบ่งมั้ย? -> "ถึงชั้น {targetFloor} แล้วเดี๋ยวพี่แบ่งพาวเวอร์แบงก์ให้ +5 พลังงานเลย!"',
        ],
        admitSafetyEffect: 0,
        rejectSafetyEffect: -6,
        energyBonusOnDeliver: +5,
        admitLogText: 'ดีเจรายการผีเดินจ้อใส่ไมค์เข้ามาในลิฟต์ อาจทำให้บรรยากาศวุ่นวายระหว่างเดินทาง!',
        rejectLogText: 'คุณปฏิเสธดีเจเสียงดัง แต่เขาเป็นแขกที่เช็คอินถูกต้อง (-6 ความปลอดภัย)',
      },
    ],
  },
  {
    templateId: 'intern_student',
    namePool: ['น้องเฟิร์น', 'น้องปลื้ม'],
    identifier: 'นักศึกษาฝึกงานโรงแรม',
    personality: 'ซุ่มซ่ามหน่อยๆ ขยันจดบันทึกทุกข่าวลือที่รุ่นพี่เล่าให้ฟัง',
    publicIdentity: 'นักศึกษาฝึกงานแผนกเอกสารที่มาช่วยงานกะดึกวันแรก',
    characterRole: 'ORDINARY_NPC',
    testimonyEvidenceId: 'npc_memo_intern_diary',
    portraitVariant: 'intern_student',
    visualDescription:
      'นักศึกษาในสูทฝึกงานตัวหลวม คล้องบัตรพลาสติก Trainee สีเขียว ถือแฟ้มเอกสารและแก้วกาแฟ',
    allowedAppearFloors: [1, 2, 4],
    allowedDestFloors: [1, 3, 4],
    weight: 10,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'นักศึกษาฝึกงานกะดึกที่รู้ข่าวลือห้อง 305 กับชั้น B1 ดีเยี่ยม',
        riskRating: 'ต่ำ',
        normalBehavior: 'ก้มโค้งทักทายอย่างสุภาพและถือสมุดบันทึกฝึกงาน',
        suspiciousBehavior: 'ท่าทางเก้กังและทำกระดาษหล่นเกือบทุกครั้งที่เดิน',
        hiddenTraits: ['บัตร Trainee แท้', 'บันทึกข่าวลือห้อง 305 และชั้น B1'],
        publicStatementTemplate:
          'สวัสดีค่ะพี่! หนูต้องเอาแฟ้มเวรไปส่งห้องธุรการชั้น {targetFloor} พี่อย่าลืมถามหาสมุดข่าวลือจากหนูนะ!',
        clues: [
          {
            title: 'บัตรพนักงานฝึกงานประจำเดือน',
            description: 'บัตร Trainee ออกโดยฝ่ายบุคคลวันนี้จริง และเอกสารในมือเป็นตารางเวรจริง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'นักศึกษาฝึกงานตัวจริง',
          },
          {
            title: 'สมุดจดบันทึกกะแรก',
            description: 'จดเรื่องราวในอดีตของตึก Grand Nocturne ไว้ละเอียดมาก',
            isSuspicious: false,
            source: 'คำให้การพาดพิง',
            confidence: 'สูง',
            linkedFact: 'ให้เบาะแสเรื่องราวของโรงแรม',
          },
        ],
        questionResponses: [
          'ได้ข่าวลืออะไรมาบ้างครับ? -> "รุ่นพี่เล่าเรื่องห้อง 305 ที่โดนโบกปูนทับกับรอยขูดหลังกระจก B1 ค่ะ หนูจดเก็บไว้ให้แล้ว!"',
          'เข้ากะดึกวันแรกเป็นไง? -> "ตื่นเต้นมากค่ะ ขอบคุณพี่คนขับลิฟต์มากๆ เลย!"',
        ],
        admitSafetyEffect: +5,
        rejectSafetyEffect: -8,
        admitLogText: 'นักศึกษาฝึกงานยิ้มขอบคุณอย่างโล่งใจและช่วยลดบรรยากาศวังเวง (+5 ความปลอดภัย)',
        rejectLogText: 'คุณทิ้งนักศึกษาฝึกงานไว้ในทางเดินมืด เสียคะแนนความปลอดภัย (-8)',
      },
    ],
  },
  {
    templateId: 'night_bartender',
    namePool: ['บาร์เทนเดอร์เจ', 'พี่นัท'],
    identifier: 'บาร์เทนเดอร์กะดึกถือเชกเกอร์',
    personality: 'คล่องแคล่ว ช่างสังเกตแขกทุกหน้าที่เดินผ่านล็อบบี้บาร์',
    publicIdentity: 'บาร์เทนเดอร์ประจำล็อบบี้เลานจ์ที่เพิ่งปิดบาร์ตีสอง',
    characterRole: 'ORDINARY_NPC',
    testimonyEvidenceId: 'npc_memo_night_rumor',
    portraitVariant: 'night_bartender',
    visualDescription:
      'ชายหนุ่มในเสื้อกั๊กสีดำผูกหูกระต่ายแดง ถือกระบอกเชกเกอร์สเตนเลสและขวดกาแฟสกัดเย็น',
    allowedAppearFloors: [1, 2],
    allowedDestFloors: [3, 4],
    weight: 9,
    canBeRescueTarget: true,
    modes: [
      {
        isDangerous: false,
        trueIdentity: 'บาร์เทนเดอร์ประจำเลานจ์ที่ชงเอสเพรสโซ่โทนิคมาแบ่งคนขับลิฟต์ (+6 พลังงาน)',
        riskRating: 'ต่ำ',
        normalBehavior: 'คุยเป็นกันเองและรู้ว่าใครแอบขึ้นชั้นบนช่วงตีสอง',
        suspiciousBehavior: 'เช็ดแก้วตลอดเวลาและเล่าเรื่องซุบซิบของแขก VIP',
        hiddenTraits: ['กาแฟสกัดเย็น (+6 พลังงาน)', 'บันทึกซุบซิบแขกต้องสงสัย'],
        publicStatementTemplate:
          'ปิดบาร์แล้วครับพี่ชาย! มีออเดอร์เครื่องดื่มรอบดึกส่งห้อง {roomNumber} ชั้น {targetFloor} แถมเอสเพรสโซ่โทนิคมาให้พี่แก้วนึงด้วย!',
        clues: [
          {
            title: 'ใบปิดรอบบาร์และสลิปรูมเซอร์วิส',
            description: 'ตารางพนักงานบาร์ตรงเวลาและมีออร์เดอร์ส่งห้อง {roomNumber} จริง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'พนักงานบาร์ตัวจริง',
          },
          {
            title: 'ขวดเครื่องดื่มปิดผนึก',
            description: 'เอสเพรสโซ่สกัดเย็นและโซดาสดแท้ อุณหภูมิร่างกายปกติ',
            isSuspicious: false,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'เครื่องดื่มปลอดภัย',
          },
        ],
        questionResponses: [
          'คืนนี้หน้าบาร์มีใครแปลกๆ ไหม? -> "มีคนหน้าตาคล้ายผู้ตรวจการเดินวนชั้น 4 บ่อยมาก ทั้งที่หน้าบาร์ไม่มีแขกชื่อนี้เลย"',
          'กาแฟสูตรพิเศษเหรอครับ? -> "ดื่มแล้วตาสว่างทันที +6 พลังงานเลยครับพี่!"',
        ],
        admitSafetyEffect: +4,
        rejectSafetyEffect: -8,
        energyBonusOnAdmit: +6,
        admitLogText: 'บาร์เทนเดอร์ยื่นเอสเพรสโซ่โทนิคเย็นชื่นใจให้คุณ! พลังงาน +6 ความปลอดภัย +4!',
        rejectLogText: 'คุณปฏิเสธพนักงานบาร์ ออเดอร์แขกชั้นบนล่าช้า (-8 ความปลอดภัย)',
      },
    ],
  },
  {
    templateId: 'elevator_stalker',
    namePool: ['ชายชุดกันฝน', 'คนลึกลับใต้ฮู้ด'],
    identifier: 'คนแปลกหน้าในชุดกันฝน',
    personality: 'ก้มหน้าซุกในฮู้ดสีเหลืองหม่น ยืนนิ่งไม่พูดไม่จาจนน่าสงสัย',
    publicIdentity: 'บุคคลสวมเสื้อกันฝนเปียกชื้นที่ยืนซ่อนตัวในมุมสลัว',
    characterRole: 'ORDINARY_NPC',
    portraitVariant: 'elevator_stalker',
    visualDescription:
      'บุคคลในเสื้อกันฝนยางสีเหลืองหม่นมีน้ำหยดติ๋งๆ ดึงฮู้ดปิดหน้าจนเห็นเพียงเงาใต้คาง',
    allowedAppearFloors: [0, 1, 3, 4],
    allowedDestFloors: [0, 2, 5],
    weight: 8,
    canBeRescueTarget: false,
    modes: [
      {
        isDangerous: true,
        trueIdentity: 'คนโรคจิตลอบทำร้ายในเสื้อกันฝน (SOLO_KILLER)',
        riskRating: 'อันตรายสูงสุด',
        cabinChaos: 'SOLO_KILLER',
        normalBehavior: 'ยืนชิดประตูจ้องผู้โดยสารทุกคนไม่กะพริบตา',
        suspiciousBehavior: 'ซ่อนชะแลงเหล็กใต้เสื้อกันฝนและไม่มีรายชื่อในระบบโรงแรม',
        hiddenTraits: ['ฆาตกร 1 คนในลิฟต์ (SOLO_KILLER)', 'ซ่อนอาวุธเหล็ก'],
        publicStatementTemplate:
          'เปิดประตู... ขอเข้าไปยืนข้างในหน่อย... ข้างนอกหนาว...',
        clues: [
          {
            title: 'เครื่องสแกนตรวจพบแท่งเหล็กใต้เสื้อกันฝน',
            description:
              'เซ็นเซอร์ตรวจจับโลหะพบชะแลงเหล็กยาว 45 ซม. และรอยคราบเลือดแห้งตรงชายแขนเสื้อ!',
            isSuspicious: true,
            source: 'เซ็นเซอร์ลิฟต์',
            confidence: 'สูง',
            linkedFact: 'พกอาวุธร้ายแรงซุกซ่อนในชุด',
          },
          {
            title: 'ไม่มีประวัติในสมุดแขกหรือพนักงาน',
            description:
              'กล้องหน้าโรงแรมพบเขาแอบปีนรั้วสวนหลังตึกเข้ามาเมื่อครึ่งชั่วโมงก่อนโดยไม่ผ่านล็อบบี้!',
            isSuspicious: true,
            source: 'กล้องวงจรปิด',
            confidence: 'สูง',
            linkedFact: 'ผู้บุกรุกผิดกฎหมาย',
          },
        ],
        questionResponses: [
          'คุณเป็นใครครับ พักห้องไหน? -> [ไม่ตอบ มีเพียงเสียงหายใจหอบหนักๆ ในฮู้ด]',
          'ขอดูใต้เสื้อกันฝนหน่อย -> [มือคว้าชะแลงเหล็กด้านในทันที!]',
        ],
        admitSafetyEffect: -25,
        rejectSafetyEffect: +10,
        admitLogText: 'ผู้บุกรุกในชุดกันฝนก้าวเข้ามาพร้อมอาวุธ! หากมีผู้บริสุทธิ์อยู่ในลิฟต์โดยไร้คนคุ้มกันอาจถูกสังหาร!',
        rejectLogText: 'คุณปิดประตูเหล็กกั้นทันท่วงที! เสียงชะแลงฟาดประตูลิฟต์ดังสนั่นก่อนเขารีบหนีเข้ามุมมืด',
      },
      {
        isDangerous: false,
        trueIdentity: 'ช่างดูแลสวนรอบดึกที่โดนสปริงเกอร์สนามหญ้าฉีดใส่เต็มๆ',
        riskRating: 'ต่ำ',
        normalBehavior: 'ถอดฮู้ดโชว์ป้ายชื่อและบ่นเรื่องระบบรดน้ำอัตโนมัติรวน',
        suspiciousBehavior: 'ใส่ชุดกันฝนเปียกโชกตอนกลางคืนจนดูคล้ายฆาตกรในหนัง',
        hiddenTraits: ['บัตรพนักงานแผนกสวนแท้', 'เปียกน้ำสปริงเกอร์สะอาด'],
        publicStatementTemplate:
          'โธ่เอ๊ย สปริงเกอร์หน้าสวนเปิดเองใส่ผมเต็มๆ ขอลงไปห้องเก็บของชั้น {targetFloor} ไปถอดชุดทีครับ!',
        clues: [
          {
            title: 'บัตรพนักงานแผนกภูมิทัศน์',
            description: 'มีชื่อตรงกับเวรดูแลสวนและระบบตั้งเวลาสปริงเกอร์สนามหญ้าตีสองจริง',
            isSuspicious: false,
            source: 'บันทึกโรงแรม',
            confidence: 'สูง',
            linkedFact: 'พนักงานโรงแรมตัวจริง',
          },
          {
            title: 'น้ำหยดกลิ่นหญ้าสดและไม่มีอาวุธ',
            description: 'ไม่มีโลหะอันตราย น้ำบนชุดกันฝนเป็นน้ำประปาสะอาดและมีกลิ่นหญ้าตัดใหม่',
            isSuspicious: false,
            source: 'สิ่งของในลิฟต์',
            confidence: 'สูง',
            linkedFact: 'ไม่มีอาวุธและไม่ใช่วิญญาณ',
          },
        ],
        questionResponses: [
          'ทำไมใส่ชุดกันฝนดึกๆ ครับ? -> "สปริงเกอร์รดน้ำสนามหญ้ารวนน่ะครับพี่ ผมต้องไปปิดวาล์ว!"',
          'โอเคครับ มีบัตรพนักงานชัดเจน -> "ขอบคุณครับพี่ เดี๋ยวผมยืนมุมนี้ไม่ให้เลอะพื้นนะ"',
        ],
        admitSafetyEffect: +3,
        rejectSafetyEffect: -6,
        admitLogText: 'พนักงานดูแลสวนยืนชิดมุมอย่างเรียบร้อย ไม่พบความผิดปกติใดๆ',
        rejectLogText: 'คุณปฏิเสธพนักงานประจำโรงแรมที่กำลังรีบไปปิดวาล์วน้ำ (-6 ความปลอดภัย)',
      },
    ],
  },
];

