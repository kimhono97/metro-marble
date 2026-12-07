# P-005 · 스포트라이트 튜토리얼 모드 설계

- **상태**: ✅ 채택 (2026-12-07)
- **대상 맵 / 구성**: 싱가포르(`singapore`, 단일 순환선 + 42셀) · 4인 클래식(나 1명 + AI 3명, `CLASSIC_RULES` + `startOrderBonus: CLASSIC_START_ORDER_BONUS`)
- **핵심 원칙**:
  - `src/core/` 엔진 규칙·난수 로직 무수정 (기존 `GameSession` `resume` / `replayActions` 활용)
  - 비강제 진입(메인 허브 버튼) + 언제든 종료하여 메인으로 복귀
  - 튜토리얼 UI 및 시나리오는 `React.lazy` 분리로 초기 번들 예산 유지
  - `tests/tutorial.test.ts` 회귀 테스트로 시드·체크포인트·실습 액션 무결성 상시 검증

---

## 1. UX 구조 — 스포트라이트 오버레이

- **진입**: 메인 허브(`GameSetupScreen` `hub` 뷰)에서 **「튜토리얼」** 버튼 클릭.
- **오버레이**:
  - 반투명 어두운 백드롭 위에 현재 스텝의 대상 요소(`data-tutorial-id="..."`)만 사각형 구멍(cutout)으로 강조.
  - 상단 고정 바: 진행도(`예: 5 / 18`) + **「튜토리얼 종료」** 버튼(언제든 확인 없이/즉시 세션 정리 후 메인 허브 복귀).
  - 코치 카드: 제목, 1~2문장 설명, `다음` 버튼(설명 스텝) 또는 대상 버튼 직접 클릭 안내(실습 스텝).
- **스텝 타입**:
  - `info`: 백드롭이 배경 클릭을 차단하고 코치 카드의 `다음`으로 진행.
  - `action`: 스포트라이트 대상 요소만 클릭 가능. 실제 UI/게임 상태 변화를 감지해 자동으로 다음 스텝으로 진행.
- **반응형 대응 (`390×844` / `768×1024` / `1280×800`, RTL `ar`)**:
  - 모바일에서 접혀 있는 패널(`MyStationsPanel`, `StationInspector`, `MobileToolsMenu` 등)은 스텝 진입 시 자동으로 열거나 여는 버튼부터 순차 스포트라이트.
  - 3D 캔버스 위 역 직접 클릭은 요구하지 않고, HUD 버튼·보유역 패널·액션 독 위주로 유도해 터치 오차 제거.
- **격리 & 연동**:
  - 튜토리얼 중에는 `FirstTimeHints` 비활성화, 완료 시 모든 `HintId`를 `seen`으로 기록하고 `metro-marble-tutorial-done` 저장.
  - 튜토리얼 판은 로컬 리플레이 히스토리(`replayStorage`)와 일일 챌린지 통계에 저장하지 않음.

---

## 2. 4개 챕터 상세 흐름

### Chapter 1 · 로비 & 게임 설정 (4스텝)
1. **환영 안내** (`info`): 튜토리얼 목적 및 상단 종료 버튼 안내.
2. **새 게임 열기** (`action`): 허브의 `새 게임` 버튼 스포트라이트 → 클릭.
3. **도시 & 클래식 규칙** (`info`): 도시 선택 영역(싱가포르)과 `클래식` 프리셋 설명.
4. **플레이어 구성 & 시작** (`action`): 4인 슬롯 설명 후 `게임 시작` 버튼 스포트라이트 → 클릭하여 고정 시드 싱가포르 4인 클래식 튜토리얼 판 진입.

### Chapter 2 · 초반 기본 루프 & 정보 UI — 라운드 1 (6스텝)
5. **본사(HQ) 선택** (`action`): 지정된 본사 후보 버튼 스포트라이트 → 클릭 (`HQ_CHOSEN`).
6. **주사위 굴리기 & 이동** (`action`): `주사위 굴리기` 버튼 스포트라이트 → 클릭 (`TRAIN_MOVED`). 도착 후 작은 점(생략역) 1칸 카운트 + 환승역 정차 시 다음 턴 강제 환승 설명.
7. **역 매입** (`action`): 도착한 빈 역의 `매입` 버튼 스포트라이트 → 클릭 (`STATION_BOUGHT`).
8. **역 정보 & 같은 구역 확인** (`info`): `StationInspector` 스포트라이트 — 구역 색·같은 구역 소속 역 목록·교통량 시세(±20%) 확인 방법 설명.
9. **보유역 쉽게 확인하기** (`info`): `MyStationsPanel` 스포트라이트 — 내 보유 역 목록과 구역별 수집 현황(`1/3` 등) 확인 방법 설명.
10. **턴 종료 & 환승 확인** (`action` + `info`): `턴 종료` 클릭 → AI 3명의 턴을 빠르게 진행한 뒤 다음 턴 이동에서 지선 환승 확인.

### ⏩ 중간 라운드 생략 (체크포인트 점프)
- 전환 카드: *"몇 라운드가 지나 구역을 독점하고 첫 정산일이 다가왔습니다."*
- `GameSession` `resume`으로 **사전 검증된 고정 시드 5라운드 정산일 직전 체크포인트**로 즉시 전환 (실제 5라운드치 `valueHistory` 포함, 플레이어가 1개 구역을 독점하고 있고 담보 가능한 비독점 역도 보유한 상태).

### Chapter 3 · 중반 핵심 시스템 & 전략 도구 — 라운드 5 (7스텝)
11. **정산일 · 이벤트 카드** (`info`): 5턴 주기 정산금 지급(`SETTLEMENT_PAID`) 및 뉴스/공지 카드 발동(`CARD_DRAWN`) 설명.
12. **공모(Public Offering)** (`action`): 공모 패널에서 빈 역 1곳 매입(`PUBLIC_OFFERING_BUY`) 실습.
13. **구역 독점 & 시설 건설** (`action`): `MyStationsPanel`에서 독점 구역 역의 `건설` 버튼 스포트라이트 → 클릭 (`FACILITY_BUILT`).
14. **담보 대출** (`action`): `MyStationsPanel`에서 보유 역 `담보` 버튼 스포트라이트 → 클릭 (`MORTGAGE`), 담보 역은 통행료가 발생하지 않음과 상환 방법 설명.
15. **가치 그래프 확인** (`action` + `info`): 상단 `그래프` 버튼 스포트라이트 → `ValueChartModal` 열어 5라운드간 순자산 추이 확인 후 닫기.
16. **전체 노선도(2D 지도)** (`action` + `info`): `전체 지도` 버튼 스포트라이트 → `FullMapOverlay`에서 도시 전체 소유 현황과 구역 분포 확인 후 닫기.

### Chapter 4 · 완료 (1스텝)
17. **완료 모달**: 완료 상태 저장 및 `FirstTimeHints` 동기화 → **「클래식 첫 판 시작하기」** / **「메인으로 돌아가기」**.

---

## 3. 모듈 구조 & 검증 계획

- **순수 코어/데이터**: `src/core/tutorial.ts` (고정 시드, 4인 구성, 체크포인트 액션 로그, 스텝 ID 정의)
- **UI (지연 로드)**: `src/ui/tutorial/TutorialOverlay.tsx`, `src/ui/tutorial/useTutorial.ts` (`React.lazy`로 분리)
- **대상 마커**: `GameSetupScreen`, `App.tsx`, `MyStationsPanel`, `StationInspector`, `ValueChartModal`, `FullMapOverlay`에 `data-tutorial-id` 부여
- **i18n**: 13개 로케일(`ko`, `en`, `ja`, `zh-CN`, `zh-TW`, `ru`, `de`, `hi`, `es`, `th`, `fr`, `ar`, `pt`)에 `tutorial.*` 키 추가 (아이콘은 `<UiIcon>` SVG, RTL 논리 CSS 속성 준수)
- **테스트 & QA**:
  - `tests/tutorial.test.ts`: 고정 시드 초반 진행 + 체크포인트 점프 + 공모·건설·담보 합법성 및 실행 검증
  - `npm test`, `npm run build`
  - Playwright 3개 뷰포트(`390×844`, `768×1024`, `1280×800`)에서 로비·게임 중 스포트라이트 및 완료 모달 캡처 확인
