# React 스터디 로드맵

`My Study Dashboard`를 직접 만들며 React를 익히는 전체 학습 계획이다. 각 문서를 읽고 구현한 뒤, 브라우저 동작과 `npm run lint`, `npm run build`를 확인하고 다음 단계로 넘어간다.

## 전체 진행 현황

| 단계 | 상태 | 학습 주제 | 완성 결과 |
| --- | --- | --- | --- |
| 1~6 | 완료 | React 기초와 화면 구조 | Vite 앱, 레이아웃, 재사용 카드, props, `map` |
| 7~11 | 완료 | state 기반 할 일 관리 | 입력, 추가·삭제, 완료 처리, 컴포넌트 분리 |
| 12 | 완료 | 목록 필터링 | 전체·미완료·완료 보기 전환 |
| 13 | 완료 | 데이터 지속성 | 새로고침 후에도 유지되는 할 일과 공부 시간 |
| 14 | 완료 | `useEffect` 심화 | 자동 타이머와 cleanup |
| 15 | 다음 | 주간 공부 목표 | 목표 시간 입력과 달성률 표시 |
| 16~17 | 예정 | 대시보드 기능 확장 | 메모, 공부 기록 |
| 18~19 | 예정 | 여러 페이지와 API | Router, 비동기 데이터 처리 |
| 20~23 | 예정 | 완성도 높이기 | 접근성, 테스트, 성능, TypeScript, 배포 |

## 1단계. React 기초와 화면 구조 — 완료

학습 문서: `01_vite_project_setup.md` ~ `06_list_rendering_with_map.md`

- Vite 기반 React 프로젝트 생성과 실행
- `Header`, `Sidebar`, `Dashboard` 컴포넌트 조립
- CSS Grid로 대시보드 레이아웃 구성
- `DashboardCard`를 props로 재사용
- 배열과 `map`, `key`로 카드 목록 렌더링

핵심 개념: JSX, 컴포넌트, import/export, `className`, props, `map`, `key`

## 2단계. State 기반 할 일 관리 — 완료

학습 문서: `07_use_state_basics.md` ~ `11_todo_component_composition.md`

- `useState`로 공부 시간과 입력값 관리
- controlled input과 `form` 제출 처리
- 배열 state에 할 일 추가·삭제
- 체크박스로 완료 상태 변경
- `TodoForm`, `TodoList`, `TodoItem`으로 관심사 분리

핵심 개념: `useState`, 이벤트 처리, 함수형 업데이트, 불변성, `filter`, 객체 스프레드, 콜백 props

## 3단계. 목록 필터링과 파생 데이터 — 완료

학습 문서: `12_todo_filtering.md`

- `filter` state 만들기
- 전체·미완료·완료 버튼으로 보기 방식 전환
- 원본 `todos`를 수정하지 않고 `visibleTodos` 계산
- 현재 선택된 필터 버튼에 스타일 적용
- 필터된 목록에서도 완료·삭제 동작 확인

핵심 개념: 파생 데이터, 배열 `filter()`, 조건부 `className`, 단방향 데이터 흐름

## 4단계. 데이터 지속성 — 완료

학습 문서: `13_todo_local_storage.md`

- `localStorage`에서 초기 할 일 불러오기
- `todos`가 변경될 때 브라우저 저장소에 저장하기
- 새로고침 뒤에도 할 일과 공부 시간이 남는지 확인하기
- 저장 데이터가 없거나 형식이 잘못된 경우 안전하게 처리하기

핵심 개념: `localStorage`, JSON 직렬화/역직렬화, 초기 state

## 5단계. useEffect 심화 — 완료

학습 문서: `14_use_effect_basics.md`

- 의존성 배열을 기준으로 effect가 실행되는 시점 이해하기
- 자동 공부 타이머에 `setInterval()`과 cleanup 적용하기
- 타이머, 저장, 브라우저 제목 effect의 책임 분리하기
- state 변경과 side effect를 구분하기

핵심 개념: `useEffect`, side effect, 의존성 배열, cleanup

## 6단계. 대시보드 기능 확장 — 다음

다음 학습 문서: `15_study_goal.md`

- 주간 공부 목표 생성 및 달성률 표시

이후 예정 학습 문서: `16_study_memo.md`, `17_study_log.md`

- 메모 추가·삭제와 최근 메모 표시
- 날짜별 공부 시간 기록과 합계 계산
- 대시보드 카드에 각 기능의 요약 정보 연결

핵심 개념: 객체·배열 state 확장, 계산된 값, 폼 재사용, 컴포넌트 설계

## 7단계. 여러 페이지 구성 — 예정

예정 학습 문서: `18_react_router.md`

- `react-router-dom` 설치
- 대시보드, 할 일, 메모, 공부 기록 페이지 생성
- 공통 레이아웃과 Sidebar 네비게이션 연결
- 현재 경로에 맞는 메뉴 스타일 처리

핵심 개념: Router, Route, Link/NavLink, 페이지 컴포넌트, 중첩 레이아웃

## 8단계. 외부 API와 비동기 처리 — 예정

예정 학습 문서: `19_fetch_api.md`

- 간단한 공개 API에서 데이터 가져오기
- 로딩·성공·오류 상태를 각각 화면에 표시하기
- 다시 불러오기 기능 만들기
- API 응답을 대시보드 카드로 렌더링하기

핵심 개념: `fetch`, `async`/`await`, loading/error state, `useEffect`

## 9단계. 사용성·품질·배포 — 예정

예정 학습 문서: `20_accessibility_forms.md` ~ `23_deploy.md`

- 폼 검증과 오류·성공 피드백 추가
- `label`, 버튼 상태, 키보드 조작을 고려한 접근성 개선
- 모바일 화면을 고려한 반응형 레이아웃과 빈 상태 UI 정리
- 컴포넌트와 사용자 상호작용 테스트 작성
- `useMemo`, `useCallback`이 실제로 필요한 경우와 불필요한 경우 비교
- JavaScript 코드를 TypeScript로 점진적으로 리팩터링
- lint, build, 테스트를 기준으로 기능 검사하기
- README 정리와 Vercel 또는 Netlify 배포

핵심 개념: 폼 검증, 접근성, 반응형 CSS, 테스트, 성능 최적화, TypeScript, 리팩터링, 프로덕션 빌드, 배포

### 마무리 단계의 세부 순서

| 문서 | 주제 | 반드시 확인할 것 |
| --- | --- | --- |
| `20_accessibility_forms.md` | 폼 검증과 접근성 | 빈 입력 오류, `label`, 키보드 조작, 비활성 버튼의 이유 |
| `21_responsive_testing.md` | 반응형 UI와 테스트 | 모바일 레이아웃, 빈 상태, 핵심 상호작용 테스트 |
| `22_performance_typescript.md` | 성능 기본과 TypeScript | 불필요한 memoization 피하기, props·state 타입 선언 |
| `23_deploy.md` | 최종 점검과 배포 | lint·build·테스트 통과, 배포 URL과 README |

## 단계별 완료 기준

1. 해당 문서의 확인 기준을 브라우저에서 직접 점검한다.
2. `npm run lint`를 실행한다.
3. `npm run build`를 실행한다.
4. 검사 통과 후 다음 문서를 생성한다.
