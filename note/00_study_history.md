# 0. React Study History

이 문서는 다른 세션에서 이어서 작업하기 위한 진행 히스토리이다.

## 이 프로젝트의 목적과 학습 사이클

이 프로젝트는 에이전트가 React 학습 과정을 순서대로 설계하고, 사용자가 문서를 읽은 뒤 직접 코드를 작성하며 익히는 실습형 스터디이다.

학습은 아래 사이클을 반복한다.

```text
1. 에이전트가 현재 진도에 맞는 다음 학습 문서를 note/에 만든다.
2. 사용자가 문서를 읽고, 안내된 내용을 직접 프로젝트 코드에 실습한다.
3. 사용자가 검사요청하면 에이전트가 코드, lint, build, 브라우저 동작을 검사한다.
4. 에이전트는 통과 여부와 보완할 점을 설명한다.
5. 사용자가 다음 과정 문서를 요청하면 에이전트가 다음 학습 문서를 만든다.
6. 주요 진도가 끝날 때마다 이 히스토리를 현행화한다.
```

에이전트는 사용자의 실습 코드를 임의로 고치지 않는다. 사용자가 명시적으로 수정을 요청하기 전까지는 검사 결과와 개선 방향만 안내한다.

## 프로젝트 목적

리액트를 문법만 따로 외우지 않고, `My Study Dashboard`라는 작은 대시보드 앱을 만들면서 익힌다.

현재 목표는 아래 순서로 React 기본기를 쌓는 것이다.

- 컴포넌트 만들기
- 컴포넌트 조립하기
- CSS로 레이아웃 잡기
- props로 데이터 전달하기
- 배열과 `map`으로 목록 렌더링하기
- `useState`로 화면 상태 바꾸기
- controlled component로 입력값 관리하기
- 배열 state에 데이터 추가·삭제하기
- 배열 안의 객체 상태 업데이트하기

## 현재 프로젝트 상태

프로젝트는 Vite 기반 React 앱이다.

주요 파일 구조:

```text
src/
  components/
    DashboardCard.jsx
    Header.jsx
    Sidebar.jsx
  pages/
    Dashboard.jsx
  App.jsx
  App.css
  index.css
  main.jsx
note/
  00_study_history.md
  00_study_roadmap.md
  01_vite_project_setup.md
  02_react_component_basics.md
  03_component_composition.md
  04_css_dashboard_layout.md
  05_reusable_components_with_props.md
  06_list_rendering_with_map.md
  07_use_state_basics.md
  08_controlled_input.md
  09_todo_list_array_state.md
  10_todo_completion_state.md
  11_todo_component_composition.md
  12_todo_filtering.md
  13_todo_local_storage.md
  14_use_effect_basics.md
  15_study_goal.md
```

## 완료한 실습

### 1. 프로젝트 생성

문서: `note/01_vite_project_setup.md`

완료한 내용:

- Vite로 React 프로젝트 생성
- `npm install`
- `npm run dev`
- 기본 폴더 구조 준비
- `components`, `pages`, `App.jsx`, `main.jsx` 역할 정리

### 2. 첫 번째 컴포넌트 만들기

문서: `note/02_react_component_basics.md`

완료한 내용:

- `Header.jsx` 컴포넌트 작성
- `App.jsx`에서 `Header` import
- JSX, 컴포넌트, `export default`, `import` 개념 학습

### 3. 화면을 여러 컴포넌트로 나누기

문서: `note/03_component_composition.md`

완료한 내용:

- `Sidebar.jsx` 작성
- `Dashboard.jsx` 작성
- `App.jsx`에서 `Header`, `Sidebar`, `Dashboard` 조립
- React Fragment와 컴포넌트 조립 개념 학습

### 4. CSS로 기본 레이아웃 잡기

문서: `note/04_css_dashboard_layout.md`

완료한 내용:

- `app-shell`, `app-main` 구조 구성
- 왼쪽 Sidebar, 오른쪽 Header + Dashboard 형태로 배치
- `className` 사용
- `App.css`, `index.css` 정리
- CSS Grid, `min-height: 100vh`, `gap` 개념 학습

### 5. props로 재사용 가능한 카드 만들기

문서: `note/05_reusable_components_with_props.md`

완료한 내용:

- `DashboardCard.jsx` 컴포넌트 생성
- `title`, `description`, `label` props 전달
- `label`이 있을 때만 보여주는 조건부 렌더링 적용

현재 `DashboardCard.jsx` 핵심 형태:

```jsx
function DashboardCard({ label, title, description }) {
  return (
    <article className="dashboard-card">
      {label && <span>{label}</span>}
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default DashboardCard
```

### 6. 배열과 map으로 카드 목록 렌더링하기

문서: `note/06_list_rendering_with_map.md`

완료한 내용:

- `dashboardCards` 배열 생성
- `map`으로 `DashboardCard` 목록 렌더링
- `key` 사용
- 스프레드 props 사용

현재 `Dashboard.jsx`에서는 아래 형태를 사용한다.

```jsx
{dashboardCards.map((card) => {
  return <DashboardCard key={card.label} {...card} />
})}
```

주의할 점:

- 예전 방식과 비교하기 위한 주석 코드가 남아 있다.
- 최종 정리 시 주석 처리된 이전 `map` 예시는 삭제해도 된다.

### 7. useState로 화면 상태 바꾸기

문서: `note/07_use_state_basics.md`

완료한 내용:

- `useState` import
- `studyMinutes` state 생성
- `30분 추가`, `5분 추가`, `초기화` 버튼 구현
- `studyMinutes >= 60`일 때 조건부 문구 표시
- 이전 state 기준 함수형 업데이트 사용

현재 `Dashboard.jsx`의 state 관련 핵심 형태:

```jsx
const [studyMinutes, setStudyMinutes] = useState(0)

function add(m) {
  if (m === 0) {
    setStudyMinutes(0)
    return
  }

  setStudyMinutes((prevMinutes) => prevMinutes + m)
}
```

조건부 렌더링:

```jsx
{studyMinutes >= 60 && <p>한시간 이상 공부했어요.</p>}
```

### 8. 입력창과 controlled component

문서: `note/08_controlled_input.md`

완료한 내용:

- `todoText` state로 입력값 관리
- `value`와 `onChange`로 controlled input 구현
- `form`의 `onSubmit`과 `event.preventDefault()` 사용
- `trim()`으로 공백 입력 방지
- 입력 후 입력창 초기화

### 9. 배열 state로 할 일 목록 만들기

문서: `note/09_todo_list_array_state.md`

완료한 내용:

- `todos` 배열 state 생성
- 새 할 일을 `{ id, text }` 객체로 생성
- 함수형 업데이트와 스프레드 문법으로 목록에 추가
- `map`과 `key={todo.id}`로 목록 렌더링
- `filter`로 특정 할 일 삭제
- 할 일이 없을 때 안내 문구 조건부 렌더링

### 10. 할 일 완료 상태 관리하기

문서: `note/10_todo_completion_state.md`

완료한 내용:

- 새 할 일에 `completed: false` 추가
- `checked`와 `onChange`로 controlled checkbox 구현
- `map`과 객체 스프레드로 선택한 할 일만 업데이트
- `completed: !todo.completed`로 완료 상태 반전
- 조건부 `className`과 CSS로 완료 항목에 취소선 적용
- 완료된 할 일도 정상 삭제되는지 확인

### 11~12. 할 일 컴포넌트 분리와 필터링

문서: `note/11_todo_component_composition.md`, `note/12_todo_filtering.md`

완료한 내용:

- `TodoForm`, `TodoList`, `TodoItem`, `TodoFilter`로 할 일 UI의 역할 분리
- 전체·미완료·완료 필터 state와 `visibleTodos` 파생 데이터 적용
- 필터별 항목 수와 빈 목록 안내 문구 처리

### 13. 데이터 지속성

문서: `note/13_todo_local_storage.md`

완료한 내용:

- `localStorage`에서 초기 할 일 불러오기
- `todos` 변경 시 JSON 형태로 저장하기
- 잘못된 저장 데이터와 빈 저장소를 안전하게 처리하기
- 할 일 전체 초기화와 공부 시간 저장·복원 도전 과제 구현

### 14. useEffect 의존성 배열과 cleanup

문서: `note/14_use_effect_basics.md`

완료한 내용:

- `isTimerRunning` state로 자동 공부 타이머의 실행 상태 관리
- `setInterval()`로 1분마다 공부 시간을 증가시키기
- cleanup의 `clearInterval()`로 일시 정지 때 타이머 정리
- 공부 시간 저장 effect와 브라우저 제목 effect를 타이머 effect에서 분리
- 의존성 배열 경고를 해결하고 `npm run lint`를 경고 없이 통과

현재 할 일 객체의 형태:

```jsx
{
  id: Date.now(),
  text: trimmedText,
  completed: false,
}
```

현재 상태 변경 핵심 형태:

```jsx
function handleTodoToggle(todoId) {
  setTodos((prevTodos) => {
    return prevTodos.map((todo) => {
      if (todo.id === todoId) {
        return {
          ...todo,
          completed: !todo.completed,
        }
      }

      return todo
    })
  })
}
```

### 11. 할 일 UI를 컴포넌트로 분리하고 props로 연결하기

문서: `note/11_todo_component_composition.md`

완료한 내용:

- `TodoForm`, `TodoList`, `TodoItem` 컴포넌트 생성
- `Dashboard`가 `todoText`, `todos` state와 등록·완료·삭제 함수를 계속 관리
- `TodoForm`에 입력값과 제출 함수를 props로 전달
- `TodoList`에서 빈 목록 안내와 `todos.map` 목록 렌더링 담당
- `TodoItem`에서 한 항목의 체크박스, 상태 표시, 삭제 버튼 담당
- Fragment로 목록 요약과 `<ul>`을 올바르게 묶음
- 전체 할 일 수와 미완료 할 일 수 표시 기능을 추가로 구현

현재 구조:

```text
Dashboard (state와 이벤트 함수)
  ├─ TodoForm
  └─ TodoList
       └─ TodoItem
```

### 12. 필터 state로 할 일 목록 골라 보기

문서: `note/12_todo_filtering.md`

완료한 내용:

- `filter` state로 현재 보기 방식 관리
- `todos.filter()`로 `visibleTodos` 계산
- 전체·미완료·완료 필터 버튼 구현
- 선택한 필터 버튼에 `selected` className 적용
- `TodoList`에는 원본 `todos`가 아닌 `visibleTodos` 전달
- 필터별 할 일 개수 표시 기능 구현
- 각 필터에서 결과가 없을 때 다른 안내 문구 표시
- 필터링된 목록에서도 완료 변경과 삭제가 정상 동작하는지 확인

현재 할 일 관련 구조:

```text
Dashboard (todos, filter state와 이벤트 함수)
  ├─ TodoForm
  ├─ TodoFilter
  └─ TodoList (visibleTodos)
       └─ TodoItem
```

## 최근 검사 결과

14번 실습을 마친 뒤 아래 검사를 통과했다.

```shell
npm run lint
npm run build
```

브라우저에서 아래 동작도 확인했다.

- 여러 할 일 등록 및 개별 삭제
- 빈 값과 공백만 입력했을 때 등록 방지
- 체크박스로 특정 할 일만 완료·미완료 전환
- 완료 스타일 적용 및 완료된 할 일 삭제
- 전체·미완료·완료 필터 전환
- 필터별 개수 갱신과 빈 결과 안내 문구
- 필터링된 목록에서 완료 변경·삭제
- 기존 공부 시간 버튼과 60분 조건부 문구
- 할 일 초기화와 공부 시간 저장·초기화 후 새로고침 유지
- 자동 타이머 시작·일시 정지와 cleanup
- 타이머 실행 중 브라우저 제목 변경, 정지 후 기본 제목 복원
- `key`, `checked` 관련 브라우저 경고 없음

## 다음 학습 과정

문서: `note/15_study_goal.md`

다음 실습에서는 `studyMinutes`를 기준으로 주간 목표와 달성률을 만든다.

- `weeklyGoal`, `goalInput` state로 목표 시간과 숫자 입력값 분리
- `studyMinutes`, `weeklyGoal`에서 `goalProgress` 파생 데이터 계산
- 목표 변경 폼과 100% 달성 메시지 추가
- 기존 `Goal` 정적 카드를 실제 목표 카드로 교체

실습 코드는 사용자가 직접 작성한 뒤 검사 요청을 한다.

## 현재 코드에서 눈여겨볼 점

### 1. 필터링은 원본 배열을 바꾸지 않는다

`todos`는 모든 할 일 데이터를 유지하고, `visibleTodos`만 화면에 보여 줄 값을 계산한다.

```jsx
const visibleTodos = todos.filter((todo) => {
  if (filter === 'active') return !todo.completed
  if (filter === 'completed') return todo.completed
  return true
})
```

필터를 바꿔도 할 일이 삭제되지 않는 이유는 원본 `todos`를 수정하지 않기 때문이다.

### 2. 필터 버튼은 별도 컴포넌트다

`TodoFilter`가 필터 버튼과 필터별 개수를 담당한다. `Dashboard`는 `filter`와 `setFilter`를 props로 전달한다.

### 3. effect는 책임별로 분리한다

자동 타이머, 저장, 브라우저 제목 변경은 모두 side effect이지만 실행 조건이 다르다. 각 effect는 필요한 값만 의존성 배열에 넣는다.

```jsx
useEffect(() => {
  // 타이머 생성과 cleanup
}, [isTimerRunning])

useEffect(() => {
  // 공부 시간 저장과 제목 변경
}, [isTimerRunning, studyMinutes])
```

이렇게 나누면 lint가 알려 주는 의존성 배열 경고를 피하고, 각 effect의 역할도 명확해진다.

### 4. import와 JSX 스타일

현재 코드는 아래처럼 작성된 부분이 있다.

```jsx
import {useState} from "react";
```

동작에는 문제가 없지만, 이후 포맷터를 도입하면 아래처럼 정리될 수 있다.

```jsx
import { useState } from 'react'
```

지금 단계에서는 기능 학습이 우선이므로 필수 수정 사항은 아니다.

### 5. 할 일 목록의 `id`와 `key`

할 일 객체의 `id`는 데이터 항목을 구분하고, JSX의 `key`는 React가 목록 항목을 구분할 때 사용한다.

```jsx
<li key={todo.id}>
```

현재 학습용 앱에서는 `Date.now()`로 `id`를 만들고 있다. 간단한 로컬 실습에는 충분하지만, 실제 서비스에서는 보통 서버나 데이터베이스가 생성한 id를 사용한다.

## 다음에 진행할 단계

다음 단계는 **주간 공부 목표를 만들고 달성률을 계산하기**이다.

추천 문서명:

```text
note/15_study_goal.md
```

다음 목표:

- 주간 목표 시간 state 만들기
- 현재 공부 시간과 목표 시간을 비교해 달성률 계산하기
- 목표 달성 여부를 조건부 렌더링으로 보여 주기
- 목표 데이터를 localStorage에 저장하기

핵심 흐름:

```text
studyMinutes와 weeklyGoal 변경
  → 달성률 계산
  → 목표 달성 상태 표시
```

다음 단계의 핵심 개념:

```jsx
const progress = Math.min((studyMinutes / weeklyGoal) * 100, 100)
```

## 이어받는 세션을 위한 한 줄 요약

현재는 React 기본 구조, props, 목록 렌더링, state, controlled input, 배열 state의 추가·삭제, 체크박스 완료 상태, 컴포넌트 분리, 필터링, localStorage 지속성, useEffect와 cleanup까지 완료했다. 다음은 주간 공부 목표와 달성률을 만드는 단계다.
