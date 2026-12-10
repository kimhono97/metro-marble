import { describe, expect, it } from 'vitest';
import { AVAILABLE_LOCALES, formatCurrency } from '../src/i18n';
import { CITY_MAPS } from '../src/maps';
import type { LocaleCode, LocalizedText } from '../src/core/types';

/**
 * `LocalizedText` is a Partial record, so the compiler cannot catch a locale that was
 * forgotten: the UI would silently fall back to the map's Korean base text. Every map
 * entry that is localized at all must therefore be localized into every active locale
 * other than the Korean base text.
 */
// Map base text (name, title, …) is Korean, so `ko` may be omitted and falls back to it.
const LOCALES = AVAILABLE_LOCALES.map((l) => l.code).filter((code) => code !== 'ko');

function missingLocales<T>(
  label: string,
  text: LocalizedText<T> | undefined,
  isFilled: (v: T) => boolean
): string[] {
  if (!text || Object.keys(text).length === 0) return [];
  return LOCALES.filter((loc) => {
    const v = text[loc as LocaleCode];
    return v === undefined || !isFilled(v);
  }).map((loc) => `${label} [${loc}]`);
}

const nonEmpty = (s: string) => s.trim().length > 0;

describe('City map i18n covers every active locale', () => {
  for (const map of CITY_MAPS) {
    it(`${map.id}: map, operators, lines, zones, stations, waterways and cards`, () => {
      const missing: string[] = [];
      missing.push(...missingLocales('map', map.i18n, (v) => nonEmpty(v.name) && nonEmpty(v.subtitle)));
      const enPool = map.operatorNames?.en?.aiPool.length ?? 0;
      missing.push(
        ...missingLocales(
          'operatorNames',
          map.operatorNames,
          (v) => nonEmpty(v.defaultHuman) && nonEmpty(v.defaultGuest) && v.aiPool.length === enPool
        )
      );
      for (const line of map.lines) missing.push(...missingLocales(`line ${line.id}`, line.i18n, nonEmpty));
      for (const zone of map.zones) missing.push(...missingLocales(`zone ${zone.id}`, zone.i18n, nonEmpty));
      for (const st of Object.values(map.stations)) {
        missing.push(...missingLocales(`station ${st.id}`, st.i18n, (v) => nonEmpty(v.name)));
      }
      for (const w of map.waterways) missing.push(...missingLocales(`waterway ${w.id}`, w.i18n, nonEmpty));
      for (const wb of map.waterBodies ?? []) {
        missing.push(...missingLocales(`waterBody ${wb.id}`, wb.i18n, nonEmpty));
      }
      for (const card of map.cards) {
        missing.push(...missingLocales(`card ${card.id}`, card.i18n, (v) => nonEmpty(v.title) && nonEmpty(v.text)));
      }
      expect(missing).toEqual([]);
    });
  }

  // The per-entry check above skips entries with no i18n at all, so maps that are known to
  // be fully localized also assert that every node (cells and dots alike) carries i18n.
  for (const mapId of ['moscow', 'seoul', 'singapore', 'london', 'berlin', 'delhi', 'madrid', 'newyork', 'mexicocity', 'bangkok', 'paris', 'riyadh', 'cairo', 'casablanca', 'saopaulo', 'sydney', 'santiago', 'taipei', 'milan']) {
    it(`the ${mapId} map is localized in full (cells and dots alike)`, () => {
      const map = CITY_MAPS.find((m) => m.id === mapId)!;
      for (const st of Object.values(map.stations)) {
        expect(st.i18n, `${mapId} station ${st.id} has i18n`).toBeDefined();
      }
      for (const card of map.cards) expect(card.i18n, `${mapId} card ${card.id} has i18n`).toBeDefined();
    });
  }
});

describe('Russian currency formatting', () => {
  const moscow = CITY_MAPS.find((m) => m.id === 'moscow')!;
  const nb = ' ';

  it('puts the scale word and the symbol after the number', () => {
    // 300 core units × ₽5,000,000 = ₽1.5bn
    expect(formatCurrency(300, moscow, 'ru')).toBe(`1,5${nb}млрд${nb}₽`);
    expect(formatCurrency(50, moscow, 'ru')).toBe(`250${nb}млн${nb}₽`);
    expect(formatCurrency(-50, moscow, 'ru')).toBe(`-250${nb}млн${nb}₽`);
    expect(formatCurrency(0, moscow, 'ru')).toBe(`0${nb}₽`);
  });
});

describe('German currency formatting', () => {
  const berlin = CITY_MAPS.find((m) => m.id === 'berlin')!;
  const nb = ' ';

  it('uses a decimal comma, Mio./Mrd. and the symbol after the number', () => {
    expect(formatCurrency(1500, berlin, 'de')).toBe(`90${nb}Mio.${nb}€`);
    expect(formatCurrency(25, berlin, 'de')).toBe(`1,5${nb}Mio.${nb}€`);
    expect(formatCurrency(20000, berlin, 'de')).toBe(`1,2${nb}Mrd.${nb}€`);
    expect(formatCurrency(1, berlin, 'de')).toBe(`60.000${nb}€`);
    expect(formatCurrency(-50, berlin, 'de')).toBe(`-3${nb}Mio.${nb}€`);
    expect(formatCurrency(0, berlin, 'de')).toBe(`0${nb}€`);
  });
});

describe('Hindi currency formatting', () => {
  // A rupee board at ₹6,000,000 (60 lakh) per core unit
  const base = CITY_MAPS.find((m) => m.id === 'berlin')!;
  const rupee = { ...base, currency: { code: 'INR', symbol: '₹', unitValue: 6_000_000 } };

  it('uses lakh and crore with Indian digit grouping and the symbol first', () => {
    expect(formatCurrency(1, rupee, 'hi')).toBe('₹60 लाख');
    expect(formatCurrency(2, rupee, 'hi')).toBe('₹1.2 करोड़');
    expect(formatCurrency(1500, rupee, 'hi')).toBe('₹900 करोड़');
    expect(formatCurrency(-50, rupee, 'hi')).toBe('-₹30 करोड़');
    expect(formatCurrency(0, rupee, 'hi')).toBe('₹0');
    // Other cities keep their own symbol; large amounts group the Indian way
    expect(formatCurrency(1500, CITY_MAPS.find((m) => m.id === 'seoul')!, 'hi')).toBe('₩15,000 करोड़');
    expect(formatCurrency(250_000, rupee, 'hi')).toBe('₹1,50,000 करोड़');
  });
});

describe('Mexican peso formatting', () => {
  const mexico = CITY_MAPS.find((m) => m.id === 'mexicocity')!;
  const nb = ' ';

  it('writes MX$ amounts the way the card texts do', () => {
    expect(formatCurrency(50, mexico, 'en')).toBe('MX$50M');
    expect(formatCurrency(15, mexico, 'es')).toBe(`15${nb}M${nb}MX$`);
    expect(formatCurrency(150, mexico, 'ja')).toBe('MX$1.5億');
    expect(formatCurrency(25, mexico, 'hi')).toBe('MX$2.5 करोड़');
    expect(mexico.cards.find((c) => c.id === 'mx-news-7')!.i18n!.en!.text).toBe('Collect MX$50M.');
    expect(mexico.cards.find((c) => c.id === 'mx-news-16')!.i18n!.es!.text).toBe('Paga 15 M MX$.');
  });
});

describe('Thai currency formatting', () => {
  const bangkok = CITY_MAPS.find((m) => m.id === 'bangkok')!;

  it('puts the baht sign first and counts in ล้าน (millions) with grouped digits', () => {
    // ฿2,000,000 per core unit
    expect(formatCurrency(60, bangkok, 'th')).toBe('฿120 ล้าน');
    expect(formatCurrency(1500, bangkok, 'th')).toBe('฿3,000 ล้าน');
    expect(formatCurrency(1, bangkok, 'th')).toBe('฿2 ล้าน');
    expect(formatCurrency(-25, bangkok, 'th')).toBe('-฿50 ล้าน');
    expect(formatCurrency(0, bangkok, 'th')).toBe('฿0');
    // Below a million the full grouped amount; other cities keep their own symbol
    const small = { ...bangkok, currency: { code: 'THB', symbol: '฿', unitValue: 5_000 } };
    expect(formatCurrency(100, small, 'th')).toBe('฿500,000');
    expect(formatCurrency(1500, CITY_MAPS.find((m) => m.id === 'newyork')!, 'th')).toBe('$90 ล้าน');
  });
});

describe('Arabic currency formatting', () => {
  const newyork = CITY_MAPS.find((m) => m.id === 'newyork')!;
  const seoul = CITY_MAPS.find((m) => m.id === 'seoul')!;

  it('writes Western digits, then مليون / مليار, then the symbol, with the sign kept left of the digits', () => {
    expect(formatCurrency(1500, newyork, 'ar')).toBe('90 مليون $');
    expect(formatCurrency(1500, seoul, 'ar')).toBe('150 مليار ₩');
    expect(formatCurrency(-25, newyork, 'ar')).toBe('\u200e-1.5 مليون $');
    expect(formatCurrency(25, newyork, 'ar', { showSign: true })).toBe('\u200e+1.5 مليون $');
    expect(formatCurrency(0, newyork, 'ar')).toBe('0 $');
    const small = { ...newyork, currency: { code: 'USD', symbol: '$', unitValue: 5_000 } };
    expect(formatCurrency(100, small, 'ar')).toBe('500,000 $');
    // the Saudi riyal is written ر.س in Arabic
    const sar = { ...newyork, currency: { code: 'SAR', symbol: 'SAR', unitValue: 200_000 } };
    expect(formatCurrency(60, sar, 'ar')).toBe('12 مليون ر.س');
    // and the Moroccan dirham د.م. (MAD 500,000 per core unit)
    const casablanca = CITY_MAPS.find((m) => m.id === 'casablanca')!;
    expect(formatCurrency(1500, casablanca, 'ar')).toBe('750 مليون د.م.');
    expect(formatCurrency(15, casablanca, 'ar')).toBe('7.5 مليون د.م.');
  });
});

describe('Portuguese currency formatting', () => {
  const saopaulo = CITY_MAPS.find((m) => m.id === 'saopaulo')!;
  const newyork = CITY_MAPS.find((m) => m.id === 'newyork')!;
  const seoul = CITY_MAPS.find((m) => m.id === 'seoul')!;
  const nb = '\u00a0';

  it('puts the symbol first, writes a decimal comma and counts in mi / bi (Brazilian convention)', () => {
    // R$ 300,000 per core unit
    expect(formatCurrency(1500, saopaulo, 'pt')).toBe(`R$${nb}450${nb}mi`);
    expect(formatCurrency(15, saopaulo, 'pt')).toBe(`R$${nb}4,5${nb}mi`);
    expect(formatCurrency(1, saopaulo, 'pt')).toBe(`R$${nb}300.000`);
    expect(formatCurrency(-25, saopaulo, 'pt')).toBe(`-R$${nb}7,5${nb}mi`);
    expect(formatCurrency(25, saopaulo, 'pt', { showSign: true })).toBe(`+R$${nb}7,5${nb}mi`);
    expect(formatCurrency(0, saopaulo, 'pt')).toBe(`R$${nb}0`);
    expect(formatCurrency(1500, newyork, 'pt')).toBe(`$${nb}90${nb}mi`);
    expect(formatCurrency(1500, seoul, 'pt')).toBe(`₩${nb}150${nb}bi`);
    // and the other locales show the real
    expect(formatCurrency(1500, saopaulo, 'en')).toBe('R$450M');
    expect(saopaulo.cards.find((c) => c.id === 'sp-news-7')!.i18n!.pt!.text).toBe(`Receba R$${nb}15${nb}mi.`);
  });
});

describe('Italian currency formatting', () => {
  const milan = CITY_MAPS.find((m) => m.id === 'milan')!;
  const seoul = CITY_MAPS.find((m) => m.id === 'seoul')!;
  const nb = '\u00a0';

  it('uses a decimal comma, mln / mld and the symbol after the number', () => {
    // EUR 60,000 per core unit
    expect(formatCurrency(1500, milan, 'it')).toBe(`90${nb}mln${nb}€`);
    expect(formatCurrency(25, milan, 'it')).toBe(`1,5${nb}mln${nb}€`);
    expect(formatCurrency(1, milan, 'it')).toBe(`60.000${nb}€`);
    expect(formatCurrency(20000, milan, 'it')).toBe(`1,2${nb}mld${nb}€`);
    expect(formatCurrency(-50, milan, 'it')).toBe(`-3${nb}mln${nb}€`);
    expect(formatCurrency(0, milan, 'it')).toBe(`0${nb}€`);
    expect(formatCurrency(1500, seoul, 'it')).toBe(`150${nb}mld${nb}₩`);
    expect(milan.cards.find((c) => c.id === 'mi-news-7')!.i18n!.it!.text).toBe(`Ricevi 3${nb}mln${nb}€.`);
  });
});

describe('Spanish currency formatting', () => {
  const madrid = CITY_MAPS.find((m) => m.id === 'madrid')!;
  const nb = ' ';

  it('uses a decimal comma, M / MM and the symbol after the number', () => {
    expect(formatCurrency(1500, madrid, 'es')).toBe(`90${nb}M${nb}€`);
    expect(formatCurrency(25, madrid, 'es')).toBe(`1,5${nb}M${nb}€`);
    expect(formatCurrency(20000, madrid, 'es')).toBe(`1,2${nb}MM${nb}€`);
    expect(formatCurrency(-50, madrid, 'es')).toBe(`-3${nb}M${nb}€`);
    expect(formatCurrency(0, madrid, 'es')).toBe(`0${nb}€`);
  });
});

/**
 * Generated player names (default human/guest and the AI pool) are fictional operators.
 * They must not borrow a real transit operator's brand: the in-game operator is fined,
 * suspended and taken over, which must not read as something the real company did.
 * Line names that contain an operator (e.g. Tokyo Metro Ginza Line) are not checked here.
 */
const REAL_OPERATOR_BRANDS = [
  // Seoul / Korea
  '서울메트로', 'Seoul Metro', 'ソウルメトロ', '首尔地铁', '首爾地鐵', 'Сеульское метро',
  '서울교통공사', '코레일', 'KORAIL', 'Korail',
  // Tokyo / Japan
  '도쿄메트로', 'Tokyo Metro', '東京メトロ', '东京地铁', '東京地鐵', 'Токио Метро',
  '도에이', 'Toei', '都営', 'JR東日本', 'JR East',
  // Beijing / China
  '베이징지하철', 'Beijing Subway', '北京地下鉄', '北京地铁', '北京地鐵', 'Пекинское метро',
  'BJMTR', 'MTR', '京港', '징강',
  // Moscow / Russia
  '모스크바메트로', 'Moscow Metro', 'モスクワ地下鉄', '莫斯科地铁', '莫斯科地鐵',
  'Московский метрополитен', 'Московское метро', 'РЖД', 'RZD',
  // Singapore
  'SMRT', 'SBS Transit', 'SBS트랜짓', 'SBS交通', 'SBSトランジット',
  // London
  'TfL', 'Transport for London', 'London Underground', '런던 지하철', 'ロンドン地下鉄', '伦敦地铁', '倫敦地鐵',
  'Лондонское метро', 'Arriva', 'Go-Ahead', 'Network Rail',
  // Berlin / Germany
  'BVG', 'Berliner Verkehrsbetriebe', 'S-Bahn Berlin', 'Deutsche Bahn', 'DB Regio', 'VBB', 'ODEG',
  '베를린 교통공사', 'ベルリン交通局', '柏林交通公司', '柏林交通公司', 'Берлинские транспортные предприятия',
  // Delhi / India
  'DMRC', 'Delhi Metro', '델리 메트로', '델리메트로', 'デリーメトロ', 'デリー・メトロ', '德里地铁', '德里地鐵', 'Метро Дели',
  'दिल्ली मेट्रो', 'NCRTC', 'Namo Bharat', 'नमो भारत', 'Rapid Metro', 'Indian Railways', 'भारतीय रेल',
  // Madrid / Spain
  'Metro de Madrid', 'Renfe', 'RENFE', 'EMT Madrid', 'CRTM', '마드리드 메트로', 'マドリード地下鉄', '马德里地铁', '馬德里地鐵',
  // New York / USA
  'MTA', 'NYC Transit', 'New York City Transit', 'NYC Ferry', 'PATH', 'LIRR', 'Long Island Rail Road', 'Metro-North',
  'Amtrak', 'NJ Transit', 'Staten Island Railway', '뉴욕 지하철', '뉴욕 메트로', 'ニューヨーク市地下鉄', '纽约地铁', '紐約地鐵',
  'Нью-Йоркский метрополитен',
  // Mexico City / Mexico
  'STC', 'Sistema de Transporte Colectivo', 'Metro CDMX', 'Metrobús', 'Metrobus', 'Tren Ligero', 'Cablebús',
  'Suburbano', 'Trolebús', 'Mexibús', 'RTP', 'ADO', 'AICM', 'Interurbano', '멕시코시티 메트로', 'メキシコシティ地下鉄',
  '墨西哥城地铁', '墨西哥城地鐵', 'Метро Мехико',
  // Riyadh / Saudi Arabia
  'Riyadh Metro', 'Riyadh Bus', 'قطار الرياض', 'مترو الرياض', 'حافلات الرياض', 'RCRC', 'CAMCO', 'SAPTCO', 'سابتكو', 'RATP',
  'Alstom', 'Darb', 'درب', 'Saudi Railway', 'メトロ・リヤド', '리야드 메트로', '利雅得地铁', '利雅得地鐵',
  // São Paulo / Brazil
  'Metrô de São Paulo', 'Metrô SP','CPTM', 'Motiva', 'ViaQuatro', 'ViaMobilidade', 'Trivia', 'TIC Trens', 'Linha Uni',
  'SPTrans', 'EMTU', 'Bilhete Único', 'CCR', 'Companhia do Metropolitano', '상파울루 메트로', 'サンパウロ地下鉄',
  '圣保罗地铁', '聖保羅地鐵', 'Метрополитен Сан-Паулу',
  // Casablanca / Morocco
  'Casa Tramway', 'Casatramway', 'Casabusway', 'Casa Transports', 'RATP Dev', 'ONCF', 'Al Boraq', 'البراق',
  'Al Bidaoui', 'البيضاوي', 'Alsa', "M'dina Bus", 'CTM', 'Supratours', 'ترامواي الدار البيضاء', '카사 트램',
  'カサ・トラムウェイ', '卡萨有轨电车', '卡薩路面電車',
  // Sydney / Australia
  'Sydney Trains', 'Sydney Metro', 'NSW TrainLink', 'Transport for NSW', 'TfNSW', 'Sydney Ferries', 'Opal', 'Transdev',
  'Keolis Downer', 'CityRail', 'Busways', 'Waratah', '시드니 트레인', '시드니 메트로', 'シドニー・トレインズ', 'シドニーメトロ',
  '悉尼火车', '悉尼地铁', '雪梨鐵路', '雪梨捷運', 'Сиднейское метро',
  // Bangkok / Thailand
  'BTS', 'BTSC', 'BEM', 'MRTA', 'SRT', 'Airport Rail Link', 'Asia Era One', 'Chao Phraya Express', 'Skytrain', 'Rabbit',
  'รถไฟฟ้ามหานคร', 'บีทีเอส', 'การรถไฟแห่งประเทศไทย', 'เรือด่วนเจ้าพระยา', 'แอร์พอร์ต เรล ลิงก์', '방콕 메트로', 'バンコク・メトロ',
  // Santiago / Chile
  'Metro de Santiago', 'EFE', 'Red Movilidad', 'Transantiago', 'TurBus', '산티아고 메트로', 'サンティアゴ地下鉄',
  '圣地亚哥地铁', '聖地牙哥地鐵', 'Метро Сантьяго',
  // Taipei / Taiwan
  'Taipei Metro', 'TRTC', 'New Taipei Metro', 'NTMC', 'Taoyuan Metro', 'EasyCard', 'iPASS', 'THSR', 'Taiwan Railway',
  '台北捷運', '臺北捷運', '台北捷运', '新北捷運', '桃園捷運', '悠遊卡', '一卡通', '台鐵', '臺鐵', '高鐵', '타이베이 첩운',
  '타이베이 메트로', '台北メトロ', 'Метро Тайбэя',
  // Milan / Italy
  'ATM', 'Azienda Trasporti Milanesi', 'Metropolitana Milanese', 'Metropolitana di Milano', 'Trenord', 'FNM',
  'Ferrovienord', 'Trenitalia', 'Italo', 'Frecciarossa', 'Milano Serravalle', '밀라노 메트로', 'ミラノ地下鉄', '米兰地铁',
  '米蘭地鐵', 'Миланский метрополитен',
];

describe('Generated operator names avoid real operator brands', () => {
  for (const map of CITY_MAPS) {
    it(`${map.id} operator names are fictional`, () => {
      const hits: string[] = [];
      for (const [loc, names] of Object.entries(map.operatorNames ?? {})) {
        if (!names) continue;
        for (const name of [names.defaultHuman, names.defaultGuest, ...names.aiPool]) {
          const brand = REAL_OPERATOR_BRANDS.find((b) => name.includes(b));
          if (brand) hits.push(`[${loc}] ${name} (${brand})`);
        }
      }
      expect(hits).toEqual([]);
    });
  }
});

describe('Three-act BGM styles cover every active locale', () => {
  for (const map of CITY_MAPS) {
    if (!map.bgm?.acts) continue;
    it(`${map.id} names the style of every act in every locale (ko included)`, () => {
      const missing = AVAILABLE_LOCALES.flatMap(({ code }) =>
        (['A', 'B', 'C'] as const)
          .filter((act) => !map.bgm?.actStyles?.[code]?.[act]?.trim())
          .map((act) => `${code}.${act}`)
      );
      expect(missing).toEqual([]);
    });
  }
});

describe('French currency formatting', () => {
  const paris = CITY_MAPS.find((m) => m.id === 'paris')!;
  const nb = '\u00a0';
  const nnb = '\u202f';

  it('uses a decimal comma, M / Md and the symbol after the number', () => {
    // €60,000 per core unit
    expect(formatCurrency(1500, paris, 'fr')).toBe(`90${nb}M${nb}€`);
    expect(formatCurrency(25, paris, 'fr')).toBe(`1,5${nb}M${nb}€`);
    expect(formatCurrency(20000, paris, 'fr')).toBe(`1,2${nb}Md${nb}€`);
    expect(formatCurrency(-50, paris, 'fr')).toBe(`-3${nb}M${nb}€`);
    expect(formatCurrency(0, paris, 'fr')).toBe(`0${nb}€`);
    // Below a million the full amount, grouped with a narrow no-break space
    expect(formatCurrency(1, paris, 'fr')).toBe(`60${nnb}000${nb}€`);
    // Other cities keep their own symbol
    expect(formatCurrency(50, CITY_MAPS.find((m) => m.id === 'seoul')!, 'fr')).toBe(`5${nb}Md${nb}₩`);
    expect(formatCurrency(15, CITY_MAPS.find((m) => m.id === 'mexicocity')!, 'fr')).toBe(`15${nb}M${nb}MX$`);
    // A symbol written in letters also goes last (SAR 200,000 per core unit)
    const riyadh = CITY_MAPS.find((m) => m.id === 'riyadh')!;
    expect(formatCurrency(60, riyadh, 'fr')).toBe(`12${nb}M${nb}SAR`);
    expect(formatCurrency(3, riyadh, 'fr')).toBe(`600${nnb}000${nb}SAR`);
    // MAD 500,000 per core unit
    const casablanca = CITY_MAPS.find((m) => m.id === 'casablanca')!;
    expect(formatCurrency(1500, casablanca, 'fr')).toBe(`750${nb}M${nb}MAD`);
    expect(formatCurrency(15, casablanca, 'fr')).toBe(`7,5${nb}M${nb}MAD`);
    // A$ 90,000 per core unit
    const sydney = CITY_MAPS.find((m) => m.id === 'sydney')!;
    expect(formatCurrency(1500, sydney, 'fr')).toBe(`135${nb}M${nb}A$`);
    expect(formatCurrency(15, sydney, 'fr')).toBe(`1,35${nb}M${nb}A$`);
    expect(formatCurrency(1500, sydney, 'en')).toBe('A$135M');
    expect(formatCurrency(5, sydney, 'en')).toBe('A$450K');
  });
});
