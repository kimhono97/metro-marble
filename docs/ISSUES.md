# Metro Marble — Issue Board

발견된 UI/UX·기능·반응형 문제점과 해결 상태를 추적하는 이슈 게시판입니다.

- 상태 표기: `🔴 Open` / `🟡 In Progress` / `🟢 Resolved`

---

## 1. Open Issues

*(현재 등록된 오픈 이슈 없음)*

---

## 2. Resolved Issues

| ID | 상태 | 영역 / 뷰포트 | 증상 | 해결 내역 |
|---|---|---|---|---|
| ISS-001 | 🟢 Resolved | 3D HUD (`MetroScene`) | Drei `<Html>` 3D 역 라벨이 HUD 패널 및 모달 위로 올라오는 z-index 겹침 | `.viewport-3d`에 `isolation: isolate; z-index: 1`, `<Html>`에 `zIndexRange={[4, 0]}` 적용 |
| ISS-002 | 🟢 Resolved | 3D 카메라 & 애니메이션 | 마우스 휠 확대 시 카메라가 원위치로 복귀 / 열차 워프 / 이동 완료 전 금액 변동 팝업 선표시 | 1회성 카메라 전환 + `OrbitControls` 상호작용 즉시 양보, 웨이포인트 스텝별 열차 주행, `onEvents` 순차 비동기 재생 적용 |
| ISS-003 | 🟢 Resolved | 서울 맵 지리 (`seoulMap.ts`) | 일부 통과역 점이 한강 위에 배치됨 / 여의도가 남쪽 육지에 붙어 보임 | 강 인접 통과역 실좌표 부여 + 수역 밀어내기 보정 + 샛강 지류 추가 + Vitest 수역 침범 0건 테스트 추가 |
| ISS-004 | 🟢 Resolved | 모바일 로비 (`≤ 900px`) | 좁은 모바일 화면에서 `라운드:`/`무제한`/`30초` 글자가 세로로 쪼개지고 `roster-row` 입력창이 우측으로 넘침 | `.round-picker` `flex-wrap` + `white-space: nowrap`, `.roster-input` `min-width: 0; width: 100%`, `.lobby-tabs` 2×2 그리드, `.mobile-bottom-stack` 수직 스택 적용 |
| ISS-005 | 🟢 Resolved | 반응형 전수 검수 (`390×844`, `768×1024`, `1280×800`) | 3개 뷰포트 로비·인게임 HUD·바텀 시트·모달 실측 검수 완료 (콘솔/WebGL 오류 0건) | 발견 항목을 `ISS-007`~`ISS-012`로 분리 등록 및 일괄 해결 |
| ISS-006 | 🟢 Resolved | 2D 전체 전략 노선도 (`FullMapOverlay`, 전 뷰포트) | 도심·여의도·강남 밀집 구간 2D SVG 역명 라벨 겹침 및 모바일 확대 수단 부재 | 8방향 탐욕(Greedy) 라벨 충돌 회피 배치기 + `paintOrder="stroke"` 다크 외곽선 + `+ 확대`/`- 축소`/드래그 이동 컨트롤 추가 |
| ISS-007 | 🟢 Resolved | 모바일 모달 (`390×844`) | `전체 맵` / `주가 차트` 모달이 우측으로 `4.4px` 넘쳐 테두리가 잘림 | 모바일 `.modal-backdrop { padding: 8px; }`, `.modal-card { width: 100%; max-width: 100%; }` 적용 |
| ISS-008 | 🟢 Resolved | 모바일 로비 (`390×844`) | `라운드:` 줄 끝에 `턴 제한:` 라벨만 남고 버튼들이 다음 줄로 분리됨 | `라운드`와 `턴 제한`을 각각 독립 `.picker-group`으로 분리해 라벨과 버튼이 함께 줄바꿈되도록 수정 |
| ISS-009 | 🟢 Resolved | 데스크톱 HUD (`1280×800`) | 긴 이벤트 발생 시 상단 중앙 `.status-banner`가 우측 미니맵 좌상단과 겹침 | `.status-banner`에 `max-width: calc(100vw - 640px); left: calc(50% - 24px)` 적용 |
| ISS-010 | 🟢 Resolved | 모바일 시트 & 상단바 (`390×844`) | 바텀 시트 내부 제목 중복 표시 및 상단바/스코어바 틈새로 3D 라벨 비침 | `.mobile-sheet-body` 중복 제목 숨김, 상단바/스코어바 불투명도 `0.95` 상향 및 간격 축소 |
| ISS-011 | 🟢 Resolved | 태블릿 로비 (`768×1024`) | 4개 운영사 행이 세로 1열로 쌓여 `게임 시작하기` 버튼이 `1024px` 아래로 밀림 | `@media (min-width: 640px) and (max-width: 900px)`에서 4탭 1줄 · 3열 맵 · 2×2 운영사 그리드 적용해 스크롤 없이 한 화면 수용 |
| ISS-012 | 🟢 Resolved | 데스크톱 3D 프레이밍 (`1280×800`) | 본사 선택·전체 조망 시 양쪽 사이드바가 외곽 역 일부를 가림 | 초기·전체 조망 카메라 거리/중심 보정(`x: 0.5, y: 44~45, z: 30~31`) + 상단 `패널 숨김`/`패널 보기` 토글 버튼 추가 |
