# Metro Marble — Issue Board

발견된 UI/UX·기능·반응형 문제점과 해결 상태를 추적하는 이슈 게시판입니다.

- 상태 표기: `🔴 Open` / `🟡 In Progress` / `🟢 Resolved`

---

## 1. Open Issues

| ID | 상태 | 영역 / 뷰포트 | 증상 | 비고 |
|---|---|---|---|---|
| ISS-032 | 🔴 Open | 2D 전체 노선도 라벨 (`FullMapOverlay`, 데스크톱 `1280×800`, `ru`) | 모스크바 맵 `ru`에서 `Краснопресненская 1,6 млрд ₽` 라벨이 `Театральная 2 млрд ₽`·`Киевская` 라벨과 일부 겹침 — 러시아어 라벨이 길어 10후보 탐욕 배치기의 빈자리가 부족 | 3D 보드·셀 간격은 정상(가독성 테스트 통과). 2D 라벨 배치기 후보 확장 또는 긴 라벨 축약 검토 |
| ISS-035 | 🟡 In Progress | AI 난이도 사다리 medium/strong 분리 (`LocalAiAdapter`, Classic·Takeover, 모스크바·싱가포르) | `scripts/balance-benchmark.ts` 사다리 시리즈(200판)를 시드 1–3으로 돌리면 Classic·Takeover에서 medium과 strong의 차이가 시드마다 뒤집힘 — 모스크바 시드 2 Classic medium 44.5% > strong 36.0%(Takeover 40.5% > 37.0%), 싱가포르 시드 3 Classic 39.0% > 36.0%(Takeover 38.0% > 30.0%), 싱가포르 Classic 간격 3개 시드 평균 약 3%p. 서울은 3개 시드 모두 8.5–10%p, Speed·Hyper는 모든 맵에서 정상 | 맵 데이터(deed·존·HQ)가 아닌 AI 전략 문제로 판단. `src/ai/localAi.ts`의 Classic 판단(강제 환승·독점 건설·경매·예비금)을 별도 세션에서 조정 중 — 목표: 5개 맵 × 시드 1–3 평균 최소 간격 5%p 이상 |
| ISS-036 | 🔴 Open | 싱가포르 맵 통행량 집중 (`singaporeMap.ts`, Speed·Hyper) | 동쪽 쐐기(MacPherson → Tampines → Sungei Bedok → TE선)가 역방향·선택 환승에서 작은 순환로처럼 돌아 Sungei Bedok·MacPherson·Tampines에 정차가 몰림 — 통행량 CV Classic 0.77, Hyper 1.20(서울 0.65·0.70, 모스크바 0.59·0.81) | 파산율(Hyper 1.0%)·HQ 공정성(편차 8.8–14.9%)은 정상이라 v2에서는 유지. 동쪽 쐐기 셀 구성(예: Bedok·Tampines 사이 셀 추가) 또는 A존 임대료로 추가 완화 검토 |

---

## 2. Resolved Issues

| ID | 상태 | 영역 / 뷰포트 | 증상 | 해결 내역 |
|---|---|---|---|---|
| ISS-001 | 🟢 Resolved | 3D HUD (`MetroScene`) | Drei `<Html>` 3D 역 라벨이 HUD 패널 및 모달 위로 올라오는 z-index 겹침 | `.viewport-3d`에 `isolation: isolate; z-index: 1`, `<Html>`에 `zIndexRange={[4, 0]}` 적용 |
| ISS-002 | 🟢 Resolved | 3D 카메라 & 애니메이션 | 마우스 휠 확대 시 카메라 원위치 복귀 / 열차 워프 / 이동 전 금액 팝업 선표시 | 1회성 카메라 전환 + `OrbitControls` 상호작용 즉시 양보, 스텝별 열차 주행, `onEvents` 순차 비동기 재생 적용 |
| ISS-003 | 🟢 Resolved | 서울 맵 지리 (`seoulMap.ts`) | 일부 통과역 점이 한강 위에 배치 / 여의도가 남쪽 육지에 붙어 보임 | 강 인접 통과역 실좌표 + 수역 밀어내기 + 샛강 지류 추가 + Vitest 수역 침범 0건 테스트 추가 |
| ISS-004 | 🟢 Resolved | 모바일 로비 (`≤ 900px`) | 좁은 모바일 화면에서 라운드/턴 제한 세로 쪼개짐 및 입력창 우측 넘침 | `.round-picker` `flex-wrap` + `white-space: nowrap`, `.roster-input` `min-width: 0; width: 100%`, `.lobby-tabs` 2×2 그리드 |
| ISS-005 | 🟢 Resolved | 반응형 1차 전수 검수 | 3개 뷰포트 로비·인게임 HUD·바텀 시트·모달 실측 검수 완료 | 발견 항목 `ISS-007`~`ISS-012` 분리 등록 및 해결 |
| ISS-006 | 🟢 Resolved | 2D 전체 전략 노선도 (`FullMapOverlay`) | 도심·여의도·강남 밀집 구간 2D SVG 라벨 겹침 및 확대 수단 부재 | 10후보 탐욕 라벨 충돌 회피 배치기 + `paintOrder="stroke"` 다크 외곽선 + 확대/축소/드래그 추가 |
| ISS-007 | 🟢 Resolved | 모바일 모달 (`390×844`) | `전체 맵`/`주가 차트` 모달 우측 `4.4px` 잘림 | 모바일 `.modal-backdrop { padding: 8px; }`, `.modal-card { width: 100%; max-width: 100%; }` 적용 |
| ISS-008 | 🟢 Resolved | 모바일 로비 (`390×844`) | `턴 제한:` 라벨만 윗줄 끝에 남고 버튼들이 다음 줄로 분리 | `.picker-group` 단위로 라벨+버튼 묶음 처리 |
| ISS-009 | 🟢 Resolved | 데스크톱 HUD (`1280×800`) | 긴 이벤트 시 `.status-banner`가 우측 미니맵 좌상단과 겹침 | `.status-banner` `max-width: calc(100vw - 640px); left: calc(50% - 24px)` 적용 |
| ISS-010 | 🟢 Resolved | 모바일 시트 & 상단바 (`390×844`) | 바텀 시트 내부 제목 중복 표시 및 상단바/스코어바 틈새 비침 | 중복 제목 제거 및 상단바/스코어바 불투명도 상향 |
| ISS-011 | 🟢 Resolved | 태블릿 로비 (`768×1024`) | 4개 운영사 1열 누적으로 시작 버튼이 화면 아래로 밀림 | `640~900px` 4탭 1줄 · 3열 맵 · 2×2 운영사 그리드 적용 |
| ISS-012 | 🟢 Resolved | 데스크톱 3D 프레이밍 (`1280×800`) | 본사 선택·전체 조망 시 외곽 역 일부가 사이드바 뒤에 가림 | 카메라 거리 보정(`x: 0.5, y: 44~45, z: 30~31`) + `패널 숨김`/`패널 보기` 토글 추가 |
| ISS-013 | 🟢 Resolved | 주가 차트 (`ValueChartModal`, 전 뷰포트) | 모바일 축 글자 `4.2px`로 판독 불가, 상단 비교 차트 범례·X축 눈금 누락, 단어 중간 줄바꿈 | `.chart-scroll` 가로 스크롤(`min-width: 540px`), SVG 축 폰트 `12px`(실측 `11px`), 4사 컬러 범례 + X축 라운드 눈금 + `word-break: keep-all` 적용 |
| ISS-014 | 🟢 Resolved | 모바일 로비 (`390×844`) | 세로 길이 `1334px`로 시작 버튼이 화면 한참 아래 위치 | 모바일 `.map-grid` 가로 스크롤 축소 + `.lobby-footer` 하단 `position: sticky` 고정(`overflow-x: clip`) |
| ISS-015 | 🟢 Resolved | 태블릿 인게임 HUD (`768×1024`) | 넓은 태블릿 상단 바에 아이콘만 표시되고 하단 단일 버튼이 744px 전체로 늘어남 | `isSmallMobile`(≤639px)과 `isMobile`(≤900px) 분리해 태블릿 상단 텍스트 라벨 유지, 태블릿 `.action-dock` `max-width: 560px` 중앙 정렬 |
| ISS-016 | 🟢 Resolved | 상단 바 `나가기` (전 뷰포트) | 진행 중 게임에서 클릭 시 확인 없이 즉시 파기 | `showExitConfirm` 확인 모달(`계속 플레이` / `로비로 나가기`) 추가 및 버튼 명칭 `나가기`로 통일 |
| ISS-017 | 🟢 Resolved | 데스크톱 액션 독↔우측 HUD (`1280×800`) | 넓은 `.action-dock`이 더 넓은 `.right-hud`와 `8×47px` 겹침 | `.action-dock` `left: calc(50% - 27px); max-width: calc(100vw - 624px)` 적용 (실측 겹침 `0px`) |
| ISS-018 | 🟢 Resolved | 모바일 2D 전체 노선도 (`390×844`) | 기본 라벨 `3.9px` 판독 불가, 핀치/휠 줌 미지원, 드래그 팬 중 역 클릭 오발동 | 모바일 초기 줌 `1.55×`, 최대 `3.2×`, 휠/핀치 줌 + `setPointerCapture` + `> 6px` 드래그 시 클릭 무시 적용 |
| ISS-019 | 🟢 Resolved | 모바일·태블릿 터치 타깃 (`390×844`, `768×1024`) | 상단 버튼(`30px`), 시트 탭(`31px`), 보유 역 칩(`26px`), `.btn-xs`(`24px`)가 40px 미만 | 모바일·태블릿 버튼/탭 `min-height: 40px`(실측 `40px`), 칩 `38px`, `.btn-xs` `36px` 확보 |
| ISS-020 | 🟢 Resolved | 모바일 상단 3D 라벨 비침 (`390×844`) | 상단 바 위·사이 6px 틈새로 3D 라벨 노출 | `.mobile-top-shell` 통합 불투명 컨테이너(`top: 0`)로 틈새 완전 제거 |
| ISS-021 | 🟢 Resolved | 2D/3D 라벨·배지 충돌 (전 뷰포트) | 2D 플레이어 마커가 역명과 겹치고 3D 열차 배지가 역 가격을 가림 | 2D `computeLabelPlacements` 장애물에 플레이어 마커 추가, 3D 열차 `<Html>` 높이 `y: 0.62 → 0.92` 상향 |
| ISS-022 | 🟢 Resolved | 데스크톱 우측 로그 협소 (`1280×800`) | 역 상세 확장 시 로그 영역이 4줄(`140px`)로 축소 | `.right-hud` `bottom: 16px` 확장 + 미니맵 높이 `128px` 조정으로 로그 공간 확보 |
| ISS-023 | 🟢 Resolved | 터치 기기 키보드/마우스 안내 (`390×844`, `768×1024`) | 모바일·태블릿에서 `(Space)` 단축키 및 마우스 안내 노출 | 터치 뷰포트에서 `(Space)` 생략 및 터치 제스처 안내(`한 손 드래그 · 두 손 핀치`)로 분기 |
| ISS-024 | 🟢 Resolved | 미세 레이아웃·텍스트 다듬기 (전 뷰포트) | 모바일 `개발 가능 N` 단독 부유, 맵 설명 1글자(`역`) 줄바꿈, `동대문역사…` 고정 말줄임 | `개발 가능 N`을 시트 바 우측 통합(`hideHeader`), `word-break: keep-all`, 데스크톱/확대 시 전체 역명 표시 |
| ISS-025 | 🟢 Resolved | 모바일 온라인 방 상단바 (`≤ 639px`) | `🌐 F2AG48` 방 코드 배지가 두 줄로 갈라지고 우측 `나가기` 버튼이 2줄로 밀림 | `.room-pill` `white-space: nowrap`, 모바일에서 방 코드를 부제목(`R21/30 · 호스트 · 🌐 코드`)으로 이동, `.top-actions` `flex-wrap: nowrap`으로 1줄 고정 |
| ISS-026 | 🟢 Resolved | 모바일 3D 리플레이 화면 & 컨트롤러 (`≤ 900px`) | 리플레이 `.action-dock`이 데스크톱 오프셋(`left: calc(50% - 27px)`)을 상속받아 좌측 치우침, 상단바 2줄 깨짐, 4인 스코어바 누락 | 모바일 `.action-dock` 전역 좌우 `8px` 중앙 정렬, `.replay-slider` 100% 폭, 리플레이 화면에 `.mobile-top-shell` + 4인 미니 스코어바 적용 |
| ISS-027 | 🟢 Resolved | UI 아이콘 전반 (전 뷰포트) | 이모지 아이콘이 OS·글꼴마다 모양/줄 높이가 달라지고, `🌐`가 언어 선택·온라인 방·방 코드·전체 조망 4가지 의미로 겹쳐 쓰임 | `lucide-react` SVG `UiIcon` 의미 단위 레지스트리(`src/ui/icons.tsx`) 도입, 5개 언어 문구에서 아이콘 글리프 제거(`tests/ui-icons.test.ts`로 회귀 방지), `🌐` → `Languages`/`Globe`/`Scan` 분리, 시세 ▲▼ → `TrendingUp/Down`, Lv5 ★ → 채움 `Star` |
| ISS-028 | 🟢 Resolved | 도쿄 맵 도심 노드 겹침 (`tokyoMap.ts`, 데스크톱 3D) | 생략역(점)이 셀 사이 직선 보간으로 배치되어 宝町·京橋, 御徒町·仲御徒町(동일 좌표), 小川町(御茶ノ水 건물 위), 銀座(浅草線·山手線 선로 위), 秋葉原·末広町, 日比谷·桜田門, 赤坂見附·赤坂, 新宿三丁目·東新宿 등이 서로 또는 타 노선 선로와 겹침 | `TOKYO_READABILITY_NUDGES` 게임적 허용 오프셋(점 ≤ 1.0, 셀 ≤ 0.5, 최종 좌표에만 적용)을 로컬 솔버로 산출해 노드 간격·점 라벨·타 노선 선로 이격 확보, `tests/core.test.ts` 회귀 테스트 추가, 데스크톱 3D 8개 지점 전후 캡처로 검수 |
| ISS-029 | 🟢 Resolved | 베이징 맵 시단 서쪽 노드·선로 겹침 (`beijingMap.ts`, 데스크톱 3D) | 19호선이 平安里→牛街 직선으로 1·2·7호선 교차 구간을 가로지르면서 보간된 점 太平桥(19호선)가 1호선 선로 위, 长椿街(2호선)·广安门内(7호선)가 19호선 선로 위에 놓이고 广安门内·牛街가 서로 겹쳐 가짜 환승역처럼 보임 | `BEIJING_READABILITY_NUDGES`(太平桥·广安门内 점 2개, ≤ 0.68, 최종 좌표에만 적용)를 로컬 솔버로 기준치 +0.2 여유를 두고 산출, 베이징 전 노드(133개) 간격·타 노선 선로 이격을 검사하는 `tests/core.test.ts` 회귀 테스트 추가, 데스크톱 3D 西单·复兴门·菜市口·宣武门 전후 캡처로 검수 |
| ISS-030 | 🟢 Resolved | 모스크바 맵 북부 생략역 겹침 (`moscowMap.ts`, 데스크톱 3D) | 페트롭스코-라주몹스카야 북쪽에서 9호선 점 티미랴젭스카야와 10호선 점 폰비진스카야가 셀 사이 직선 보간으로 0.73 간격까지 붙어 점·라벨이 겹침 (기준 0.95) | `MOSCOW_READABILITY_NUDGES`(티미랴젭스카야 점 1개, 0.45, 최종 좌표에만 적용)를 로컬 솔버로 기준치 +0.2 여유를 두고 산출, 모스크바 전 노드(85개) 간격·타 노선 선로 이격·수역 침범을 검사하는 `tests/core.test.ts` 회귀 테스트 추가, 데스크톱 3D 8개 지점(페트롭스코-라주몹스카야·테아트랄나야·키타이고로드·타간스카야·키옙스카야·엘렉트로자봇스카야·델로보이 첸트르·루즈니키) 전후 캡처로 검수 |
| ISS-031 | 🟢 Resolved | 서울 맵 생략역 i18n (`seoulI18n.ts`, 전 뷰포트 3D 라벨) | 서울 생략역(점) 74개에 `i18n`이 아예 없어 `en`·`ja`·`zh-CN`·`zh-TW`·`ru` 사용자에게도 3D 점 라벨이 한국어(`을입`, `상왕십리`, `한양대` 등)로 표시됨. `tests/map-i18n.test.ts`는 "i18n이 있는 항목은 전 로케일" 규칙이라 통과함 | `SEOUL_STATION_I18N`에 생략역 74개 5개 로케일 추가(en 서울교통공사 공식 로마자, ja·zh 공식 역명, ru 콘체비치 표기 — 셀과 동일 규칙), `buildSeoulStations()` 점 생성에 `i18n` 연결, `tests/map-i18n.test.ts`의 "모든 노드 i18n 필수" 검사를 모스크바와 함께 서울로 확장, `en` 3D 점 라벨 캡처(왕십리·사당·공덕)로 검수 |
| ISS-033 | 🟢 Resolved | AI 난이도 사다리 (`LocalAiAdapter`, 이중 순환선 맵 베이징·모스크바) | `scripts/balance-benchmark.ts` 사다리 시리즈(200판)에서 이중 순환선 맵의 난이도 구분이 무너짐 — 베이징 Classic 초급 27.0% > 중급 13.5%, 모스크바 Classic 하위 3단계가 3%p 이내, Speed/Hyper에서 중급이 고급을 이김(모스크바 Hyper 51.0% vs 42.0%, 서울 Hyper 60.5% vs 25.5%). 교통이 고르게 퍼진 맵에서는 임대 수익 차가 작아 경매 헐값 낙찰이 순자산을 좌우하는데, 현금이 마른 중급·고급이 입찰하지 못해 초급(60%·최소 보유 50)이 헐값을 독식했고, 중급은 독점을 완성해도 개발 자금이 없었음. 자유 건설에서는 고급이 한 역을 Lv4~5로 쌓다가 경로 선택으로 회피당했고, 고급의 저지용 인수는 피인수자에게 순자산을 넘겨줌 | `src/ai/` 한정 수정: 중급·고급은 경매에서 +10 단위로 올리고 낙찰 역의 저당가치(중급 50%·고급 100%)를 유동성으로 계산, 중급도 현금 200 미만일 때 비독점 역을 저당해 독점 개발, 자유 건설 상한 중급 Lv2·고급 Lv3, 고급 인수는 남은 라운드를 따지는 수익 기준으로 축소, 고급은 마지막 턴에 시세 기준 저당·상환으로 순자산 정리, 초급 입찰 상한 60%→50%, 약급은 자기 구역을 완성하는 공모주만 현금 여유(매수 후 600 이상) 시 매입. 200판 벤치마크 15개 조합 전부 단조 증가(Classic·Trade·Takeover 최소 간격 6.5%p, 베이징 Classic 8.5/21.0/30.0/40.5), 800판 재검증 최소 간격 5.6%p. 모스크바 구역 E/F 완화(82d411b) 적용 후 모스크바 200판 벤치마크는 Takeover 약급→중급 간격만 3.5%p(800판 7.0%p, 표본 편차). 부작용: 4×중급 미러 Classic 파산율 약 9% → 19% |
| ISS-034 | 🟢 Resolved | 게임 매뉴얼 (`GameManualModal`, 전 뷰포트, 6개 언어) | 매뉴얼 본문이 서울 기준으로 고정되어 "순환선(서울 2호선)", "46개 환승역", "230억" 등이 모든 도시·언어에 그대로 표시됨. 도쿄·베이징·모스크바에서는 셀 수·순환선·금액이 화면과 다르고(예: 도쿄 화면 ¥23億 vs 매뉴얼 230億), 이중 순환선 맵 설명이 없음 | 매뉴얼에 현재 맵(로비는 선택한 맵, 게임 중은 진행 중인 맵)과 규칙을 넘겨 본사 후보 수·본사가·순환선 이름·셀 수·정산금·허브 수와 사용료 단계·명소 수와 주사위당 사용료를 `{placeholder}`로 채우고, 금액은 UI와 같은 도시 통화 포맷터로 표시 |
| ISS-037 | 🟢 Resolved | 싱가포르 맵 도심 노드·선로 겹침 (`singaporeMap.ts`, 데스크톱 3D) | 시빅 지구·CBD 역 간격이 100m 안팎이라 투영 배율 270에서 셀·점 겹침과 타 노선 선로 침범 24건 — 다운타운선 Chinatown → MacPherson 직선 구간이 도비갓 지선 위를 지나 Esplanade·Bencoolen이 0.2까지 붙고, City Hall·Tanjong Pagar·Kallang 셀이 다른 노선 선로 위에 놓임 | 투영 배율을 330으로 키워 9건으로 줄이고, 테스트와 같은 기준으로 탐색한 `SINGAPORE_READABILITY_NUDGES` 12개(셀 최대 0.49, 점 최대 0.75, 최종 좌표에만 적용)로 0건. 셀 사이 직선 보간으로 마리나 저수지·해협에 빠지는 점은 가까운 해안으로 옮김. 전 노드 100개 간격·선로 이격·수역 침범 회귀 테스트를 `tests/core.test.ts`에 추가, 데스크톱 3D 5개 지점(City Hall·Tanjong Pagar·Raffles Place·Kallang·Promenade) 전후 캡처로 검수 |
| ISS-038 | 🟢 Resolved | 싱가포르 맵 v1 밸런스 (`singaporeMap.ts`, 밸런스 벤치마크) | 최고가 L존(Promenade·Bayfront·Marina Bay)이 서클선 위에 연속 배치되어 서울·모스크바 최고가 존보다 2배 이상 자주 정차 — 파산율 Classic 25.5%(서울 19.5%)·Hyper 19.6%(서울 1.1%), Promenade·MacPherson 본사 승률 37–51%, Classic·Trade 사다리 단조 증가 실패 | v2: Marina Bay를 허브로, Paya Lebar를 일반 역으로 바꾸고 존 6개 재배치(L = Raffles Place·Bayfront·Clarke Quay), 전 존 개발 임대료 80%, 붐비는 서클선 C·E존 추가 40% 완화, 16개 후보 스캔으로 본사 후보 교체. 200판 결과 파산율 Classic 14.9%·Hyper 1.0%, HQ 승률 편차 8.8–14.9%, 5개 시나리오 모두 단조 증가 |
| ISS-039 | 🟢 Resolved | 2D 전체 노선도 가장자리 라벨 잘림 (`FullMapOverlay`, 데스크톱 `1280×800`) | 가로로 넓은 싱가포르 맵에서 서쪽 끝 셀 라벨(`Holland Village`, `Kent Ridge`)이 왼쪽 후보 위치를 골라 노선도 테두리 밖으로 잘림 — 라벨 배치기가 화면 프레임을 고려하지 않음 | `computeLabelPlacements`에 맞춤 프레임을 넘겨 프레임 밖으로 나가는 라벨 면적에 감점(×10). 싱가포르 `en`·모스크바 `ru` 데스크톱 전체 노선도 캡처로 검수 |
