# 🚇 Metro Marble (메트로 마블)

[English](./README.md) | **한국어** | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md) | [Русский](./README.ru.md) | [Deutsch](./README.de.md) | [हिन्दी](./README.hi.md) | [Español](./README.es.md) | [ไทย](./README.th.md) | [Français](./README.fr.md) | [العربية](./README.ar.md) | [Português](./README.pt.md) | [Italiano](./README.it.md)

**전 세계 6대륙 20개 도시의 실제 지하철 노선망** 위에서 주사위를 굴려 역을 소유하고 노선망을 넓히는 **비영리 3D 웹 보드게임**입니다. 설치·로그인·광고 없이 모바일·태블릿·데스크톱 브라우저에서 바로 플레이할 수 있습니다.

**TypeScript · React · Three.js (React Three Fiber) · Ably Realtime**으로 제작되어 설치형 PWA로 배포됩니다.

- 🌐 **지금 바로 플레이**: https://metro-marble.vercel.app/
- 🎬 **트레일러 (28초)**: [한국어](https://github.com/user-attachments/assets/0fca0ecc-a00b-4d92-879f-a9bb740d3d5f) · [English](https://github.com/user-attachments/assets/ee486033-1c1d-46ea-993f-5eb2a49b32f5) · [日本語](https://github.com/user-attachments/assets/23403cc0-cf7f-4e14-a1f8-2b9bc82ec134) ([v0.14.2 릴리스](https://github.com/kimhono97/metro-marble/releases/tag/v0.14.2))

https://github.com/user-attachments/assets/0fca0ecc-a00b-4d92-879f-a9bb740d3d5f

---

## ✨ 주요 기능

- **6대륙 20개 도시 실지리 3D 지하철 보드**: 실제 위경도·순환선·지선·환승역·하천/매립지, 3D 미니어처 랜드마크, 게임 진행에 따라 바뀌는 **낮 → 노을 → 야경** 3막 조명을 제공합니다.
- **인터랙티브 3D 지구본 맵 선택기**: Natural Earth 110m 대륙 데이터 기반 3D 지구본 + 위치 권한 요청 없는 타임존·언어 기반 기본 도시 선택(타이베이 등 확장 예정).
- **도시별 3막 BGM & 도착 차임**: 게임 흐름에 따라 전통 → 현대 → 퓨전으로 전개되는 Web Audio 3막 도시 BGM(실악기 파일 드롭인 지원)과 도시별 도착 차임·제로 레이턴시 SFX를 제공합니다.
- **풍부한 규칙 프리셋 & 세부 옵션**: **클래식 / 스피드 / 하이퍼** 프리셋과 진행 방향(정/역), 환승 모드(강제/선택/랜덤), 시세 변동(고정 0% / 표준 ±20% / 급변 ±40%), 초기 자금, 건설 조건(독점 필수/자유 건설) & 턴당 건설 제한, 정산 주기, **적대적 인수**, **1:1 역 거래 협상**을 지원합니다.
- **1~4인 로컬 핫시트 · 온라인 멀티 & 외부 LLM 에이전트**: 사람·4단계 로컬 AI(`입문 / 약 / 중 / 강`, 4-AI 관전 포함)·Ably Realtime 6자리 방 코드 멀티플레이를 자유롭게 조합할 수 있으며, [public/agent-help.md](./public/agent-help.md) 프로토콜로 외부 LLM 에이전트도 방에 직접 참가할 수 있습니다.
- **오늘의 챌린지 (Daily Challenge)**: 매일(UTC) 전 세계가 같은 도시·시드·AI 구성으로 겨루는 무서버 일일 챌린지와 기기 기록·연승·공유 링크를 제공합니다.
- **결정론적 3D 리플레이 (`metro-marble-replay/v1`)**: 시드 기반 결정론 엔진으로 `0.5×~4×` 배속 3D 재생·하이라이트 점프·공유·내보내기가 가능하며, 탭 전환 주가 차트(비교 라인 / OHLC 봉차트)를 제공합니다.
- **14개 언어 완벽 지원**: **한국어 · English · 日本語 · 简体中文 · 繁體中文 · Русский · Deutsch · हिन्दी · Español · ไทย · Français · العربية · Português · Italiano** (UI, 3D 역 라벨, 32장 카드, 도시별 운영사 이름, 인게임 매뉴얼; 아랍어는 우→좌 RTL UI 지원).

<details>
<summary><strong>🗺️ 수록 20개 도시 한눈에 보기 (클릭해서 펼치기)</strong></summary>

| 도시 | 순환선 · 핵심 노선 | 규모 (노선 · 플레이 역) | 지형 · 수계 |
|---|---|---|---|
| **서울** | 2호선 순환선 + 내부 12개 노선 | 13노선 · 46역 | 한강 · 샛강 |
| **도쿄** | 야마노테선 + 메트로·도에이·유리카모메·린카이선 등 | 16노선 · 56역 *(총 152)* | 스미다가와 · 도쿄만 · 5개 매립지 |
| **베이징** | 10호선(외) + 2호선(내) 이중 순환선 + 방사·횡단 10선 | 12노선 · 50역 *(총 133)* | 퉁후이허 · 베이하이/중난하이 |
| **모스크바** | MCC(외) + 콜체바야(내) 이중 순환선 + 방사 9선 | 11노선 · 49역 *(총 85)* | 모스크바강 · 야우자강 |
| **싱가포르** | 서클선(2026 완성) + 남북·동서·북동·다운타운·TEL | 6노선 · 42역 *(총 100)* | 싱가포르강 · 마리나 베이 · 센토사 |
| **런던** | 서클선 + 센트럴·피커딜리·엘리자베스·DLR 등 11선 | 12노선 · 44역 *(총 97)* | 템스강 · 리젠트 운하 |
| **베를린** | S반 링반 + U1~U9 · 슈타트반 · S15(2026) | 14노선 · 47역 *(총 123)* | 슈프레강 · 란트베어/슈판다우 운하 |
| **델리** | 핑크라인(2026 완성) + 옐로·블루·레드·공항철도 등 | 7노선 · 46역 *(총 96)* | 야무나강 |
| **마드리드** | 6호선 순환선 + 1~5·7·9·10호선 · 라말 지선 | 10노선 · 42역 *(총 73)* | 만사나레스강 |
| **뉴욕** | 7·G·A/C 조합 링 + 맨해튼 간선 · 이스트강 페리 | 8노선 · 44역 *(총 59)* | 이스트강 · 뉴타운 크리크 |
| **멕시코시티** | 7·6·5·9호선 조합 링 + 1·2·3·4·8·B선 | 7노선 · 45역 *(총 81)* | 차풀테펙 호수 · 대호수 |
| **방콕** | MRT 블루라인 + BTS 쑤쿰윗/씰롬 · 공항철도 · 보트 | 6노선 · 45역 *(총 62)* | 짜오프라야강 |
| **파리** | 2·6호선 조합 링 + 1·3·4·5·10·14호선 | 7노선 · 46역 *(총 106)* | 센강 · 시테/생루이/백조의 섬 |
| **리야드** | 블루·오렌지·퍼플 조합 링 + 레드·그린선 | 3노선 · 42역 *(총 51)* | — |
| **카이로** | 3호선+LRT+모노레일 동부 링 + 나일 링 + BRT | 4노선 · 47역 *(총 64)* | 나일강 · 게지라/로다섬 |
| **카사블랑카** | 카사 트램 T1·T2·T4 조합 링 + 내부 T2·T3·T4 | 4노선 · 42역 *(총 57)* | 대서양 해안 · 항구 |
| **상파울루** | 4·9·5·1호선 조합 링 + 2·3·10호선 · 17호선 모노레일 | 8노선 · 41역 *(총 52)* | 피녜이루스강 · 타만두아테이강 |
| **시드니** | M1·T9·T3·T6 조합 링 + T1·T2·L1 · F3 페리 | 5노선 · 48역 *(총 82)* | 포트 잭슨 · 미들 하버 · 코카투섬 |
| **산티아고** | 1·4·4A·2호선 순환 링 + 2호선(구도심)·3·5·6호선 | 6개 노선 · 42개 *(64개 정차역)* | 마포초강 |
| **밀라노** | 트램 9·10번 순환 링 + 지하철 M1·M2·M3·M4 | 5개 노선 · 42개 *(66개 정차역)* | 다르세나 · 나빌리오 그란데·파베세 |

*모든 도시는 11~15개 구역과 32장 이벤트 카드로 구성되며, 괄호 안 숫자는 중간 통과역(도트)을 포함한 전체 정차역 수입니다.*

</details>

---

## 🏗️ 아키텍처

Metro Marble은 **헥사고날 아키텍처**를 따릅니다 ([docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` — UI/IO 의존성 0%의 순수 결정론적 TypeScript 게임 엔진 (`PlayerPort` / `PresentationPort`). 브라우저와 Node.js 테스트 환경에서 동일하게 실행.
- `src/maps/` — 데이터 드리븐 `CityMapSpec` 도시 모듈 (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/`, `london/`, `berlin/`, `delhi/`, `madrid/`, `newyork/`, `mexicocity/`, `bangkok/`, `paris/`, `riyadh/`, `cairo/`, `casablanca/`, `saopaulo/`, `sydney/`, `santiago/`, `milan/` — 각 `<city>Map.ts` + `<city>I18n.ts`).
- `src/ai/` — `PlayerPort`를 구현한 `LocalAiAdapter`.
- `src/multiplayer/` — Ably Realtime 호스트/게스트 룸 및 `RemotePlayerAdapter`.
- `src/ui/` — Three.js 3D 보드, 3D 지구본 로비, 반응형 HUD, 거래·차트·매뉴얼 모달.
- `src/audio/` — 하이브리드 Web Audio BGM & SFX 엔진.

---

## 🚀 로컬 실행

```bash
npm install
npm run dev       # 로컬 개발 서버 (http://localhost:5173)
```

싱글 플레이와 4-AI 관전 모드는 별도 API 키 없이 바로 실행됩니다.

### 선택: 온라인 멀티플레이 (Ably)
로컬에서 온라인 방을 열려면 `.env.local` 파일을 생성하세요 (Git 커밋 금지):

```env
ABLY_API_KEY=your_ably_api_key_here
```

브라우저 클라이언트는 `/api/ably-token`을 통해 단기 스코프 토큰만 발급받으므로 `ABLY_API_KEY`가 클라이언트에 노출되지 않습니다.

---

## 🧪 테스트 & 빌드

```bash
npm test          # Vitest 단위·수계·리플레이·10경기 셀프플레이 불변식 검증
npm run build     # Strict TypeScript 검사 + Vite 프로덕션 빌드
npm run bridge    # 외부 에이전트 테스트용 로컬 HTTP 브리지 (:5174)
```

---

## 🗺️ 데이터 출처 & 크레딧

| 데이터 | 출처 | 라이선스 |
|---|---|---|
| 도시 하천·해안선·역 좌표 | [OpenStreetMap](https://www.openstreetmap.org/copyright) (© OpenStreetMap contributors) · [Wikidata](https://www.wikidata.org/) | [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) · CC0 |
| 지구본 대륙 지형 | [Natural Earth](https://www.naturalearthdata.com/) (`world-atlas`) | Public Domain · ISC |
| 글꼴 | Noto Sans 계열 (Google Fonts) | SIL Open Font License |

<details>
<summary>도시별 세부 OSM · Wikidata 사용 내역</summary>

모스크바 하천선(모스크바강·야우자강), 런던 수로(템스강·리젠트 운하), 베를린 수로(슈프레강·란트베어 운하·베를린-슈판다우 운하), 델리 하천선(야무나강), 마드리드 하천선(만사나레스강), 뉴욕 수로(이스트강·뉴타운 크리크), 멕시코시티 호수(차풀테펙 호수·대호수), 방콕 하천선(짜오프라야강·익스프레스 보트 선착장), 파리 하천선(센강·시테섬·생루이섬·백조의 섬), 리야드 역 위치(리야드 메트로 relation, Wikidata 대조), 카이로 하천선·역 위치(나일강·게지라섬·로다섬, Wikidata 대조), 카사블랑카 해안선·트램 정류장(대서양 해안선·항구·카사 트램 relation), 상파울루 하천선·역 위치(피녜이루스강·타만두아테이강, 9·10·17호선 노드, Metrô Wikidata 대조), 시드니 항만·역 위치(포트 잭슨·미들 하버·코카투섬, 철도·메트로·경전철·페리 relation), 싱가포르 수역(싱가포르강·칼랑강·마리나 저수지·센토사·풀라우 브라니), 도쿄항 해안선(운하·쓰키시마~와카스·중앙방파제)은 OpenStreetMap 데이터를 단순화해 사용합니다. 해당 맵에서는 게임 내 2D 전체 노선도 아래와 매뉴얼에도 이 출처가 표시됩니다.

</details>

*역명·노선명·노선 색은 실제 노선망을 알아보기 쉽게 하려는 참고용입니다. Metro Marble은 독립 프로젝트로 어떤 교통 운영사와도 관계가 없으며 승인받지 않았습니다. 플레이어 운영사 이름은 모두 가상입니다.*

---

## 💬 피드백

버그, 어색한 번역, 실제 노선과 다른 역을 발견하셨나요? 게임의 **문제 보고**(상단 도구 줄 또는 매뉴얼 "조작 & 멀티" 탭)를 누르면 버전·도시·언어·기기 정보가 채워진 [GitHub 이슈 양식](https://github.com/kimhono97/metro-marble/issues/new/choose)이 열립니다. 질문과 아이디어도 환영하며, 어떤 언어로 써도 됩니다.

---

## 📄 라이선스

소스 코드는 MIT 라이선스로 공개됩니다 — [LICENSE](./LICENSE)를 참고하세요. 제3자 데이터는 각자의 라이선스를 따릅니다(위 데이터 출처 참고).
