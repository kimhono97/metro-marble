# 🚇 Metro Marble (메트로 마블)

[English](./README.md) | **한국어** | [日本語](./README.ja.md) | [简体中文](./README.zh-CN.md) | [繁體中文](./README.zh-TW.md)

**TypeScript · React · Three.js (React Three Fiber) · Ably Realtime**으로 제작된 **실제 도시 지하철 노선망 기반 3D 역세권 전략 보드게임**입니다. 모바일·태블릿·데스크톱을 모두 지원하는 설치형 PWA로 배포됩니다.

🌐 **라이브 데모**: https://metro-marble.vercel.app/

---

## ✨ 주요 기능

- **실제 지리 기반 3D 지하철 보드 (서울 · 도쿄 · 베이징 · 모스크바 · 싱가포르)**:
  - **서울**: 2호선 순환선 + 내부 12개 노선(**13개 노선 · 46개 환승역 · 12개 구역 · 32장 카드**)과 한강·샛강 수계.
  - **도쿄**: 야마노테선 + 도쿄 메트로·도에이·주오소부·유리카모메·린카이선(**16개 노선 · 56개 환승역 · 총 152개 정차역 · 15개 구역 · 32장 카드**)과 스미다가와·도쿄만·5개 매립지(오다이바·아리아케·도요스·츠키시마·텐노즈).
  - **베이징**: 10호선(외순환) + 2호선(내순환) 이중 순환선 + 10개 방사·횡단선(**12개 노선 · 50개 환승역 · 총 133개 정차역 · 14개 구역 · 32장 카드**)과 퉁후이허·베이하이/중난하이 호수.
  - **모스크바**: MCC(14호선, 외곽) + 콜체바야(5호선, 내곽) 이중 순환선 + 9개 방사선(**11개 노선 · 49개 환승역 · 총 85개 정차역 · 14개 구역 · 32장 카드**)과 모스크바강·야우자강.
  - **싱가포르**: 서클선 순환선(2026년 완성) + 도비갓 지선 + 남북선·동서선·북동선·다운타운선·톰슨-이스트코스트선(**6개 노선 · 42개 플레이 역 · 총 100개 정차역 · 12개 구역 · 32장 카드**)과 싱가포르강·칼랑강·마리나 베이·싱가포르 해협·센토사·풀라우 브라니.
- **인터랙티브 3D 지구본 맵 선택기**: Natural Earth 110m 대륙 데이터 기반 3D 지구본 + GPS 기반 최근접 도시 자동 선택(런던·파리·타이베이 등 확장 예정).
- **풍부한 규칙 프리셋 & 세부 옵션**:
  - 프리셋: **🏛️ 클래식**, **⚡ 스피드**, **🔥 하이퍼**
  - 세부 설정: 진행 방향(정/역), 환승 모드(강제/선택/랜덤), 시세 변동(고정 0% / 표준 ±20% / 급변 ±40%), 초기 자금, 건설 조건(독점 필수/자유 건설) & 턴당 건설 제한, 정산 주기, **적대적 인수**, **1:1 역 거래 협상**.
- **1~4인 로컬 멀티(핫시트) · 4단계 로컬 AI · 4-AI 관전**: 1~4번 좌석 자유 사람/AI 전환으로 한 기기 다인 대전 지원, `입문 / 약 / 중 / 강` 고정로직 AI 및 4-AI 관전 지원.
- **온라인 멀티플레이 & 외부 LLM 에이전트 대전**: Ably Realtime 기반 6자리 방 코드 초대, [public/agent-help.md](./public/agent-help.md) 프로토콜을 통한 외부 AI 에이전트 참가 지원.
- **결정론적 3D 리플레이 (`metro-marble-replay/v1`)**: 시드 기반 결정론 엔진으로 `0.5×~4×` 배속 3D 재생·공유·내보내기 가능하며, 탭 전환 주가 차트(비교 라인 / OHLC 봉차트) 제공.
- **6개 언어 완벽 지원**: **한국어 · English · 日本語 · 简体中文 · 繁體中文 · Русский** (UI, 3D 역 라벨, 32장 카드, 도시별 운영사 이름, 인게임 매뉴얼).
- **하이브리드 Web Audio 사운드**: 로비 라운지 & 서울 국악 5음계 BGM(실악기 파일 드롭인 확장 지원) + 제로 레이턴시 프로시저럴 SFX.

---

## 🏗️ 아키텍처

Metro Marble은 **헥사고날 아키텍처**를 따릅니다 ([docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)):

- `src/core/` — UI/IO 의존성 0%의 순수 결정론적 TypeScript 게임 엔진 (`PlayerPort` / `PresentationPort`). 브라우저와 Node.js 테스트 환경에서 동일하게 실행.
- `src/maps/` — 데이터 드리븐 `CityMapSpec` 도시 모듈 (`seoul/`, `tokyo/`, `beijing/`, `moscow/`, `singapore/` — 각 `<city>Map.ts` + `<city>I18n.ts`).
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

- **모스크바 하천선**(모스크바강·야우자강)과 **싱가포르 수역**(싱가포르강·칼랑강·마리나 저수지·남쪽 해안선·센토사·풀라우 브라니)은 [OpenStreetMap](https://www.openstreetmap.org/copyright) 데이터를 단순화한 것입니다 — © OpenStreetMap contributors, [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/) 라이선스. 이 맵들에서는 게임 안 2D 전체 노선도 아래와 매뉴얼에 이 출처가 표시됩니다.
- **지구본 대륙**은 [Natural Earth](https://www.naturalearthdata.com/)(퍼블릭 도메인) 데이터를 `world-atlas` 패키지(ISC)로 사용합니다.
- **글꼴**: Noto Sans 계열(SIL Open Font License), Google Fonts에서 불러옵니다.
- 역명·노선명·노선 색은 실제 노선망을 알아보기 쉽게 하려는 참고용입니다. Metro Marble은 독립 프로젝트로 어떤 교통 운영사와도 관계가 없으며 승인받지 않았습니다. 플레이어 운영사 이름은 모두 가상입니다.

---

## 📄 라이선스

소스 코드는 MIT 라이선스로 공개됩니다 — [LICENSE](./LICENSE)를 참고하세요. 제3자 데이터는 각자의 라이선스를 따릅니다(위 데이터 출처 참고).
