import { EventChoice, EventTriggerCondition } from '../types/game';

export interface EventTemplate {
  templateId: string;
  title: string;
  subtitle: string;
  description: string;
  weight: number;
  triggerConditions: EventTriggerCondition;
  choices: EventChoice[];
  isCritical?: boolean;
  relatedClueText?: string;
  followUpText?: string;
  incompatibleWith?: string[];
  caseId?: string;
  evidenceId?: string;
}

export const EVENT_TEMPLATES: EventTemplate[] = [
  {
    templateId: 'THE_FLICKERING_LIGHT',
    title: 'ไฟกะพริบปริศนา (Flickering Lights)',
    subtitle: 'กระแสไฟฟ้าในปล่องลิฟต์ตกฮวบชั่วขณะ',
    description:
      'หลอดไฟเพดานลิฟต์เริ่มกะพริบถี่เป็นรหัสมอส เสียงมอเตอร์ครางฮึ่มอย่างทุรนทุราย เงาดำวูบวาบพาดผ่านช่องกระจกประตู!',
    weight: 10,
    triggerConditions: { floor: 1 },
    incompatibleWith: ['POWER_FAILURE'],
    choices: [
      {
        text: 'เปิดระบบไฟสำรองฉุกเฉิน (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +5,
        resultLog: 'ไฟฉุกเฉินสีส้มติดขึ้นทันท่วงที มอเตอร์กลับมาเดินเรียบและไล่สิ่งรบกวนออกไปได้สำเร็จ',
      },
      {
        text: 'รอในความเงียบและประคองระบบ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'ความมืดปกคลุมนานเกินไป ลิฟต์สั่นกระตุกอย่างรุนแรงจนความปลอดภัยลดลง',
      },
    ],
  },
  {
    templateId: 'THE_MISSING_PASSENGER',
    title: 'รอยเท้าที่ไร้ตัวตน (Missing Passenger)',
    subtitle: 'เซ็นเซอร์ประตูลิฟต์ตรวจจับสิ่งแปลกปลอม',
    description:
      'ประตูลอยเปิดออกช้าๆ ที่โถงทางเดิน แต่กลับไม่มีใครยืนอยู่เบื้องหน้า มีเพียงรอยเท้าเปียกน้ำสีดำค่อยๆ ก้าวเข้ามาใกล้ประตู!',
    weight: 10,
    triggerConditions: { floor: 2 },
    incompatibleWith: ['UNKNOWN_PASSENGER'],
    choices: [
      {
        text: 'กดสวิตช์ปิดประตูฉุกเฉินทันที (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'ประตูปิดสนิทตัดหน้าเงาดำพอดี เสียงเล็บครูดกับประตูเหล็กด้านนอกดังก่อนจะเงียบหายไป',
      },
      {
        text: 'ตรวจสอบเซ็นเซอร์อินฟราเรดช้าๆ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -15,
        resultLog: 'ไอเย็นยะเยือกพุ่งสวนเข้ามาในห้องโดยสาร อุณหภูมิดิ่งลงจนหน้าปัดควบคุมแข็งเป็นฝ้า',
      },
    ],
  },
  {
    templateId: 'THE_WRONG_FLOOR',
    title: 'ลิฟต์หยุดผิดชั้น (Wrong Floor)',
    subtitle: 'ลิฟต์ค้างอยู่กึ่งกลางระหว่างชั้นคอนกรีต',
    description:
      'ลิฟต์กระตุกหยุดนิ่ง แสงไฟหน้าปัดบอกชั้นแสดงตัวเลขขีดฆ่าประหลาด ด้านนอกคือผนังอิฐก่อทับที่ไม่มีในผังอาคาร!',
    weight: 9,
    triggerConditions: { minTurn: 4 },
    incompatibleWith: ['FLOOR_13_ECHO'],
    choices: [
      {
        text: 'กระตุ้นมอเตอร์รีเซ็ตเฟรมขับเคลื่อน (ใช้ 15 พลังงาน)',
        energyCost: 15,
        safetyEffect: +10,
        resultLog: 'มอเตอร์ส่งกำลังขับเต็มพิกัด ลิฟต์หลุดพ้นจากโพรงมืดและกลับเข้าสู่รางปกติได้อย่างปลอดภัย',
      },
      {
        text: 'ดึงคันโยกเบรกกลไกปล่อยไหล (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -15,
        resultLog: 'ลิฟต์ร่วงวูบลงอย่างน่าหวาดเสียว สลิงกระชากตึงเปรี๊ยะจนโครงสร้างสั่นสะเทือน',
      },
    ],
  },
  {
    templateId: 'THE_SILENT_WOMAN',
    title: 'เสียงสะอื้นจากปล่องลิฟต์ (Silent Woman)',
    subtitle: 'คลื่นเสียงความถี่ต่ำผ่านช่องระบายอากาศ',
    description:
      'เสียงหญิงสาวสะอื้นไห้ดังแผ่วเบาผ่านตะแกรงพัดลมระบายอากาศด้านบน "ปล่อยฉันออกไป... ข้างบนมันร้อนเหลือเกิน..."',
    weight: 9,
    triggerConditions: { floor: 2 },
    choices: [
      {
        text: 'เปิดระบบระบายอากาศพัดลมแรงดันสูง (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +5,
        resultLog: 'แรงลมขับไล่ไอร้อนและเสียงกระซิบอาถรรพ์ให้เจือจางลง บรรยากาศกลับมาสงบอีกครั้ง',
      },
      {
        text: 'เปิดไมโครโฟนอินเตอร์คอมส่งเสียงตอบ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'เสียงสะอื้นกรีดร้องแหลมสูงขึ้นจนไมค์อินเตอร์คอมระเบิดช็อต!',
      },
    ],
  },
  {
    templateId: 'THE_BROKEN_CAMERA',
    title: 'กล้องวงจรปิดขัดข้อง (Broken Camera)',
    subtitle: 'จอมอนิเตอร์มุมบนส่งสัญญาณภาพรบกวน',
    description:
      'หน้าจอมอนิเตอร์กล้อง CCTV ภายในลิฟต์ปรากฏภาพลายเส้นขาวดำ และมีเงาใบหน้าบุคคลเพิ่มขึ้นมาอีกหนึ่งคนด้านหลัง!',
    weight: 10,
    triggerConditions: { minTurn: 3 },
    incompatibleWith: ['MIRROR_GLITCH'],
    choices: [
      {
        text: 'รีเซ็ตสัญญาณภาพและส่งคลื่นรบกวน (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'ภาพรบกวนจางหายไป เซ็นเซอร์ตรวจจับกลับสู่สถานะเสถียรและบันทึกภาพได้ปกติ',
      },
      {
        text: 'ปิดจอมอนิเตอร์เพื่อประหยัดไฟ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'เมื่อไม่มองจอ ความรู้สึกว่ามีคนยืนประชิดหลังกลับยิ่งทวีความรุนแรงจนขนลุกชัน',
      },
    ],
  },
  {
    templateId: 'THE_REPEATED_VOICE',
    title: 'เสียงตามสายที่ซ้ำไปมา (Repeated Voice)',
    subtitle: 'โทรศัพท์สายตรงโอเปอเรเตอร์ดังขึ้นเอง',
    description:
      'กริ๊งงงง! โทรศัพท์สีดำตรงแผงควบคุมสั่นอย่างบ้าคลั่ง เมื่อยกหูมีเสียงซ้ำว่า "อย่าเชื่อคนไม่มีเงา... อย่าเชื่อคนไม่มีเงา..."',
    weight: 9,
    triggerConditions: { minTurn: 3 },
    incompatibleWith: ['INTERCOM_STATIC'],
    relatedClueText: 'คำเตือนจากสายโทรศัพท์: สังเกตเงาสะท้อนในกระจกและคีย์การ์ดให้ละเอียด',
    choices: [
      {
        text: 'บันทึกเสียงและฟังคำเตือนอย่างละเอียด (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: +5,
        resultLog: 'คุณจับใจความเบาะแสสำคัญได้ ความระมัดระวังในการตัดสินใจเพิ่มขึ้น',
        revealsClueText: 'สายโทรศัพท์เตือนให้ระวังผู้โดยสารที่ไม่มีเงาสะท้อนและห้องพักที่ไม่มีอยู่จริง',
      },
      {
        text: 'ตัดสายสัญญาณสื่อสารทันที (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: 0,
        resultLog: 'ตัดเสียงรบกวนทางจิตใจออกไปได้ชั่วคราว',
      },
    ],
  },
  {
    templateId: 'THE_EMERGENCY_STOP',
    title: 'เบรกฉุกเฉินทำงานอัตโนมัติ (Emergency Stop)',
    subtitle: 'ระบบความปลอดภัยล็อครางลิฟต์กะทันหัน',
    description:
      'ระบบกลไกตรวจจับความร้อนสูงผิดปกติจากปล่องลิฟต์ ตัวจับรางลิฟต์สับล็อคเข้ากับเสาเหล็กแน่นหนา!',
    weight: 8,
    triggerConditions: { floor: 3 },
    isCritical: true,
    choices: [
      {
        text: 'ใช้พลังงานปลดล็อคเบรกแม่เหล็กไฟฟ้า (ใช้ 15 พลังงาน)',
        energyCost: 15,
        safetyEffect: +5,
        resultLog: 'เบรกแม่เหล็กคลายตัวออกอย่างนิ่มนวล ลิฟต์พร้อมเคลื่อนที่ต่อทันที',
      },
      {
        text: 'ใช้ชะแลงกลไกงัดปลดสลักด้วยมือ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -15,
        resultLog: 'สลักหลุดออกด้วยแรงกระแทกอย่างแรง ทำให้รางลิฟต์คดงอและเสียความสมดุล',
      },
    ],
  },
  {
    templateId: 'THE_UNREGISTERED_GUEST',
    title: 'แขกนอกสารบบ (Unregistered Guest)',
    subtitle: 'มีเสียงเคาะประตูด้านนอกอย่างบ้าคลั่ง',
    description:
      'ปัง! ปัง! ปัง! ประตูลิฟต์ด้านนอกถูกทุบด้วยของแข็งหนัก มีเสียงแหบแห้งตะโกนขอเข้ามาข้างในอย่างไม่ลดละ!',
    weight: 9,
    triggerConditions: { minTurn: 4 },
    choices: [
      {
        text: 'ปล่อยกระแสไฟฟ้าขู่ที่บานประตู (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +10,
        resultLog: 'ประกายไฟแลบสว่างวาบ เสียงเคาะเงียบลงพร้อมเสียงร้องโหยหวนที่ล่าถอยไป',
      },
      {
        text: 'ยืนนิ่งไม่ตอบสนองใดๆ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -15,
        resultLog: 'บานประตูถูกกระแทกจนบุบเบี้ยว เซ็นเซอร์ขอบประตูชำรุดเสียหายหนัก',
      },
    ],
  },
  {
    templateId: 'ELEVATOR_OVERLOAD',
    title: 'น้ำหนักบรรทุกเกินพิกัด (Elevator Overload)',
    subtitle: 'สัญญาณเตือนน้ำหนักเกินดังลั่นทั้งที่ไม่มีคนเพิ่ม',
    description:
      'หน้าปัดวัดน้ำหนักกระโดดพุ่งเกิน 600 กิโลกรัม ทั้งที่ในห้องโดยสารมีผู้โดยสารไม่ถึงขีดจำกัด เหมือนมี "บางสิ่ง" เกาะอยู่บนหลังคาลิฟต์!',
    weight: 8,
    triggerConditions: { minPassengersInCabin: 1 },
    isCritical: true,
    choices: [
      {
        text: 'เร่งกำลังมอเตอร์สลัดแรงดึง (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +5,
        resultLog: 'มอเตอร์กระชากแรงขับเคลื่อน สิ่งที่เกาะบนหลังคาหลุดร่วงหายไปในปล่องมืด!',
      },
      {
        text: 'ปล่อยให้รอกรับน้ำหนักต่อไป (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -20,
        resultLog: 'สายสลิงถูกดึงจนตึงเครียดถึงขีดสุด เศษปูนจากเพดานร่วงกราว!',
      },
    ],
  },
  {
    templateId: 'POWER_FAILURE',
    title: 'ไฟสำรองชั้นอาคารดับ (Power Failure)',
    subtitle: 'หม้อแปลงหลักของโรงแรมตัดไฟกะทันหัน',
    description:
      'ตึ้บ! ไฟโถงทางเดินทั้งชั้นดับมืดสนิท เหลือเพียงไฟแบตเตอรี่สำรองในห้องโดยสารลิฟต์ที่ส่องสว่างริบหรี่',
    weight: 7,
    triggerConditions: { maxEnergy: 80 },
    incompatibleWith: ['THE_FLICKERING_LIGHT'],
    choices: [
      {
        text: 'สับสวิตช์ดึงไฟจากแบตฉุกเฉินส่วนกลาง (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +10,
        resultLog: 'ระบบควบคุมเสถียรขึ้นทันทีแม้รอบข้างจะมืดสนิท',
      },
      {
        text: 'ลดระดับแสงไฟภายในเพื่อสงวนแบตเตอรี่ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'ความมืดทำให้ยากต่อการตรวจสอบสิ่งผิดปกติรอบประตูลิฟต์',
      },
    ],
  },
  {
    templateId: 'UNKNOWN_PASSENGER',
    title: 'ผู้โดยสารปริศนาในมุมอับ (Unknown Passenger)',
    subtitle: 'เซ็นเซอร์นับจำนวนคนในห้องลิฟต์คลาดเคลื่อน',
    description:
      'จอมอนิเตอร์แจ้งว่ามีสิ่งมีชีวิตเพิ่มขึ้นมา 1 ร่างตรงมุมอับด้านหลังของคุณ แต่เมื่อหันไปมองกลับพบเพียงความว่างเปล่าเย็นเฉียบ',
    weight: 8,
    triggerConditions: { minTurn: 5 },
    incompatibleWith: ['THE_MISSING_PASSENGER'],
    choices: [
      {
        text: 'เปิดไฟแฟลชตรวจจับความร้อนเต็มห้อง (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'แสงจ้าสาดส่องทั่วห้องโดยสาร เซ็นเซอร์กลับมานับจำนวนได้อย่างถูกต้อง',
      },
      {
        text: 'เพิกเฉยและจดจ่อที่แผงควบคุม (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -15,
        resultLog: 'ลมหายใจเย็นเฉียบเป่ารดต้นคอของคุณอย่างจังก่อนหายไป ความปลอดภัยลดลง!',
      },
    ],
  },
  {
    templateId: 'DOOR_OPENS_AUTO',
    title: 'ประตูลิฟต์เปิดเองอัตโนมัติ (Door Opens Automatically)',
    subtitle: 'วงจรรีเลย์ประตูทำงานโดยไม่ได้รับคำสั่ง',
    description:
      'ครืดดด... บานประตูเหล็กเลื่อนเปิดออกเองช้าๆ เผยให้เห็นโถงทางเดินอันมืดมิดที่มีไฟฉุกเฉินสีแดงกระพริบอยู่ไกลๆ',
    weight: 9,
    triggerConditions: { floor: 2 },
    choices: [
      {
        text: 'ล็อครีเลย์ประตูด้วยระบบแม่เหล็ก (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'ประตูปิดล็อคแน่นหนา ป้องกันไม่ให้สิ่งแปลกปลอมเล็ดลอดเข้ามาได้',
      },
      {
        text: 'ปล่อยให้ประตูเปิดค้างไว้สักครู่ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -12,
        resultLog: 'หมอกควันกลิ่นเหม็นอับลอยฟุ้งเข้ามาในห้องโดยสารก่อนประตูปิดเอง',
      },
    ],
  },
  {
    templateId: 'COLD_DRAFT',
    title: 'กระแสลมเย็นยะเยือก (Freezing Shaft Draft)',
    subtitle: 'อุณหภูมิในห้องลิฟต์ลดลงถึง -5°C',
    description:
      'ไอน้ำแข็งเกาะตามขอบประตูลิฟต์ เสียงลมกรรโชกพัดขึ้นมาจากก้นปล่องลิฟต์พร้อมกลิ่นน้ำโคลนคาวคลุ้ง',
    weight: 8,
    triggerConditions: { floor: 1 },
    choices: [
      {
        text: 'เปิดฮีตเตอร์ไล่ความชื้นในตู้ควบคุม (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'แผงวงจรกลับมาแห้งและอุ่น ลดโอกาสไฟฟ้าลัดวงจรได้ทันเวลา',
      },
      {
        text: 'ทนความหนาวเย็นต่อไป (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'แผงปุ่มกดบางส่วนเริ่มติดขัดจากหยดน้ำแข็งเกาะ',
      },
    ],
  },
  {
    templateId: 'BLOOD_RUST_OIL',
    title: 'รอยน้ำมันคล้ายเลือดซึมเพดาน (Crimson Residue)',
    subtitle: 'ของเหลวหนืดสีแดงเข้มหยดลงมาจากร่องเพดาน',
    description:
      'ติ๋ง... ติ๋ง... ของเหลวสีแดงข้นคล้ายสนิมเหล็กผสมเลือดหยดลงมากลางพื้นลิฟต์พร้อมกลิ่นคาวจัด',
    weight: 7,
    triggerConditions: { minTurn: 6 },
    choices: [
      {
        text: 'เปิดพัดลมดูดอากาศและซีลช่องซ่อมบำรุง (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +5,
        resultLog: 'ช่องเพดานถูกล็อคสนิท ของเหลวหยุดซึมลงมาในห้องโดยสาร',
      },
      {
        text: 'ใช้ผ้าเช็ดพื้นและปล่อยผ่าน (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -12,
        resultLog: 'กลิ่นคาวทวีความรุนแรงและมีเสียงขูดขีดเหนือศีรษะตลอดทาง',
      },
    ],
  },
  {
    templateId: 'MIRROR_GLITCH',
    title: 'เงาสะท้อนไม่ตรงตัวจริง (Mirror Desync)',
    subtitle: 'กระจกเงาหลังห้องลิฟต์สะท้อนภาพช้ากว่าความเป็นจริง',
    description:
      'เมื่อคุณขยับมือไปที่แผงควบคุม เงาสะท้อนของคุณในกระจกกลับยังคงยืนก้มหน้านิ่งและยิ้มมุมปาก!',
    weight: 8,
    triggerConditions: { minTurn: 4 },
    incompatibleWith: ['THE_BROKEN_CAMERA'],
    choices: [
      {
        text: 'ยิงคลื่นเสียงความถี่สูงใส่โครงสร้างกระจก (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +8,
        resultLog: 'กระจกสั่นสะเทือนและภาพสะท้อนกลับมาขยับตรงกับตัวจริงในทันที',
      },
      {
        text: 'หลบสายตาไม่มองกระจก (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'เสียงเคาะกระจกดังขึ้นจากอีกฝั่งหนึ่งของบานกระจก!',
      },
    ],
  },
  {
    templateId: 'FLOOR_13_ECHO',
    title: 'ปุ่มชั้น 13 สว่างวาบ (Phantom Floor 13)',
    subtitle: 'หลอดไฟหมายเลขชั้นที่ไม่มีอยู่จริงติดสว่างขึ้นเอง',
    description:
      'แม้โรงแรมจะมีแผงควบคุมเปิดใช้งานแค่ชั้น 1-3 ในคืนนี้ แต่หลอดไฟสีแดงฉานที่เลข "13" กลับกะพริบพร้อมเสียงกระดิ่งดังก้อง!',
    weight: 7,
    triggerConditions: { floor: 3 },
    incompatibleWith: ['THE_WRONG_FLOOR'],
    choices: [
      {
        text: 'ตัดวงจรเบรกเกอร์แผงปุ่มชั้นบน (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +10,
        resultLog: 'ไฟเลข 13 ดับสนิท ระบบนำทางกลับสู่โหมดปลอดภัย',
      },
      {
        text: 'กดปุ่มยกเลิกซ้ำๆ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -15,
        resultLog: 'ลิฟต์กระชากขึ้นด้านบนเล็กน้อยก่อนเบรกสำรองจะยั้งไว้ทันอย่างฉิวเฉียด!',
      },
    ],
  },
  {
    templateId: 'FIRE_ALARM_FALSE',
    title: 'สัญญาณเตือนไฟไหม้ปี 2518 (Phantom Fire Alarm)',
    subtitle: 'ไซเรนเตือนภัยอัคคีภัยดังขึ้นพร้อมกลิ่นควันไฟเก่า',
    description:
      'กริ่งสัญญาณอัคคีภัยดังระงม แต่เซ็นเซอร์ควันกลับตรวจไม่พบความร้อน มีเพียงภาพหลอนของเถ้าถ่านลอยคลุ้ง!',
    weight: 8,
    triggerConditions: { minTurn: 5 },
    choices: [
      {
        text: 'รีเซ็ตระบบแจ้งเตือนเพลิงไหม้จากแผงลิฟต์ (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'เสียงไซเรนสงบลง คุณกลับมาได้ยินเสียงรอบตัวชัดเจนอีกครั้ง',
      },
      {
        text: 'ปล่อยให้ไซเรนดังต่อไป (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'เสียงดังหนวกหูทำให้สมาธิลดลงและผู้โดยสารตื่นตระหนก',
      },
    ],
  },
  {
    templateId: 'LOCKED_SHAFT_HATCH',
    title: 'ฝาช่องหนีไฟบนเพดานแง้มเปิด (Ceiling Hatch Ajar)',
    subtitle: 'สลักล็อคบนเพดานลิฟต์หลุดออกเอง',
    description:
      'แกร๊ก... ฝาช่องซ่อมบำรุงบนเพดานขยับเปิดออกเล็กน้อย เผยให้เห็นความมืดสนิทและสายสลิงที่สั่นไหว',
    weight: 8,
    triggerConditions: { floor: 2 },
    choices: [
      {
        text: 'สั่งงานสลักล็อคนิรภัยไฟฟ้า (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'สลักล็อคเข้าที่อย่างแน่นหนา ป้องกันการบุกรุกจากด้านบน',
      },
      {
        text: 'ใช้มือเอื้อมปิดฝาชั่วคราว (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -12,
        resultLog: 'นิ้วมือเย็นเฉียบเฉียดผ่านมือคุณไปในความมืดก่อนฝาจะปิดลง!',
      },
    ],
  },
  {
    templateId: 'CABLE_TENSION_SPIKE',
    title: 'แรงตึงสายสลิงพุ่งสูง (Cable Tension Spike)',
    subtitle: 'ห้องเครื่องชั้น 3 ส่งสัญญาณแรงกระชาก',
    description:
      'เข็มวัดแรงตึงสลิงตีเข้าโซนสีแดง! ลิฟต์สั่นสะเทือนอย่างหนักราวกับมีแรงมหาศาลกระตุกจากด้านล่าง',
    weight: 8,
    triggerConditions: { floor: 3 },
    isCritical: true,
    choices: [
      {
        text: 'ปรับสมดุลแรงดันไฮดรอลิกทันที (ใช้ 15 พลังงาน)',
        energyCost: 15,
        safetyEffect: +15,
        resultLog: 'แรงตึงสลิงกลับเข้าสู่ระดับปลอดภัย ลิฟต์นิ่งสนิทและมั่นคง',
      },
      {
        text: 'ลดความเร็วรอแรงกระชากผ่านไป (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -20,
        resultLog: 'สลิงสะบัดฟาดผนังปล่องลิฟต์ดังสนั่น! โครงสร้างได้รับความเสียหาย',
      },
    ],
  },
  {
    templateId: 'INTERCOM_STATIC',
    title: 'คลื่นแทรกอินเตอร์คอม (Intercom Static)',
    subtitle: 'ลำโพงห้องควบคุมส่งเสียงกระซิบสลับคลื่นรบกวน',
    description:
      'ซ่าาา... "...รหัสพนักงานช่างกะดึกคืนนี้คือ ELEV-03... อย่าปล่อยให้ตัวปลอมขึ้นชั้น 3..."',
    weight: 9,
    triggerConditions: { floor: 1 },
    incompatibleWith: ['THE_REPEATED_VOICE'],
    relatedClueText: 'รหัสช่างเวรดึกคือ ELEV-03 และชั้น 3 มีห้องพักถึงเลข 308',
    choices: [
      {
        text: 'ปรับจูนความถี่เพื่อฟังข้อความทั้งหมด (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'คุณได้รับข้อมูลยืนยันรหัสพนักงานและผังห้องพักชั้น 3 ชัดเจน!',
        revealsClueText: 'ข้อมูลลับ: พนักงานช่างแท้มีรหัส ELEV-03 และชั้น 3 ไม่มีห้อง 309',
      },
      {
        text: 'ปิดเสียงลำโพงอินเตอร์คอมชั่วคราว (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: 0,
        resultLog: 'ห้องโดยสารกลับมาเงียบสงัดอีกครั้ง',
      },
    ],
  },
  {
    templateId: 'CABIN_SHADOW_BREACH',
    title: 'สิ่งแปลกปลอมปะปนในห้องโดยสาร (Cabin Anomaly)',
    subtitle: 'เซ็นเซอร์ตรวจพบพลังงานมืดจากผู้โดยสารที่เพิ่งรับเข้ามา',
    description:
      'ผู้โดยสารอันตรายที่อยู่ในลิฟต์เริ่มแผ่ไอเย็นและส่งเสียงคำรามต่ำ แผงไฟควบคุมกำลังจะลัดวงจร!',
    weight: 12,
    triggerConditions: { requireDangerousInCabin: true },
    isCritical: true,
    choices: [
      {
        text: 'ปล่อยคลื่นแม่เหล็กไฟฟ้าสะกดชั่วคราว (ใช้ 15 พลังงาน)',
        energyCost: 15,
        safetyEffect: +10,
        resultLog: 'คลื่นแม่เหล็กยับยั้งการคุกคามไว้ได้ชั่วคราว ต้องรีบส่งหรือจบกะโดยเร็ว!',
      },
      {
        text: 'ถอยห่างไปชิดมุมแผงควบคุม (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -20,
        resultLog: 'แผงควบคุมเกิดประกายไฟช็อตอย่างรุนแรง ความปลอดภัยลดฮวบ!',
      },
    ],
  },
  {
    templateId: 'B1_BOILER_SURGE',
    title: 'แรงดันไอน้ำชั้นใต้ดินพุ่งสูง (Boiler Pressure Surge)',
    subtitle: 'ท่อไอน้ำชั้น B1 ระบายไอความร้อนเข้าปล่องลิฟต์',
    description:
      'เสียงหวูดท่อไอน้ำดังสนั่นจากห้องหม้อแปลง B1 กลุ่มควันขาวหนาทึบลอยคลุ้งจนมองไม่เห็นประตูนอกลิฟต์!',
    weight: 9,
    triggerConditions: { floor: 0 },
    caseId: 'CASE_08',
    evidenceId: 'c08_ev_fake_boiler_invoice',
    choices: [
      {
        text: 'เปิดวาล์วระบายควันและปรับสมดุลความดัน (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +10,
        resultLog: 'ไอน้ำถูกดูดออกจากปล่องลิฟต์อย่างรวดเร็ว ทัศนวิสัยกลับมาชัดเจนและปลอดภัย',
      },
      {
        text: 'รอให้ไอน้ำจางลงเองช้าๆ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -12,
        resultLog: 'ความชื้นเกาะแผงรีเลย์จนเกิดไฟช็อตเล็กน้อยในห้องโดยสาร',
      },
    ],
  },
  {
    templateId: 'BANQUET_HALL_ECHO',
    title: 'เสียงเพลงงานเลี้ยงปีเก่า (Banquet Hall Waltz)',
    subtitle: 'เสียงเครื่องเล่นแผ่นเสียงดังก้องมาจากโถงจัดเลี้ยงชั้น 3',
    description:
      'ทำนองเพลงวอลทซ์เชื่องช้าดังลอดผ่านช่องประตูชั้น 3 พร้อมเสียงปรบมือจากห้องอาหารที่ปิดตายและว่างเปล่า!',
    weight: 8,
    triggerConditions: { floor: 3 },
    caseId: 'CASE_04',
    evidenceId: 'c04_ev_kitchen_poison_log',
    choices: [
      {
        text: 'เปิดสัญญาณรบกวนคลื่นเสียงตัดบรรยากาศ (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'คลื่นเสียงซ่ากลบเสียงหลอนจากห้องจัดเลี้ยงได้สนิท',
      },
      {
        text: 'ฟังทำนองเพลงต่อไปอย่างเงียบงัน (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'เสียงหัวเราะของแขกในจินตนาการดังใกล้เข้ามาจนกระจกลิฟต์สั่นสะเทือน',
      },
    ],
  },
  {
    templateId: 'VIP_CORRIDOR_SHADOW',
    title: 'เงาผู้บุกรุกโซน VIP (Floor 4 Intrusion)',
    subtitle: 'ระบบกันขโมยชั้น 4 แจ้งเตือนความเคลื่อนไหวผิดปกติ',
    description:
      'ไฟทางเดินชั้น 4 ดับวูบลงทีละดวงไล่ตรงมายังประตูลิฟต์! เซ็นเซอร์ความเคลื่อนไหวจับร่างสูงโปร่งยืนจ้องอยู่สุดทางเดิน!',
    weight: 9,
    triggerConditions: { floor: 4 },
    isCritical: true,
    caseId: 'CASE_02',
    evidenceId: 'c02_ev_oneway_ticket',
    choices: [
      {
        text: 'เปิดไฟสปอตไลต์ฉุกเฉินและล็อคประตูนิรภัย (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +10,
        resultLog: 'แสงจ้าสาดส่องไล่เงานั้นถอยกลับเข้าความมืด ประตูชั้น 4 ปลอดภัย',
      },
      {
        text: 'ปิดไฟห้องโดยสารเพื่อพรางตัว (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -18,
        resultLog: 'เสียงฝีเท้าเดินวนรอบตัวลิฟต์อยู่นานก่อนขูดประตูเหล็กจนเป็นรอยลึก!',
      },
    ],
  },
  {
    templateId: 'FLOOR_4_ARCHIVE_FILE',
    title: 'แฟ้มคดีลับหอจดหมายเหตุ (Forbidden Archive Leak)',
    subtitle: 'เอกสารปลิวออกมาจากซอกประตูห้องเก็บแฟ้มชั้น 4',
    description:
      'กระดาษพิมพ์ดีดเก่าปลิวมาติดหน้าตะแกรงลิฟต์ เผยรายชื่อสิ่งแปลกปลอมและรหัสยืนยันพนักงานประจำคืนนี้',
    weight: 8,
    triggerConditions: { floor: 4 },
    caseId: 'CASE_11',
    evidenceId: 'c11_ev_hq_verification',
    relatedClueText: 'รหัสผู้ตรวจการแท้คือ AUD-99 และรหัสช่างเวรดึกคือ ELEV-03',
    choices: [
      {
        text: 'สแกนบันทึกแฟ้มข้อมูลเข้าเทอร์มินัล (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'ระบบบันทึกข้อมูลลับสำเร็จ ช่วยแยกแยะพนักงานตัวจริงจากผู้แอบอ้างได้แม่นยำขึ้น',
        revealsClueText: 'เอกสารลับชั้น 4: รหัสผู้ตรวจการแท้คือ AUD-99 / ห้องครัวชั้น 3 ปิดทำการคืนนี้',
      },
      {
        text: 'ปล่อยแฟ้มกระดาษทิ้งไว้นอกประตู (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: 0,
        resultLog: 'คุณไม่เสียพลังงานและปิดประตูตามขั้นตอนปกติ',
      },
    ],
  },
  {
    templateId: 'ROOFTOP_SIGNAL_FLARE',
    title: 'สายเคเบิลสั่นสะเทือนชั้นดาดฟ้า (Rooftop Wind Shear)',
    subtitle: 'พายุลมแรงบนชั้น 5 กระแทกห้องเครื่องหลัก',
    description:
      'ลมกระโชกแรงบนชั้น 5 พัดประตูห้องควบคุมกระแทกปังใหญ่ สายสลิงหลักโยกคลอนอย่างรุนแรง!',
    weight: 9,
    triggerConditions: { floor: 5 },
    isCritical: true,
    caseId: 'CASE_01',
    evidenceId: 'c01_ev_rooftop_log',
    choices: [
      {
        text: 'เปิดระบบยึดรอกแม่เหล็กต้านลม (ใช้ 15 พลังงาน)',
        energyCost: 15,
        safetyEffect: +15,
        resultLog: 'ตัวหนีบแม่เหล็กจับรางแน่นหนา ลิฟต์นิ่งสนิทพร้อมรับส่งผู้โดยสารชั้น 5',
      },
      {
        text: 'ประคองคันโยกด้วยกลไกธรรมดา (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -15,
        resultLog: 'แรงเหวี่ยงกระแทกผนังปล่องลิฟต์จนสัญญาณความปลอดภัยตกลงมาก',
      },
    ],
  },
  {
    templateId: 'PASSENGER_PANIC_IN_CABIN',
    title: 'ความตื่นตระหนกในห้องโดยสาร (Cabin Panic)',
    subtitle: 'ผู้โดยสารหลายคนในลิฟต์เริ่มหวาดระแวงกันเอง',
    description:
      'เมื่อมีผู้โดยสารหลายรายอยู่ในห้องโดยสารแคบๆ เสียงกระซิบกล่าวหาว่า "มีใครบางคนในนี้ไม่ใช่คน" ทำให้ความตึงเครียดพุ่งสูง!',
    weight: 9,
    triggerConditions: { minPassengersInCabin: 2 },
    caseId: 'CASE_06',
    evidenceId: 'c06_ev_missing_measurements',
    choices: [
      {
        text: 'เปิดระบบอินเตอร์คอมและไฟสีอุ่นปลอบขวัญ (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +10,
        resultLog: 'ผู้โดยสารสงบสติอารมณ์ลงได้และนั่งรอถึงชั้นปลายทางอย่างเป็นระเบียบ',
      },
      {
        text: 'สั่งให้ทุกคนเงียบและยืนหันหน้าออกประตู (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'ความหวาดระแวงยังคงคุกรุ่น ทำให้บรรยากาศในห้องโดยสารตึงเครียด',
      },
    ],
  },
  {
    templateId: 'B1_AUXILIARY_RELAY',
    title: 'สัญญาณไฟฉุกเฉินจากชั้นใต้ดิน (Sublevel Relay Pulse)',
    subtitle: 'หม้อแปลงสำรอง B1 ส่งสัญญาณกระแสไฟแทรกเข้ามอเตอร์',
    description:
      'แผงไฟแสดงสถานะห้องเครื่อง B1 กะพริบสีเขียวเชิญชวนให้ดึงพลังงานสำรองเข้าสู่ระบบลิฟต์',
    weight: 8,
    triggerConditions: { maxEnergy: 75 },
    choices: [
      {
        text: 'เชื่อมรีเลย์รับคลื่นประจุไฟสั้นๆ (ใช้ 0 พลังงาน)',
        energyCost: 0,
        safetyEffect: +5,
        resultLog: 'ระบบรับสัญญาณยืนยันตำแหน่งเครื่องปั่นไฟชั้น B1 พร้อมใช้งาน (+5 ความปลอดภัย)',
        revealsClueText: 'ระบบแจ้งเตือน: หากพลังงานเหลือน้อย ให้แวะจอดที่ชั้น B1 เพื่อดึงไฟสำรอง (+25 E)',
      },
      {
        text: 'ตัดสัญญาณแทรกเพื่อความปลอดภัย (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'ป้องกันไฟกระชากเข้าสู่แผงควบคุมเรียบร้อย',
      },
    ],
  },
  // === V0.4 CASE-LINKED & FUN AMBIENT EVENTS ===
  {
    templateId: 'CHILDREN_LAUGHTER_NO_CAMERA',
    title: 'เสียงเด็กหัวเราะนอกระยะกล้อง 2F (Blind-Spot Giggle)',
    subtitle: 'กล้องทางเดินชั้น 2 ว่างเปล่าแต่มีเสียงฝีเท้าเด็กวิ่งผ่าน',
    description:
      'จอ CCTV หน้าห้อง 206 จับภาพทางเดินอันว่างเปล่า แต่ไมโครโฟนกลับบันทึกเสียงเด็กวิ่งเล่นหัวเราะคิกคักวนรอบตู้เก็บยา!',
    weight: 8,
    triggerConditions: { floor: 2 },
    caseId: 'CASE_03',
    evidenceId: 'c03_ev_sedative_rx',
    choices: [
      {
        text: 'บันทึกคลื่นเสียงลงแฟ้มหลักฐานคดี (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +8,
        resultLog: 'คุณบันทึกพิกัดเสียงหน้าห้อง 206 สำเร็จ ความจริงใกล้เปิดเผยขึ้นอีกขั้น',
        revealsClueText: 'บันทึกเสียง 2F: เสียงเด็กจบลงตรงตู้เก็บเวชภัณฑ์เก่าหน้าห้อง 206',
      },
      {
        text: 'ปิดไมโครโฟนทางเดินแล้วตั้งสมาธิ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -5,
        resultLog: 'เสียงหัวเราะเบาลงแต่ยังคงความอึดอัดในบรรยากาศ',
      },
    ],
  },
  {
    templateId: 'DOOR_SCRATCHING',
    title: 'รอยขูดจากด้านในห้อง 305 (Ashen Scratching)',
    subtitle: 'เสียงเล็บครูดแผ่นปูนหน้าห้องปิดตายชั้น 3',
    description:
      'ทันทีที่ลิฟต์จอดชั้น 3 เสียงเล็บขูดดังก้องมาจากกำแพงปูนที่โบกทับห้อง 305 พร้อมกลิ่นเขม่าควันจางๆ!',
    weight: 8,
    triggerConditions: { floor: 3 },
    caseId: 'CASE_05',
    evidenceId: 'c05_ev_padlock_blueprint',
    choices: [
      {
        text: 'สแกนความร้อนโครงสร้างผนังห้อง 305 (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +8,
        resultLog: 'เครื่องสแกนบันทึกภาพแม่กุญแจที่ละลายหลังกำแพงปูนได้สำเร็จ',
        revealsClueText: 'สแกนความร้อน 305: พบแม่กุญแจเหล็กถูกล็อคจากภายนอกเมื่อ 20 ปีก่อน',
      },
      {
        text: 'เร่งปิดประตูและเลื่อนผ่านชั้นนี้ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'รอยเถ้าถ่านปลิวติดบานประตูลิฟต์ ทำให้เซ็นเซอร์มัวหมอง',
      },
    ],
  },
  {
    templateId: 'MIRROR_DELAY',
    title: 'เงาซักรีดหลังกระจกลิฟต์ B1 (Delayed Reflection)',
    subtitle: 'กระจกเงาหลังห้องโดยสารแสดงภาพต่างจากความจริง 2 วินาที',
    description:
      'เมื่อจอดใกล้ชั้น B1 เงาในกระจกหลังห้องโดยสารกลับเห็นหญิงสาวก้มหน้ายืนร้องไห้อยู่ทั้งที่ลิฟต์ไม่มีใคร!',
    weight: 8,
    triggerConditions: { floor: 0 },
    caseId: 'CASE_07',
    evidenceId: 'c07_ev_mirror_scratch_note',
    choices: [
      {
        text: 'เปิดไฟแฟลชไล่เงาและบันทึกภาพอ้างอิง (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +8,
        resultLog: 'แสงจ้าเผยตัวอักษรที่ถูกขูดไว้ข้างขอบกระจกชั้น B1 ชัดเจน',
        revealsClueText: 'ข้อความบนกระจก B1: "หนูไม่ได้ขโมยแหวน ช่วยเปิดประตูด้วย"',
      },
      {
        text: 'หันหลังให้กระจกและไม่มองมัน (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -10,
        resultLog: 'รอยนิ้วมือเปียกเย็นปรากฏบนกระจกด้านในอย่างน่าขนลุก',
      },
    ],
  },
  {
    templateId: 'INTERCOM_DOUBLE_VOICE',
    title: 'เสียงซ้ำสองชั้นในอินเตอร์คอม (Double Voice Echo)',
    subtitle: 'อินเตอร์คอมห้อง 208 ส่งเสียงพูดประโยคเดียวกับคุณพร้อมกัน',
    description:
      'ทันทีที่คุณรายงานสถานะผ่านไมค์ เสียงทุ้มเรียบที่เหมือนเสียงของคุณทุกคำกลับพูดตามออกมาจากลำโพงชั้น 2!',
    weight: 7,
    triggerConditions: { floor: 2 },
    caseId: 'CASE_09',
    evidenceId: 'c09_ev_double_scan_log',
    choices: [
      {
        text: 'สลับคลื่นรบกวนตรวจจับการสวมรอย (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +8,
        resultLog: 'ตรวจพบสัญญาณคีย์การ์ดซ้ำซ้อนหน้าห้อง 208 เพื่อเตือนภัยแขก',
        revealsClueText: 'สัญญาณ 208: พบการใช้บัตรแขกซ้ำสองใบในระยะเวลาห่างกันไม่ถึง 10 วินาที',
      },
      {
        text: 'ปิดสวิตช์ไมโครโฟนชั่วคราว (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -8,
        resultLog: 'เสียงกระซิบเลียนแบบยังคงดังก้องอยู่ในความเงียบ',
      },
    ],
  },
  {
    templateId: 'STRANGE_OBJECT',
    title: 'เทปคาสเซ็ตต์ตกหน้าแผงควบคุม (Forgotten Cassette)',
    subtitle: 'มีม้วนเทปเก่าหล่นอยู่ตรงรางประตูลิฟต์ชั้น 1',
    description:
      'เทปบันทึกเสียงขนาดเล็กติดป้ายชื่อนักข่าวสืบสวนตกอยู่บนพื้น มีคราบฝุ่นเกาะแต่ยังใช้งานได้',
    weight: 8,
    triggerConditions: { minTurn: 4 },
    caseId: 'CASE_10',
    evidenceId: 'c10_ev_press_clearance',
    choices: [
      {
        text: 'เก็บม้วนเทปใส่ช่องอ่านข้อมูลระบบ (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +5,
        resultLog: 'ไฟล์เสียงเปิดเผยรายชื่อคนรับสินบนปิดบังคดีคนหายในโรงแรม',
        revealsClueText: 'บันทึกเทป: เอ่ยถึงเครือข่ายฟอกเงินที่ตามเก็บนักข่าวในกะดึก',
      },
      {
        text: 'เขี่ยม้วนเทปออกจากรางประตู (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: 0,
        resultLog: 'ประตูปิดสนิทตามปกติโดยไม่เกิดเหตุขัดข้อง',
      },
    ],
  },
  {
    templateId: 'ELEVATOR_STALL',
    title: 'ลิฟต์ค้างพร้อมเสียงสวดย้อนหลัง (Inverted Chant Stall)',
    subtitle: 'เบรกแม่เหล็กติดขัดระหว่างชั้น 4–5 ท่ามกลางกลิ่นธูปไหม้',
    description:
      'ลิฟต์กระตุกหยุดกลางปล่อง พร้อมเสียงสวดมนต์ที่อ่านสลับคำจากหลังไปหน้าดังแผ่วจากช่องแอร์!',
    weight: 7,
    triggerConditions: { floor: 4 },
    caseId: 'CASE_13',
    evidenceId: 'c13_ev_reverse_chant_log',
    choices: [
      {
        text: 'กระตุ้นมอเตอร์ตัดคลื่นรบกวน (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +10,
        resultLog: 'คลื่นเสียงสวดแปลกประหลาดขาดหายไป ลิฟต์กลับสู่ความเร็วปกติ',
      },
      {
        text: 'รอให้ระบบรีเลย์รีเซ็ตตัวเอง (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -12,
        resultLog: 'ความสั่นสะเทือนทำให้หลอดไฟเพดานกะพริบดับไปหนึ่งดวง',
      },
    ],
  },
  {
    templateId: 'CONTROL_ROOM_LOCKDOWN',
    title: 'คำสั่งล็อคดาวน์ห้องควบคุมชั้น 5 (Ledger Lockdown)',
    subtitle: 'มีคนพยายามสั่งลบประวัติกล้องวงจรปิดทั้งหมดจากเทอร์มินัล 5F',
    description:
      'หน้าจอแจ้งเตือนว่าบัญชีผู้บริหารระดับสูงกำลังป้อนรหัสล้างข้อมูลบันทึกการเดินลิฟต์ 10 ปีย้อนหลัง!',
    weight: 7,
    triggerConditions: { floor: 5 },
    isCritical: true,
    caseId: 'CASE_14',
    evidenceId: 'c14_ev_control_room_memo',
    choices: [
      {
        text: 'สำรองไฟล์ข้อมูลทั้งหมดเข้าแผงลิฟต์ Car #4 (ใช้ 10 พลังงาน)',
        energyCost: 10,
        safetyEffect: +12,
        resultLog: 'คุณสำรองสมุดบันทึกการเดินลิฟต์และเปิดโปงรหัสผู้บริหารสำเร็จ!',
        revealsClueText: 'หลักฐานชั้น 5: บันทึกคำสั่งตัดเบรกลิฟต์ Car #4 ถูกดึงมาเก็บไว้แล้ว',
      },
      {
        text: 'ปล่อยให้ระบบถูกลบเพื่อรักษาพลังงาน (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: -15,
        resultLog: 'ข้อมูลบางส่วนสูญหายและระบบรักษาความปลอดภัยแจ้งเตือนผิดพลาด',
      },
    ],
  },
  {
    templateId: 'SPILLED_NOODLE_BROTH',
    title: 'น้ำซุปก๋วยเตี๋ยวหกบนพรมลิฟต์ (Midnight Delivery Spill)',
    subtitle: 'กลิ่นต้มยำหอมฉุยตัดบรรยากาศสยองขวัญกลางดึก',
    description:
      'ถุงน้ำซุปร้อนๆ จากออร์เดอร์ตีสองซึมเลอะมุมพื้นลิฟต์ ทำเอาบรรยากาศหลอนๆ กลายเป็นร้านก๋วยเตี๋ยวชั่วคราว',
    weight: 9,
    triggerConditions: { minTurn: 4 },
    choices: [
      {
        text: 'เปิดพัดลมดูดกลิ่นและหยิบกระดาษทิชชู่เช็ด (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: +5,
        resultLog: 'ความหอมอุ่นๆ ของมะนาวพริกสดช่วยลดความตึงเครียดให้คุณยิ้มออกได้เล็กน้อย (+5 ความปลอดภัย)',
      },
      {
        text: 'ฉีดสเปรย์ดับกลิ่นอัตโนมัติ (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +8,
        resultLog: 'ห้องโดยสารสะอาดหอมสดชื่นราวกับโรงแรม 5 ดาวอีกครั้ง',
      },
    ],
  },
  {
    templateId: 'LOST_KEYCARD_PANIC',
    title: 'แขกทำคีย์การ์ดหล่นลงช่องร่องประตูลิฟต์ (Keycard Slot Rescue)',
    subtitle: 'วิทยุสื่อสารจากเคาน์เตอร์ขอความช่วยเหลือด่วน',
    description:
      'แขกขี้ลืมทำคีย์การ์ดหล่นข้างขอบประตูลิฟต์ชั้น 2 เคาน์เตอร์ฝากเช็คว่ามันติดอยู่ตรงรางประตูหรือเปล่า',
    weight: 9,
    triggerConditions: { floor: 2 },
    choices: [
      {
        text: 'ใช้ไฟฉายและคีมหนีบหยิบคืนให้เคาน์เตอร์ (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: +6,
        resultLog: 'คุณเก็บคีย์การ์ดคืนให้พนักงานต้อนรับสำเร็จ ได้รับคำชมเชย (+6 ความปลอดภัย)',
      },
      {
        text: 'เปิดไฟสปอตไลต์ส่องรางลิฟต์ละเอียด (ใช้ 5 พลังงาน)',
        energyCost: 5,
        safetyEffect: +10,
        resultLog: 'ไม่เพียงเจอคีย์การ์ด แต่ยังตรวจพบน็อตหลวมและขันแน่นให้ปลอดภัยกว่าเดิม (+10 ความปลอดภัย)',
      },
    ],
  },
  {
    templateId: 'KARAOKE_HUM_3F',
    title: 'เสียงฮัมเพลงลูกทุ่งจากห้องพักพนักงาน (Breakroom Hum)',
    subtitle: 'ที่แท้ไม่ใช่ผี... แค่ รปภ. กะดึกเปิดวิทยุคลายง่วง',
    description:
      'เสียงร้องฮัมเพลงยานคางดังก้องในปล่องลิฟต์จนน่ากลัว แต่พอตั้งใจฟังกลับเป็นเพลงลูกทุ่งคลาสสิกจากวิทยุพกพาของลุงยาม!',
    weight: 9,
    triggerConditions: { floor: 1 },
    choices: [
      {
        text: 'กดอินเตอร์คอมทักทายลุงยามให้หายง่วง (ไม่ใช้พลังงาน)',
        energyCost: 0,
        safetyEffect: +6,
        resultLog: 'ลุงยามหัวเราะร่าตอบกลับมา ทำให้ความอึดอัดในกะดึกเบาลงมาก (+6 ความปลอดภัย)',
      },
      {
        text: 'ส่งสัญญาณไฟทักทายผ่านระบบควบคุม (ใช้ 3 พลังงาน)',
        energyCost: 3,
        safetyEffect: +8,
        resultLog: 'การทำงานร่วมกับทีมกะดึกราบรื่นและขวัญกำลังใจดีขึ้นมาก',
      },
    ],
  },
];
