import {
  CardSpec,
  CityMapSpec,
  DeedSpec,
  StationSpec,
  SubwayLineSpec,
  ZoneSpec,
} from '../../core/types';
import {
  BERLIN_BGM_ACT_STYLES,
  BERLIN_CARD_I18N,
  BERLIN_LINE_I18N,
  BERLIN_MAP_I18N,
  BERLIN_OPERATOR_NAMES,
  BERLIN_STATION_I18N,
  BERLIN_WATER_I18N,
  BERLIN_ZONE_I18N,
} from './berlinI18n';

/**
 * Berlin — the S-Bahn Ringbahn (S41/S42) loop with the U-Bahn lines U1–U9, the Stadtbahn
 * (S3/S5/S7/S9), the north–south S-Bahn tunnel (S1, with S2/S25/S26 to Südkreuz) and the S15
 * (opened 15 June 2026: Gesundbrunnen – Wedding – Hauptbahnhof).
 *
 * Every non-loop line ends on the Ring or at an interchange (the engine has no dead-end
 * turnback), and almost every line already runs Ring-to-Ring. Only the U1 is cut short: it ends at
 * Wittenbergplatz (U2/U3) because Uhlandstraße is a dead end, so Kurfürstendamm stays on the board
 * as a U9 stop. The U3 is drawn only where it leaves the shared U1 trunk at Wittenbergplatz.
 * Everything outside the Ring (Spandau, Pankow, the airport branches, trams) stays off the board.
 * Perleberger Brücke (S15, planned for 2029) and Französische Straße (closed 2020) are not
 * stations today; Anton-Wilhelm-Amo-Straße is the former Mohrenstraße (renamed 2025).
 *
 * Coordinates: Wikidata P625 (CC0), U-Bahn / S-Bahn station items. Transfer complexes are merged
 * into one cell: on the Ring the cell keeps the Ring stop (Messe Nord/ZOB also takes the U2's
 * Kaiserdamm, a ~260 m signposted transfer); elsewhere it sits at the centroid of the merged
 * platforms (Charlottenburg + Wilmersdorfer Straße, the three Yorckstraße stations, Warschauer
 * Straße, Zoo, Alexanderplatz, Friedrichstraße, Potsdamer Platz, Brandenburger Tor,
 * Jannowitzbrücke). Omitted stops (dots) record their real lat/lng; on the board they are drawn on
 * the straight interpolation between kept cells, like every other city map. Spittelmarkt is kept
 * as a cell so the U2 bends south of the U5 between Alexanderplatz and Stadtmitte.
 */
const CELL_GEO: Record<string, { name: string; fullName: string; lat: number; lng: number }> = {
  // Ringbahn
  westkreuz: { name: '베스트크로이츠', fullName: '베스트크로이츠', lat: 52.5011, lng: 13.2839 }, // Westkreuz
  messe_nord: { name: '메세 노르트/ZOB', fullName: '메세 노르트/ZOB·카이저담', lat: 52.5078, lng: 13.2836 }, // Messe Nord/ZOB — U2 Kaiserdamm merged
  jungfernheide: { name: '융페른하이데', fullName: '융페른하이데', lat: 52.5304, lng: 13.2994 }, // Jungfernheide
  westhafen: { name: '베스트하펜', fullName: '베스트하펜', lat: 52.536, lng: 13.344 }, // Westhafen
  wedding: { name: '베딩', fullName: '베딩', lat: 52.5425, lng: 13.3661 }, // Wedding
  gesundbrunnen: { name: '게준트브루넨', fullName: '게준트브루넨', lat: 52.5486, lng: 13.3894 }, // Gesundbrunnen
  schoenhauser_allee: { name: '쇤하우저 알레', fullName: '쇤하우저 알레', lat: 52.5493, lng: 13.4137 }, // Schönhauser Allee
  prenzlauer_allee: { name: '프렌츨라우어 알레', fullName: '프렌츨라우어 알레', lat: 52.5448, lng: 13.4261 }, // Prenzlauer Allee
  landsberger_allee: { name: '란츠베르거 알레', fullName: '란츠베르거 알레', lat: 52.5295, lng: 13.4548 }, // Landsberger Allee
  frankfurter_allee: { name: '프랑크푸르터 알레', fullName: '프랑크푸르터 알레', lat: 52.5142, lng: 13.4747 }, // Frankfurter Allee
  ostkreuz: { name: '오스트크로이츠', fullName: '오스트크로이츠', lat: 52.5031, lng: 13.4689 }, // Ostkreuz
  treptower_park: { name: '트렙토어 파크', fullName: '트렙토어 파크', lat: 52.4938, lng: 13.4618 }, // Treptower Park
  neukoelln: { name: '노이쾰른', fullName: '노이쾰른', lat: 52.4692, lng: 13.4417 }, // Neukölln
  hermannstrasse: { name: '헤르만슈트라세', fullName: '헤르만슈트라세', lat: 52.4675, lng: 13.4311 }, // Hermannstraße
  tempelhof: { name: '템펠호프', fullName: '템펠호프', lat: 52.4708, lng: 13.3854 }, // Tempelhof
  suedkreuz: { name: '쥐트크로이츠', fullName: '쥐트크로이츠', lat: 52.4756, lng: 13.3644 }, // Südkreuz
  schoeneberg: { name: '쇠네베르크', fullName: '쇠네베르크', lat: 52.4794, lng: 13.3517 }, // Schöneberg
  innsbrucker_platz: { name: '인스브루커 플라츠', fullName: '인스브루커 플라츠', lat: 52.4786, lng: 13.3439 }, // Innsbrucker Platz
  bundesplatz: { name: '분데스플라츠', fullName: '분데스플라츠', lat: 52.4777, lng: 13.3285 }, // Bundesplatz
  heidelberger_platz: { name: '하이델베르거 플라츠', fullName: '하이델베르거 플라츠', lat: 52.4797, lng: 13.3124 }, // Heidelberger Platz
  halensee: { name: '할렌제', fullName: '할렌제', lat: 52.4961, lng: 13.2906 }, // Halensee
  // Inside the Ring
  warschauer_strasse: { name: '바르샤우어 슈트라세', fullName: '바르샤우어 슈트라세', lat: 52.5058, lng: 13.45 }, // Warschauer Straße — U1 and S-Bahn stations, centroid
  kottbusser_tor: { name: '코트부서 토어', fullName: '코트부서 토어', lat: 52.4992, lng: 13.4181 }, // Kottbusser Tor
  hallesches_tor: { name: '할레셰스 토어', fullName: '할레셰스 토어', lat: 52.4978, lng: 13.3911 }, // Hallesches Tor
  moeckernbruecke: { name: '뫼커른브뤼케', fullName: '뫼커른브뤼케', lat: 52.4992, lng: 13.3828 }, // Möckernbrücke
  gleisdreieck: { name: '글라이스드라이에크', fullName: '글라이스드라이에크', lat: 52.4995, lng: 13.3741 }, // Gleisdreieck
  nollendorfplatz: { name: '놀렌도르프플라츠', fullName: '놀렌도르프플라츠', lat: 52.4992, lng: 13.3539 }, // Nollendorfplatz
  wittenbergplatz: { name: '비텐베르크플라츠', fullName: '비텐베르크플라츠', lat: 52.5019, lng: 13.3431 }, // Wittenbergplatz
  spichernstrasse: { name: '슈피헤른슈트라세', fullName: '슈피헤른슈트라세', lat: 52.4964, lng: 13.3306 }, // Spichernstraße
  fehrbelliner_platz: { name: '페르벨리너 플라츠', fullName: '페르벨리너 플라츠', lat: 52.4903, lng: 13.3144 }, // Fehrbelliner Platz
  alexanderplatz: { name: '알렉산더플라츠', fullName: '알렉산더플라츠', lat: 52.5214, lng: 13.4119 }, // Alexanderplatz — U2/U5/U8 and S-Bahn
  spittelmarkt: { name: '슈피텔마르크트', fullName: '슈피텔마르크트', lat: 52.5111, lng: 13.4036 }, // Spittelmarkt
  stadtmitte: { name: '슈타트미테', fullName: '슈타트미테', lat: 52.5122, lng: 13.3894 }, // Stadtmitte
  potsdamer_platz: { name: '포츠다머 플라츠', fullName: '포츠다머 플라츠', lat: 52.5093, lng: 13.377 }, // Potsdamer Platz — U2 and S-Bahn, centroid
  zoologischer_garten: { name: '초올로기셔 가르텐', fullName: '베를린 초올로기셔 가르텐', lat: 52.5065, lng: 13.3328 }, // Zoologischer Garten — U2/U9 and Stadtbahn, centroid
  bismarckstrasse: { name: '비스마르크슈트라세', fullName: '비스마르크슈트라세', lat: 52.5114, lng: 13.305 }, // Bismarckstraße
  bayerischer_platz: { name: '바이에리셔 플라츠', fullName: '바이에리셔 플라츠', lat: 52.4883, lng: 13.3403 }, // Bayerischer Platz
  unter_den_linden: { name: '운터 덴 린덴', fullName: '운터 덴 린덴', lat: 52.517, lng: 13.3889 }, // Unter den Linden
  brandenburger_tor: { name: '브란덴부르거 토어', fullName: '브란덴부르거 토어', lat: 52.5165, lng: 13.3812 }, // Brandenburger Tor — U5 and S-Bahn, centroid
  hauptbahnhof: { name: '중앙역', fullName: '베를린 중앙역', lat: 52.5251, lng: 13.3694 }, // Berlin Hauptbahnhof
  friedrichstrasse: { name: '프리드리히슈트라세', fullName: '프리드리히슈트라세', lat: 52.5202, lng: 13.3876 }, // Friedrichstraße — U6 and S-Bahn, centroid
  mehringdamm: { name: '메링담', fullName: '메링담', lat: 52.4939, lng: 13.3883 }, // Mehringdamm
  charlottenburg: { name: '샤를로텐부르크', fullName: '샤를로텐부르크·빌머스도르퍼 슈트라세', lat: 52.5057, lng: 13.305 }, // Charlottenburg (S) + Wilmersdorfer Straße (U7), centroid
  berliner_strasse: { name: '베를리너 슈트라세', fullName: '베를리너 슈트라세', lat: 52.4872, lng: 13.3308 }, // Berliner Straße
  yorckstrasse: { name: '요르크슈트라세', fullName: '요르크슈트라세', lat: 52.4928, lng: 13.3695 }, // Yorckstraße — U7, S2 and S1 (Großgörschenstraße), centroid
  hermannplatz: { name: '헤르만플라츠', fullName: '헤르만플라츠', lat: 52.4863, lng: 13.4246 }, // Hermannplatz
  jannowitzbruecke: { name: '야노비츠브뤼케', fullName: '야노비츠브뤼케', lat: 52.5152, lng: 13.4181 }, // Jannowitzbrücke — U8 and S-Bahn, centroid
};

/** Omitted intermediate stops (dots) with their real coordinates */
const DOT_GEO: Record<string, { name: string; lat: number; lng: number }> = {
  // Ringbahn
  westend: { name: '베스텐트', lat: 52.5181, lng: 13.2844 }, // Westend
  beusselstrasse: { name: '보이셀슈트라세', lat: 52.5344, lng: 13.3292 }, // Beusselstraße
  greifswalder_strasse: { name: '그라이프스발더 슈트라세', lat: 52.5397, lng: 13.4394 }, // Greifswalder Straße
  storkower_strasse: { name: '슈토르코어 슈트라세', lat: 52.5238, lng: 13.4644 }, // Storkower Straße
  sonnenallee: { name: '조넨알레', lat: 52.473, lng: 13.4558 }, // Sonnenallee
  hohenzollerndamm: { name: '호엔촐레른담', lat: 52.4885, lng: 13.3004 }, // Hohenzollerndamm
  // U1
  schlesisches_tor: { name: '슐레지셰스 토어', lat: 52.5008, lng: 13.4417 }, // Schlesisches Tor
  goerlitzer_bahnhof: { name: '괴를리처 반호프', lat: 52.4992, lng: 13.428 }, // Görlitzer Bahnhof
  prinzenstrasse: { name: '프린첸슈트라세', lat: 52.4983, lng: 13.4061 }, // Prinzenstraße
  kurfuerstenstrasse: { name: '쿠어퓌르스텐슈트라세', lat: 52.5, lng: 13.3619 }, // Kurfürstenstraße
  // U2
  eberswalder_strasse: { name: '에버스발더 슈트라세', lat: 52.5417, lng: 13.4122 }, // Eberswalder Straße
  senefelderplatz: { name: '제네펠더플라츠', lat: 52.5324, lng: 13.4127 }, // Senefelderplatz
  rosa_luxemburg_platz: { name: '로자 룩셈부르크 플라츠', lat: 52.5283, lng: 13.4103 }, // Rosa-Luxemburg-Platz
  klosterstrasse: { name: '클로스터슈트라세', lat: 52.5161, lng: 13.4122 }, // Klosterstraße
  maerkisches_museum: { name: '메르키셰스 무제움', lat: 52.5119, lng: 13.4089 }, // Märkisches Museum
  hausvogteiplatz: { name: '하우스포크타이플라츠', lat: 52.5131, lng: 13.3967 }, // Hausvogteiplatz
  anton_wilhelm_amo_strasse: { name: '안톤 빌헬름 아모 슈트라세', lat: 52.5117, lng: 13.3847 }, // Anton-Wilhelm-Amo-Straße (formerly Mohrenstraße)
  mendelssohn_bartholdy_park: { name: '멘델스존 바르톨디 파크', lat: 52.5039, lng: 13.375 }, // Mendelssohn-Bartholdy-Park
  buelowstrasse: { name: '뷜로슈트라세', lat: 52.4976, lng: 13.3634 }, // Bülowstraße
  ernst_reuter_platz: { name: '에른스트 로이터 플라츠', lat: 52.5119, lng: 13.3222 }, // Ernst-Reuter-Platz
  deutsche_oper: { name: '도이체 오퍼', lat: 52.5119, lng: 13.3106 }, // Deutsche Oper
  sophie_charlotte_platz: { name: '조피 샤를로테 플라츠', lat: 52.5108, lng: 13.2967 }, // Sophie-Charlotte-Platz
  // U3 / U4
  augsburger_strasse: { name: '아우크스부르거 슈트라세', lat: 52.5006, lng: 13.3364 }, // Augsburger Straße
  hohenzollernplatz: { name: '호엔촐레른플라츠', lat: 52.4939, lng: 13.325 }, // Hohenzollernplatz
  viktoria_luise_platz: { name: '빅토리아 루이제 플라츠', lat: 52.4962, lng: 13.3427 }, // Viktoria-Luise-Platz
  rathaus_schoeneberg: { name: '라트하우스 쇠네베르크', lat: 52.4831, lng: 13.3419 }, // Rathaus Schöneberg
  // U5
  samariterstrasse: { name: '자마리터슈트라세', lat: 52.5147, lng: 13.4644 }, // Samariterstraße
  frankfurter_tor: { name: '프랑크푸르터 토어', lat: 52.5158, lng: 13.4542 }, // Frankfurter Tor
  weberwiese: { name: '베버비제', lat: 52.5168, lng: 13.445 }, // Weberwiese
  strausberger_platz: { name: '슈트라우스베르거 플라츠', lat: 52.5181, lng: 13.4308 }, // Strausberger Platz
  schillingstrasse: { name: '실링슈트라세', lat: 52.5203, lng: 13.4217 }, // Schillingstraße
  rotes_rathaus: { name: '로테스 라트하우스', lat: 52.5189, lng: 13.4081 }, // Rotes Rathaus
  museumsinsel: { name: '무제움스인젤', lat: 52.5174, lng: 13.3982 }, // Museumsinsel
  bundestag: { name: '분데스타크', lat: 52.52, lng: 13.373 }, // Bundestag
  // U6
  reinickendorfer_strasse: { name: '라이니켄도르퍼 슈트라세', lat: 52.5399, lng: 13.3704 }, // Reinickendorfer Straße
  schwartzkopffstrasse: { name: '슈바르츠코프슈트라세', lat: 52.5353, lng: 13.3772 }, // Schwartzkopffstraße
  naturkundemuseum: { name: '나투어쿤데무제움', lat: 52.5311, lng: 13.3825 }, // Naturkundemuseum
  oranienburger_tor: { name: '오라니엔부르거 토어', lat: 52.5249, lng: 13.3875 }, // Oranienburger Tor
  kochstrasse: { name: '코흐슈트라세/체크포인트 찰리', lat: 52.5059, lng: 13.3906 }, // Kochstraße/Checkpoint Charlie
  platz_der_luftbruecke: { name: '플라츠 데어 루프트브뤼케', lat: 52.4856, lng: 13.3858 }, // Platz der Luftbrücke
  paradestrasse: { name: '파라데슈트라세', lat: 52.4781, lng: 13.3861 }, // Paradestraße
  // U7
  mierendorffplatz: { name: '미렌도르프플라츠', lat: 52.5264, lng: 13.305 }, // Mierendorffplatz
  richard_wagner_platz: { name: '리하르트 바그너 플라츠', lat: 52.5175, lng: 13.3064 }, // Richard-Wagner-Platz
  adenauerplatz: { name: '아데나워플라츠', lat: 52.4997, lng: 13.3072 }, // Adenauerplatz
  konstanzer_strasse: { name: '콘스탄처 슈트라세', lat: 52.4942, lng: 13.3097 }, // Konstanzer Straße
  blissestrasse: { name: '블리세슈트라세', lat: 52.4867, lng: 13.3219 }, // Blissestraße
  eisenacher_strasse: { name: '아이제나허 슈트라세', lat: 52.4894, lng: 13.3503 }, // Eisenacher Straße
  kleistpark: { name: '클라이스트파크', lat: 52.4906, lng: 13.3603 }, // Kleistpark
  gneisenaustrasse: { name: '그나이제나우슈트라세', lat: 52.4914, lng: 13.3956 }, // Gneisenaustraße
  suedstern: { name: '쥐트슈테른', lat: 52.4894, lng: 13.4078 }, // Südstern
  rathaus_neukoelln: { name: '라트하우스 노이쾰른', lat: 52.4817, lng: 13.4342 }, // Rathaus Neukölln
  karl_marx_strasse: { name: '카를 마르크스 슈트라세', lat: 52.4761, lng: 13.4392 }, // Karl-Marx-Straße
  // U8
  voltastrasse: { name: '볼타슈트라세', lat: 52.5421, lng: 13.393 }, // Voltastraße
  bernauer_strasse: { name: '베르나우어 슈트라세', lat: 52.5375, lng: 13.3967 }, // Bernauer Straße
  rosenthaler_platz: { name: '로젠탈러 플라츠', lat: 52.53, lng: 13.4011 }, // Rosenthaler Platz
  weinmeisterstrasse: { name: '바인마이스터슈트라세', lat: 52.5258, lng: 13.4039 }, // Weinmeisterstraße
  heinrich_heine_strasse: { name: '하인리히 하이네 슈트라세', lat: 52.5108, lng: 13.4164 }, // Heinrich-Heine-Straße
  moritzplatz: { name: '모리츠플라츠', lat: 52.5036, lng: 13.4108 }, // Moritzplatz
  schoenleinstrasse: { name: '쇤라인슈트라세', lat: 52.4931, lng: 13.4219 }, // Schönleinstraße
  boddinstrasse: { name: '보딘슈트라세', lat: 52.48, lng: 13.4253 }, // Boddinstraße
  leinestrasse: { name: '라이네슈트라세', lat: 52.4728, lng: 13.4283 }, // Leinestraße
  // U9
  birkenstrasse: { name: '비르켄슈트라세', lat: 52.5322, lng: 13.3414 }, // Birkenstraße
  turmstrasse: { name: '투름슈트라세', lat: 52.5259, lng: 13.3414 }, // Turmstraße
  hansaplatz: { name: '한자플라츠', lat: 52.5178, lng: 13.3422 }, // Hansaplatz
  kurfuerstendamm: { name: '쿠어퓌르스텐담', lat: 52.5042, lng: 13.3328 }, // Kurfürstendamm
  guentzelstrasse: { name: '귄첼슈트라세', lat: 52.4919, lng: 13.3308 }, // Güntzelstraße
  // Stadtbahn
  savignyplatz: { name: '사비니플라츠', lat: 52.5052, lng: 13.3191 }, // Savignyplatz
  tiergarten: { name: '티어가르텐', lat: 52.5144, lng: 13.3365 }, // Tiergarten
  bellevue: { name: '벨뷔', lat: 52.52, lng: 13.3481 }, // Bellevue
  hackescher_markt: { name: '하케셔 마르크트', lat: 52.5226, lng: 13.4022 }, // Hackescher Markt
  ostbahnhof: { name: '오스트반호프', lat: 52.51, lng: 13.4347 }, // Berlin Ostbahnhof
  // North–south S-Bahn
  humboldthain: { name: '훔볼트하인', lat: 52.5451, lng: 13.3796 }, // Humboldthain
  nordbahnhof: { name: '노르트반호프', lat: 52.5325, lng: 13.3877 }, // Nordbahnhof
  oranienburger_strasse: { name: '오라니엔부르거 슈트라세', lat: 52.525, lng: 13.3929 }, // Oranienburger Straße
  anhalter_bahnhof: { name: '안할터 반호프', lat: 52.5031, lng: 13.3819 }, // Anhalter Bahnhof
  julius_leber_bruecke: { name: '율리우스 레버 브뤼케', lat: 52.4864, lng: 13.361 }, // Julius-Leber-Brücke
};

/**
 * Line colours: Wikidata P465 (BVG U-Bahn lines, S-Bahn Berlin lines). Lines that share track are
 * drawn once: the Stadtbahn S3/S5/S7/S9 as one line in the S7 violet (S5 orange, S3 blue and S9
 * wine would be hard to tell from the U2, U8 and the Ring), the north–south tunnel as the S1, and
 * the S2/S25/S26 only on their own Yorckstraße – Südkreuz section. Two official colours vanish on
 * the dark board and are lightened: the U5's brown (#672F17 → BVG brand brown #7E5330) and the
 * S2's dark green (#005F27 → #2E8B57). The S15's colour is not published in Wikidata or the
 * operators' announcements yet, so it uses a provisional light blue (ISS-047).
 */
const LINES_RAW: SubwayLineSpec[] = [
  {
    id: 'RING',
    name: '링반',
    color: '#A23B1E',
    isLoop: true,
    stations: [
      'westkreuz', 'messe_nord', 'westend', 'jungfernheide', 'beusselstrasse',
      'westhafen', 'wedding', 'gesundbrunnen', 'schoenhauser_allee', 'prenzlauer_allee',
      'greifswalder_strasse', 'landsberger_allee', 'storkower_strasse', 'frankfurter_allee', 'ostkreuz',
      'treptower_park', 'sonnenallee', 'neukoelln', 'hermannstrasse', 'tempelhof',
      'suedkreuz', 'schoeneberg', 'innsbrucker_platz', 'bundesplatz', 'heidelberger_platz',
      'hohenzollerndamm', 'halensee',
    ],
  },
  {
    id: 'U1',
    name: 'U1',
    color: '#65BD00',
    isLoop: false,
    stations: [
      'warschauer_strasse', 'schlesisches_tor', 'goerlitzer_bahnhof', 'kottbusser_tor', 'prinzenstrasse',
      'hallesches_tor', 'moeckernbruecke', 'gleisdreieck', 'kurfuerstenstrasse', 'nollendorfplatz',
      'wittenbergplatz',
    ],
  },
  {
    id: 'U2',
    name: 'U2',
    color: '#EA5006',
    isLoop: false,
    stations: [
      'schoenhauser_allee', 'eberswalder_strasse', 'senefelderplatz', 'rosa_luxemburg_platz', 'alexanderplatz',
      'klosterstrasse', 'maerkisches_museum', 'spittelmarkt', 'hausvogteiplatz', 'stadtmitte',
      'anton_wilhelm_amo_strasse', 'potsdamer_platz', 'mendelssohn_bartholdy_park', 'gleisdreieck', 'buelowstrasse',
      'nollendorfplatz', 'wittenbergplatz', 'zoologischer_garten', 'ernst_reuter_platz', 'deutsche_oper',
      'bismarckstrasse', 'sophie_charlotte_platz', 'messe_nord',
    ],
  },
  {
    id: 'U3',
    name: 'U3',
    color: '#00A991',
    isLoop: false,
    stations: [
      'wittenbergplatz', 'augsburger_strasse', 'spichernstrasse', 'hohenzollernplatz', 'fehrbelliner_platz',
      'heidelberger_platz',
    ],
  },
  {
    id: 'U4',
    name: 'U4',
    color: '#FFD900',
    isLoop: false,
    stations: ['nollendorfplatz', 'viktoria_luise_platz', 'bayerischer_platz', 'rathaus_schoeneberg', 'innsbrucker_platz'],
  },
  {
    id: 'U5',
    name: 'U5',
    color: '#7E5330',
    isLoop: false,
    stations: [
      'frankfurter_allee', 'samariterstrasse', 'frankfurter_tor', 'weberwiese', 'strausberger_platz',
      'schillingstrasse', 'alexanderplatz', 'rotes_rathaus', 'museumsinsel', 'unter_den_linden',
      'brandenburger_tor', 'bundestag', 'hauptbahnhof',
    ],
  },
  {
    id: 'U6',
    name: 'U6',
    color: '#9070C1',
    isLoop: false,
    stations: [
      'wedding', 'reinickendorfer_strasse', 'schwartzkopffstrasse', 'naturkundemuseum', 'oranienburger_tor',
      'friedrichstrasse', 'unter_den_linden', 'stadtmitte', 'kochstrasse', 'hallesches_tor',
      'mehringdamm', 'platz_der_luftbruecke', 'paradestrasse', 'tempelhof',
    ],
  },
  {
    id: 'U7',
    name: 'U7',
    color: '#34A0D2',
    isLoop: false,
    stations: [
      'jungfernheide', 'mierendorffplatz', 'richard_wagner_platz', 'bismarckstrasse', 'charlottenburg',
      'adenauerplatz', 'konstanzer_strasse', 'fehrbelliner_platz', 'blissestrasse', 'berliner_strasse',
      'bayerischer_platz', 'eisenacher_strasse', 'kleistpark', 'yorckstrasse', 'moeckernbruecke',
      'mehringdamm', 'gneisenaustrasse', 'suedstern', 'hermannplatz', 'rathaus_neukoelln',
      'karl_marx_strasse', 'neukoelln',
    ],
  },
  {
    id: 'U8',
    name: 'U8',
    color: '#00609E',
    isLoop: false,
    stations: [
      'gesundbrunnen', 'voltastrasse', 'bernauer_strasse', 'rosenthaler_platz', 'weinmeisterstrasse',
      'alexanderplatz', 'jannowitzbruecke', 'heinrich_heine_strasse', 'moritzplatz', 'kottbusser_tor',
      'schoenleinstrasse', 'hermannplatz', 'boddinstrasse', 'leinestrasse', 'hermannstrasse',
    ],
  },
  {
    id: 'U9',
    name: 'U9',
    color: '#F38901',
    isLoop: false,
    stations: [
      'westhafen', 'birkenstrasse', 'turmstrasse', 'hansaplatz', 'zoologischer_garten',
      'kurfuerstendamm', 'spichernstrasse', 'guentzelstrasse', 'berliner_strasse', 'bundesplatz',
    ],
  },
  {
    id: 'STB',
    name: '슈타트반',
    color: '#6F4E9C',
    isLoop: false,
    stations: [
      'westkreuz', 'charlottenburg', 'savignyplatz', 'zoologischer_garten', 'tiergarten',
      'bellevue', 'hauptbahnhof', 'friedrichstrasse', 'hackescher_markt', 'alexanderplatz',
      'jannowitzbruecke', 'ostbahnhof', 'warschauer_strasse', 'ostkreuz',
    ],
  },
  {
    id: 'S1',
    name: 'S1',
    color: '#DE4DA4',
    isLoop: false,
    stations: [
      'gesundbrunnen', 'humboldthain', 'nordbahnhof', 'oranienburger_strasse', 'friedrichstrasse',
      'brandenburger_tor', 'potsdamer_platz', 'anhalter_bahnhof', 'yorckstrasse', 'julius_leber_bruecke',
      'schoeneberg',
    ],
  },
  {
    id: 'S2',
    name: 'S2',
    color: '#2E8B57',
    isLoop: false,
    stations: ['yorckstrasse', 'suedkreuz'],
  },
  {
    id: 'S15',
    name: 'S15',
    color: '#7FB2E5',
    isLoop: false,
    stations: ['wedding', 'hauptbahnhof'],
  },
];

const ZONES: ZoneSpec[] = [
  { id: 'A', name: '베딩', color: '#8B5A2B', stations: ['jungfernheide', 'westhafen', 'wedding'] },
  { id: 'B', name: '노이쾰른', color: '#5BA4CF', stations: ['hermannstrasse', 'neukoelln', 'hermannplatz'] },
  { id: 'C', name: '템펠호프·쇠네베르크', color: '#E06D94', stations: ['innsbrucker_platz', 'schoeneberg', 'tempelhof'] },
  { id: 'D', name: '프렌츨라우어 베르크', color: '#F08C2E', stations: ['landsberger_allee', 'prenzlauer_allee', 'schoenhauser_allee'] },
  { id: 'E', name: '프리드리히스하인·트렙토', color: '#D94343', stations: ['treptower_park', 'frankfurter_allee', 'ostkreuz'] },
  { id: 'F', name: '빌머스도르프', color: '#E8C53A', stations: ['halensee', 'heidelberger_platz', 'bundesplatz'] },
  { id: 'G', name: '샤를로텐부르크', color: '#3FA36C', stations: ['messe_nord', 'westkreuz', 'bismarckstrasse', 'charlottenburg'] },
  { id: 'H', name: '바이에른 지구', color: '#8E5AD1', stations: ['berliner_strasse', 'bayerischer_platz', 'fehrbelliner_platz'] },
  { id: 'I', name: '크로이츠베르크', color: '#2F8F9D', stations: ['kottbusser_tor', 'mehringdamm', 'hallesches_tor'] },
  { id: 'J', name: '글라이스드라이에크', color: '#4A7BD0', stations: ['yorckstrasse', 'moeckernbruecke', 'gleisdreieck'] },
  { id: 'K', name: '슈프레 강변', color: '#C2577A', stations: ['jannowitzbruecke', 'spittelmarkt', 'stadtmitte'] },
  { id: 'L', name: '쿠담', color: '#3949AB', stations: ['nollendorfplatz', 'spichernstrasse', 'wittenbergplatz', 'zoologischer_garten'] },
  { id: 'M', name: '운터 덴 린덴', color: '#1E2A78', stations: ['unter_den_linden', 'friedrichstrasse', 'potsdamer_platz'] },
];

/**
 * Deed ladder: London's ladder with one extra step for thirteen zones (two of them four-station
 * zones). Every developed rent starts at 80% of the base ladder because eleven zones have three
 * stations, so monopolies complete early. Tuned by scripts/balance-benchmark.ts.
 */
const DEEDS: Record<string, DeedSpec> = {
  // Zone A
  jungfernheide: { kind: 'street', groupId: 'A', price: 60, rent: [1, 5, 15, 50, 90, 140], houseCost: 50 },
  westhafen: { kind: 'street', groupId: 'A', price: 60, rent: [2, 10, 30, 80, 145, 205], houseCost: 50 },
  wedding: { kind: 'street', groupId: 'A', price: 70, rent: [3, 10, 35, 110, 190, 260], houseCost: 50 },
  // Zone B
  hermannstrasse: { kind: 'street', groupId: 'B', price: 90, rent: [4, 15, 45, 140, 210, 295], houseCost: 50 },
  neukoelln: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  hermannplatz: { kind: 'street', groupId: 'B', price: 100, rent: [4, 15, 50, 150, 225, 310], houseCost: 50 },
  // Zone C
  innsbrucker_platz: { kind: 'street', groupId: 'C', price: 110, rent: [6, 25, 70, 205, 305, 415], houseCost: 50 },
  schoeneberg: { kind: 'street', groupId: 'C', price: 120, rent: [7, 30, 75, 225, 335, 440], houseCost: 50 },
  tempelhof: { kind: 'street', groupId: 'C', price: 130, rent: [8, 30, 95, 290, 410, 505], houseCost: 50 },
  // Zone D
  landsberger_allee: { kind: 'street', groupId: 'D', price: 130, rent: [12, 50, 145, 430, 610, 735], houseCost: 100 },
  prenzlauer_allee: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 155, 470, 650, 780], houseCost: 100 },
  schoenhauser_allee: { kind: 'street', groupId: 'D', price: 140, rent: [13, 50, 155, 470, 650, 780], houseCost: 100 },
  // Zone E
  treptower_park: { kind: 'street', groupId: 'E', price: 150, rent: [13, 50, 150, 450, 630, 775], houseCost: 100 },
  frankfurter_allee: { kind: 'street', groupId: 'E', price: 160, rent: [14, 55, 170, 480, 670, 865], houseCost: 100 },
  ostkreuz: { kind: 'street', groupId: 'E', price: 170, rent: [16, 65, 185, 510, 700, 890], houseCost: 100 },
  // Zone F
  halensee: { kind: 'street', groupId: 'F', price: 180, rent: [18, 70, 210, 570, 780, 990], houseCost: 100 },
  heidelberger_platz: { kind: 'street', groupId: 'F', price: 180, rent: [18, 70, 210, 570, 780, 990], houseCost: 100 },
  bundesplatz: { kind: 'street', groupId: 'F', price: 190, rent: [20, 80, 210, 590, 795, 1005], houseCost: 100 },
  // Zone G
  messe_nord: { kind: 'street', groupId: 'G', price: 200, rent: [26, 105, 280, 760, 1015, 1270], houseCost: 150 },
  westkreuz: { kind: 'street', groupId: 'G', price: 200, rent: [26, 105, 280, 760, 1015, 1270], houseCost: 150 },
  bismarckstrasse: { kind: 'street', groupId: 'G', price: 210, rent: [27, 110, 300, 830, 1075, 1310], houseCost: 150 },
  charlottenburg: { kind: 'street', groupId: 'G', price: 220, rent: [29, 115, 320, 895, 1120, 1345], houseCost: 150 },
  // Zone H
  berliner_strasse: { kind: 'street', groupId: 'H', price: 220, rent: [26, 105, 290, 785, 1040, 1290], houseCost: 150 },
  bayerischer_platz: { kind: 'street', groupId: 'H', price: 230, rent: [28, 110, 310, 850, 1095, 1330], houseCost: 150 },
  fehrbelliner_platz: { kind: 'street', groupId: 'H', price: 240, rent: [30, 120, 335, 905, 1135, 1360], houseCost: 150 },
  // Zone I
  kottbusser_tor: { kind: 'street', groupId: 'I', price: 250, rent: [34, 135, 395, 985, 1210, 1430], houseCost: 150 },
  mehringdamm: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 425, 1025, 1250, 1470], houseCost: 150 },
  hallesches_tor: { kind: 'street', groupId: 'I', price: 260, rent: [35, 140, 430, 1035, 1260, 1485], houseCost: 150 },
  // Zone J
  yorckstrasse: { kind: 'street', groupId: 'J', price: 280, rent: [38, 150, 450, 1080, 1320, 1560], houseCost: 200 },
  moeckernbruecke: { kind: 'street', groupId: 'J', price: 290, rent: [40, 160, 470, 1120, 1360, 1600], houseCost: 200 },
  gleisdreieck: { kind: 'street', groupId: 'J', price: 300, rent: [42, 170, 500, 1150, 1410, 1630], houseCost: 200 },
  // Zone K
  jannowitzbruecke: { kind: 'street', groupId: 'K', price: 300, rent: [42, 170, 500, 1150, 1410, 1630], houseCost: 200 },
  spittelmarkt: { kind: 'street', groupId: 'K', price: 310, rent: [43, 185, 550, 1235, 1490, 1740], houseCost: 200 },
  stadtmitte: { kind: 'street', groupId: 'K', price: 330, rent: [48, 200, 590, 1310, 1570, 1825], houseCost: 200 },
  // Zone L
  nollendorfplatz: { kind: 'street', groupId: 'L', price: 320, rent: [45, 180, 530, 1219, 1495, 1728], houseCost: 200 },
  spichernstrasse: { kind: 'street', groupId: 'L', price: 330, rent: [48, 200, 590, 1310, 1570, 1825], houseCost: 200 },
  wittenbergplatz: { kind: 'street', groupId: 'L', price: 340, rent: [52, 210, 610, 1360, 1620, 1880], houseCost: 200 },
  zoologischer_garten: { kind: 'street', groupId: 'L', price: 350, rent: [56, 220, 640, 1425, 1695, 1970], houseCost: 200 },
  // Zone M
  unter_den_linden: { kind: 'street', groupId: 'M', price: 360, rent: [60, 228, 665, 1500, 1785, 2080], houseCost: 200 },
  friedrichstrasse: { kind: 'street', groupId: 'M', price: 380, rent: [66, 235, 690, 1570, 1875, 2190], houseCost: 200 },
  potsdamer_platz: { kind: 'street', groupId: 'M', price: 400, rent: [80, 255, 770, 1790, 2175, 2560], houseCost: 200 },

  // 4 interchange hubs — the Hauptbahnhof, Gesundbrunnen and Südkreuz long-distance stations of
  // Berlin's "mushroom" rail plan, plus Alexanderplatz in the centre
  hauptbahnhof: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  gesundbrunnen: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  suedkreuz: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },
  alexanderplatz: { kind: 'hub', price: 200, rent: [25, 50, 100, 200] },

  // 2 landmarks
  brandenburger_tor: { kind: 'landmark', price: 150, rent: [4, 10] },
  warschauer_strasse: { kind: 'landmark', price: 150, rent: [4, 10] }, // East Side Gallery
};

/** Effects mirror the London / Singapore / Moscow deck 1:1 so card economics never skew the balance comparison */
const CARDS: CardSpec[] = [
  { id: 'b-news-1', deck: 'news', title: '질베스터 불꽃놀이 심야 운행', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'b-news-2', deck: 'news', title: '통일의 날 기념 축제', text: '브란덴부르거 토어로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'brandenburger_tor' } },
  { id: 'b-news-3', deck: 'news', title: '이스트 사이드 갤러리 벽화 복원', text: '바르샤우어 슈트라세로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'warschauer_strasse' } },
  { id: 'b-news-4', deck: 'news', title: '링반 신호 장애', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'b-news-5', deck: 'news', title: '베를린 마라톤 교통 통제', text: '가장 가까운 환승 허브로 간다. 운영사가 있으면 사용료 2배', effect: { do: 'nearest', kind: 'hub', rentMult: 2 } },
  { id: 'b-news-6', deck: 'news', title: '빛의 축제', text: '가장 가까운 명소로 간다. 운영사가 있으면 주사위 합 × 10억', effect: { do: 'nearest', kind: 'landmark', diceMult: 10 } },
  { id: 'b-news-7', deck: 'news', title: '교통카드 광고 계약', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'b-news-8', deck: 'news', title: '승강장 안전 캠페인 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'b-news-9', deck: 'news', title: '선로 공사로 대체 버스 운행', text: '지나온 길로 3걸음 되돌아간다', effect: { do: 'back', steps: 3 } },
  { id: 'b-news-10', deck: 'news', title: '철도 노조 경고 파업', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'b-news-11', deck: 'news', title: '100년 된 고가 철교 보수', text: '시설 1단계마다 25억, 복합역사마다 100억을 낸다', effect: { do: 'repairs', perLevel: 25, perComplex: 100 } },
  { id: 'b-news-12', deck: 'news', title: 'TV탑 야간 개장', text: '알렉산더플라츠로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'alexanderplatz' } },
  { id: 'b-news-13', deck: 'news', title: '베를린 국제영화제 개막', text: '포츠다머 플라츠로 간다. 운영사가 있으면 사용료를 낸다', effect: { do: 'goto', to: 'potsdamer_platz' } },
  { id: 'b-news-14', deck: 'news', title: '슈프레 강변 재개발 보조금', text: '150억을 받는다', effect: { do: 'collect', amount: 150 } },
  { id: 'b-news-15', deck: 'news', title: '수도권 교통연합 의장 선출', text: '다른 운영사에 50억씩 낸다', effect: { do: 'pay_each', amount: 50 } },
  { id: 'b-news-16', deck: 'news', title: '자전거 승차권 미소지 과태료', text: '15억을 낸다', effect: { do: 'pay', amount: 15 } },
  { id: 'b-notice-1', deck: 'notice', title: '운임 체계 개편 승인', text: '운임 정산을 한 번 더 받는다', effect: { do: 'settle' } },
  { id: 'b-notice-2', deck: 'notice', title: '교통카드 정산 환급', text: '200억을 받는다', effect: { do: 'collect', amount: 200 } },
  { id: 'b-notice-3', deck: 'notice', title: '전 노선 정밀 안전 점검', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'b-notice-4', deck: 'notice', title: '역사 상업 지분 매각', text: '50억을 받는다', effect: { do: 'collect', amount: 50 } },
  { id: 'b-notice-5', deck: 'notice', title: '무사고 안전 표창', text: '운행 재개권. 가지고 있다가 운행 정지 때 쓴다', effect: { do: 'free_card' } },
  { id: 'b-notice-6', deck: 'notice', title: '특별 안전 감사', text: '운행 정지', effect: { do: 'jail' } },
  { id: 'b-notice-7', deck: 'notice', title: '관광 패스 수익 배분', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'b-notice-8', deck: 'notice', title: '환경 구역 환급', text: '20억을 받는다', effect: { do: 'collect', amount: 20 } },
  { id: 'b-notice-9', deck: 'notice', title: '링반 재연결 기념일', text: '다른 운영사들에게서 10억씩 받는다', effect: { do: 'collect_each', amount: 10 } },
  { id: 'b-notice-10', deck: 'notice', title: '철도 보험 만기 수령', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
  { id: 'b-notice-11', deck: 'notice', title: '문화재 역사 보존 공사', text: '100억을 낸다', effect: { do: 'pay', amount: 100 } },
  { id: 'b-notice-12', deck: 'notice', title: '기관사 양성 교육', text: '50억을 낸다', effect: { do: 'pay', amount: 50 } },
  { id: 'b-notice-13', deck: 'notice', title: '심야 운행 자문료', text: '25억을 받는다', effect: { do: 'collect', amount: 25 } },
  { id: 'b-notice-14', deck: 'notice', title: '배리어프리 개보수 명령', text: '시설 1단계마다 40억, 복합역사마다 115억을 낸다', effect: { do: 'repairs', perLevel: 40, perComplex: 115 } },
  { id: 'b-notice-15', deck: 'notice', title: '아름다운 역 평가 2위', text: '10억을 받는다', effect: { do: 'collect', amount: 10 } },
  { id: 'b-notice-16', deck: 'notice', title: '교통 기금 반환', text: '100억을 받는다', effect: { do: 'collect', amount: 100 } },
];

const CENTER_LAT = 52.508;
const CENTER_LNG = 13.379;
/** cos(52.51°) ≈ 0.6085: longitude degrees are scaled down so the Ring keeps its real shape */
const SCALE_Z = 380;
const SCALE_X = SCALE_Z * 0.6085;

function projectGeo(lat: number, lng: number): [number, number] {
  return [(lng - CENTER_LNG) * SCALE_X, -(lat - CENTER_LAT) * SCALE_Z];
}

function relaxCellPositions(
  positions: Record<string, [number, number]>,
  minDist = 2.75,
  iterations = 110
): void {
  const keys = Object.keys(positions);
  const orig: Record<string, [number, number]> = {};
  for (const k of keys) orig[k] = [...positions[k]];

  for (let iter = 0; iter < iterations; iter++) {
    for (let i = 0; i < keys.length; i++) {
      for (let j = i + 1; j < keys.length; j++) {
        const a = positions[keys[i]];
        const b = positions[keys[j]];
        const dx = b[0] - a[0];
        const dz = b[1] - a[1];
        const dist = Math.hypot(dx, dz) || 0.001;
        if (dist < minDist) {
          const push = (minDist - dist) * 0.48;
          const nx = dx / dist;
          const nz = dz / dist;
          a[0] -= nx * push;
          a[1] -= nz * push;
          b[0] += nx * push;
          b[1] += nz * push;
        }
      }
    }
    if (iter < iterations - 25) {
      for (const k of keys) {
        positions[k][0] += (orig[k][0] - positions[k][0]) * 0.025;
        positions[k][1] += (orig[k][1] - positions[k][1]) * 0.025;
      }
    }
  }
}

/**
 * Centrelines simplified (Douglas–Peucker) from OpenStreetMap waterway ways
 * (© OpenStreetMap contributors, ODbL): the Spree from Treptow past the Oberbaum Bridge,
 * Museum Island, the Reichstag and Moabit to Charlottenburg and Spandau; the Landwehrkanal from
 * the Osthafen through Kreuzberg and the Tiergarten back to the Spree at Charlottenburg; and the
 * Berlin-Spandau Ship Canal from Spandau past the Westhafen to the Humboldthafen by the
 * Hauptbahnhof.
 */
const SPREE_GEO: [number, number][] = [
  [52.4904, 13.4775],
  [52.502, 13.4451],
  [52.5126, 13.4226],
  [52.5147, 13.416],
  [52.5148, 13.4114],
  [52.515, 13.4092],
  [52.5158, 13.4057],
  [52.5211, 13.3996],
  [52.5222, 13.3956],
  [52.5222, 13.3883],
  [52.5192, 13.3796],
  [52.5231, 13.3722],
  [52.5173, 13.3571],
  [52.5177, 13.3544],
  [52.5224, 13.3465],
  [52.5227, 13.3412],
  [52.5175, 13.3354],
  [52.5169, 13.3327],
  [52.5184, 13.3298],
  [52.5224, 13.3293],
  [52.5249, 13.3243],
  [52.524, 13.3194],
  [52.5201, 13.3162],
  [52.5206, 13.3066],
  [52.5223, 13.2981],
  [52.5286, 13.2958],
  [52.5307, 13.2933],
  [52.5292, 13.285],
  [52.5302, 13.281],
  [52.5275, 13.2516],
  [52.5331, 13.2374],
];
const LANDWEHRKANAL_GEO: [number, number][] = [
  [52.4997, 13.4516],
  [52.4906, 13.4391],
  [52.496, 13.4204],
  [52.4953, 13.4129],
  [52.4978, 13.3964],
  [52.4976, 13.3905],
  [52.4989, 13.3807],
  [52.5057, 13.3699],
  [52.5067, 13.3574],
  [52.5058, 13.3521],
  [52.5124, 13.3318],
  [52.5165, 13.3263],
  [52.5206, 13.3173],
];
const SHIP_CANAL_GEO: [number, number][] = [
  [52.5495, 13.2552],
  [52.5479, 13.317],
  [52.5409, 13.328],
  [52.5408, 13.3341],
  [52.5386, 13.3458],
  [52.5393, 13.3538],
  [52.5382, 13.3588],
  [52.5363, 13.3655],
  [52.528, 13.3737],
  [52.5231, 13.3722],
];
const SPREE_WORLD = SPREE_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const LANDWEHRKANAL_WORLD = LANDWEHRKANAL_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const SHIP_CANAL_WORLD = SHIP_CANAL_GEO.map(([lat, lng]) => projectGeo(lat, lng));
const SPREE_WIDTH = 0.95;
const LANDWEHRKANAL_WIDTH = 0.4;
const SHIP_CANAL_WIDTH = 0.45;
const RIVERS: { pts: [number, number][]; width: number }[] = [
  { pts: SPREE_WORLD, width: SPREE_WIDTH },
  { pts: LANDWEHRKANAL_WORLD, width: LANDWEHRKANAL_WIDTH },
  { pts: SHIP_CANAL_WORLD, width: SHIP_CANAL_WIDTH },
];

function pointToSegmentDist(
  px: number,
  pz: number,
  ax: number,
  az: number,
  bx: number,
  bz: number
): { dist: number; cx: number; cz: number } {
  const dx = bx - ax;
  const dz = bz - az;
  const lenSq = dx * dx + dz * dz || 1e-6;
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / lenSq));
  const cx = ax + t * dx;
  const cz = az + t * dz;
  return { dist: Math.hypot(px - cx, pz - cz), cx, cz };
}

/** Push a node off every river ribbon (clearance = river width × factor) */
function pushOffRivers(x: number, z: number, factor: number): [number, number] {
  let px = x;
  let pz = z;
  for (let pass = 0; pass < 6; pass++) {
    let moved = false;
    for (const river of RIVERS) {
      const minClearance = river.width * factor;
      let bestDist = Infinity;
      let bestCx = px;
      let bestCz = pz;
      for (let i = 0; i < river.pts.length - 1; i++) {
        const [ax, az] = river.pts[i];
        const [bx, bz] = river.pts[i + 1];
        const res = pointToSegmentDist(px, pz, ax, az, bx, bz);
        if (res.dist < bestDist) {
          bestDist = res.dist;
          bestCx = res.cx;
          bestCz = res.cz;
        }
      }
      if (bestDist < minClearance) {
        const vx = px - bestCx;
        const vz = pz - bestCz;
        const len = Math.hypot(vx, vz);
        const nx = len > 1e-4 ? vx / len : 0;
        const nz = len > 1e-4 ? vz / len : -1;
        const push = minClearance - bestDist + 0.15;
        px += nx * push;
        pz += nz * push;
        moved = true;
      }
    }
    if (!moved) break;
  }
  return [px, pz];
}

/**
 * Gameplay readability allowance (world units, applied last to the final x/z): dots ≤ 1.0,
 * cells ≤ 0.5. Render-only — topology and gameplay are untouched. Re-solve if CELL_GEO,
 * LINES_RAW, the projection, the rivers or relaxation change; `tests/core.test.ts` checks every
 * Berlin node stays clear.
 */
export const BERLIN_READABILITY_NUDGES: Record<string, [number, number]> = {
  // U1 and U2 run side by side from Gleisdreieck to Nollendorfplatz, one stop each: Kurfürstenstraße
  // lies north of Bülowstraße
  kurfuerstenstrasse: [0, -0.5],
  buelowstrasse: [0, 0.5],
  // The S1 tunnel passes just east of Gleisdreieck between Potsdamer Platz and Yorckstraße: Anhalter
  // Bahnhof moves up to the north bank of the Landwehrkanal, as in reality
  anhalter_bahnhof: [0.72, -0.66],
  mendelssohn_bartholdy_park: [-0.3, -0.15],
  // U2 bend south of the U5: Märkisches Museum next to Spittelmarkt
  maerkisches_museum: [0.15, -0.1],
  // U7 and U8 converge on Hermannplatz from the south
  rathaus_neukoelln: [0.15, 0],
};

function applyReadabilityNudges(stations: Record<string, StationSpec>): void {
  for (const [id, [dx, dz]] of Object.entries(BERLIN_READABILITY_NUDGES)) {
    const st = stations[id];
    if (!st) throw new Error(`Berlin readability nudge for unknown station: ${id}`);
    st.x = Number((st.x + dx).toFixed(3));
    st.z = Number((st.z + dz).toFixed(3));
  }
}

function buildBerlinStations(): Record<string, StationSpec> {
  const cellCoords: Record<string, [number, number]> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    cellCoords[id] = projectGeo(info.lat, info.lng);
  }
  relaxCellPositions(cellCoords);

  const stations: Record<string, StationSpec> = {};
  for (const [id, info] of Object.entries(CELL_GEO)) {
    const [rx, rz] = pushOffRivers(cellCoords[id][0], cellCoords[id][1], 0.72);
    stations[id] = {
      id,
      name: info.name,
      fullName: info.fullName,
      i18n: BERLIN_STATION_I18N[id],
      lat: info.lat,
      lng: info.lng,
      x: Number(rx.toFixed(3)),
      z: Number(rz.toFixed(3)),
      isCell: true,
      deed: DEEDS[id],
    };
  }

  for (const line of LINES_RAW) {
    const seq = line.stations;
    const len = seq.length;
    const keptIndices: number[] = [];
    for (let i = 0; i < len; i++) {
      if (CELL_GEO[seq[i]]) keptIndices.push(i);
    }

    const segmentCount = line.isLoop ? keptIndices.length : keptIndices.length - 1;
    for (let s = 0; s < segmentCount; s++) {
      const i0 = keptIndices[s];
      const i1 = keptIndices[(s + 1) % keptIndices.length];
      const st0 = stations[seq[i0]];
      const st1 = stations[seq[i1]];
      const stepSpan = i1 > i0 ? i1 - i0 : len - i0 + i1;
      for (let k = 1; k < stepSpan; k++) {
        const idx = (i0 + k) % len;
        const stId = seq[idx];
        if (stations[stId]) continue;
        const dot = DOT_GEO[stId];
        if (!dot) throw new Error(`Berlin dot without coordinates: ${stId}`);
        const t = k / stepSpan;
        const rawX = st0.x + (st1.x - st0.x) * t;
        const rawZ = st0.z + (st1.z - st0.z) * t;
        const [cx, cz] = pushOffRivers(rawX, rawZ, 0.68);
        stations[stId] = {
          id: stId,
          name: dot.name,
          fullName: dot.name,
          i18n: BERLIN_STATION_I18N[stId],
          lat: dot.lat,
          lng: dot.lng,
          x: Number(cx.toFixed(3)),
          z: Number(cz.toFixed(3)),
          isCell: false,
        };
      }
    }
  }

  applyReadabilityNudges(stations);
  return stations;
}

export const BERLIN_MAP: CityMapSpec = {
  id: 'berlin',
  name: '베를린',
  subtitle: '링반 순환 + 13개 노선 · 47개 역',
  currencyUnit: '억',
  currency: { code: 'EUR', symbol: '€', unitValue: 60_000 },
  nativeLocale: 'de',
  i18n: BERLIN_MAP_I18N,
  operatorNames: BERLIN_OPERATOR_NAMES,
  geoCenter: { lat: 52.52, lng: 13.405 },
  bgm: {
    theme: 'berlin',
    // Three-act score (P-009); in-game act switching is still a development flag (?bgmflow)
    acts: { A: 'berlinA', B: 'berlinB', C: 'berlinC' },
    actStyles: BERLIN_BGM_ACT_STYLES,
  },
  loopLineId: 'RING',
  lines: LINES_RAW.map((l) => ({ ...l, i18n: BERLIN_LINE_I18N[l.id] })),
  stations: buildBerlinStations(),
  zones: ZONES.map((z) => ({ ...z, i18n: BERLIN_ZONE_I18N[z.id] })),
  // HQ scan (all 19 ordinary Ringbahn stations, docs/qa): the six closest to a 25% win rate, spread round the Ring
  hqCandidates: ['westhafen', 'prenzlauer_allee', 'frankfurter_allee', 'neukoelln', 'innsbrucker_platz', 'halensee'],
  waterways: [
    {
      id: 'spree',
      name: '슈프레강',
      i18n: BERLIN_WATER_I18N['spree'],
      points: SPREE_WORLD,
      width: SPREE_WIDTH,
    },
    {
      id: 'landwehrkanal',
      name: '란트베어 운하',
      i18n: BERLIN_WATER_I18N['landwehrkanal'],
      points: LANDWEHRKANAL_WORLD,
      width: LANDWEHRKANAL_WIDTH,
    },
    {
      id: 'ship-canal',
      name: '베를린-슈판다우 운하',
      i18n: BERLIN_WATER_I18N['ship-canal'],
      points: SHIP_CANAL_WORLD,
      width: SHIP_CANAL_WIDTH,
    },
  ],
  // The Spree and canal centrelines are simplified from OpenStreetMap (see SPREE_GEO).
  attributions: [
    {
      text: '© OpenStreetMap contributors',
      url: 'https://www.openstreetmap.org/copyright',
      license: 'ODbL',
    },
  ],
  cards: CARDS.map((c) => ({ ...c, i18n: BERLIN_CARD_I18N[c.id] })),
};
