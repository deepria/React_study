# 3. 화면을 여러 컴포넌트로 나누기

## 오늘의 목표

`Header`만 있던 화면에 `Sidebar`와 `Dashboard`를 추가해서 앱의 기본 레이아웃을 만든다.

이번 실습의 핵심은 **여러 컴포넌트를 만들고 `App.jsx`에서 조립하는 것**이다.

## 목표 구조

```text
App
  Header
  Sidebar
  Dashboard
```

`App.jsx`는 모든 UI를 직접 작성하는 파일이 아니라, 여러 컴포넌트를 모아 앱의 큰 구조를 만드는 파일이라고 생각하면 된다.

## 1. `Sidebar.jsx` 작성

`src/components/Sidebar.jsx` 파일을 열고 아래 구조로 작성한다.

```jsx
function Sidebar() {
  return (
    <aside>
      <h2>메뉴</h2>
      <nav>
        <ul>
          <li>대시보드</li>
          <li>할 일</li>
          <li>공부 기록</li>
          <li>메모</li>
        </ul>
      </nav>
    </aside>
  )
}

export default Sidebar
```

여기서는 아직 클릭 기능을 만들지 않는다.

먼저 화면을 영역별로 나누는 것에 집중한다.

## 2. `Dashboard.jsx` 작성

`src/pages/Dashboard.jsx` 파일을 열고 아래 구조로 작성한다.

```jsx
function Dashboard() {
  return (
    <section>
      <h2>대시보드</h2>

      <article>
        <h3>오늘의 할 일</h3>
        <p>리액트 컴포넌트 구조 익히기</p>
      </article>

      <article>
        <h3>이번 주 목표</h3>
        <p>Header, Sidebar, Dashboard를 직접 만들어보기</p>
      </article>

      <article>
        <h3>최근 메모</h3>
        <p>컴포넌트는 화면의 한 조각을 담당하는 함수이다.</p>
      </article>
    </section>
  )
}

export default Dashboard
```

`Dashboard`는 하나의 페이지 단위 컴포넌트이다.

나중에 할 일 목록, 공부 기록, 메모 같은 기능이 이 안에 들어가거나 별도 컴포넌트로 분리된다.

## 3. `App.jsx`에서 컴포넌트 불러오기

`src/App.jsx` 상단에 import를 추가한다.

```jsx
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
```

이미 `Header` import가 있다면 중복으로 적지 않는다.

## 4. `App.jsx`에서 컴포넌트 조립하기

`App.jsx`의 `return` 안에서 세 컴포넌트를 함께 렌더링한다.

```jsx
return (
  <>
    <Header />
    <Sidebar />
    <Dashboard />
  </>
)
```

여기서 `<>...</>`는 React Fragment라고 부른다.

React 컴포넌트는 하나의 부모 요소를 반환해야 하는데, 불필요한 `div`를 만들고 싶지 않을 때 Fragment를 사용한다.

## 여기서 배운 개념

### 컴포넌트 조립

작은 컴포넌트를 만든 뒤 큰 컴포넌트에서 가져와 조립할 수 있다.

```jsx
<Header />
<Sidebar />
<Dashboard />
```

이렇게 작성하면 각 컴포넌트가 맡은 화면 조각이 순서대로 표시된다.

### `components`와 `pages` 구분

`components` 폴더에는 재사용 가능한 작은 UI 조각을 둔다.

예시:

- Header
- Sidebar
- Button
- TodoItem

`pages` 폴더에는 화면 하나를 대표하는 큰 단위 컴포넌트를 둔다.

예시:

- Dashboard
- Todos
- StudyLog
- Memo

### Fragment

여러 요소를 하나로 묶어서 반환할 때 사용한다.

```jsx
<>
  <Header />
  <Dashboard />
</>
```

화면에는 별도의 태그가 생기지 않는다.

## 확인 기준

아래 조건을 만족하면 이번 실습은 성공이다.

- `npm run dev` 실행 시 에러가 없다.
- 화면에 Header 영역이 보인다.
- 화면에 Sidebar 메뉴가 보인다.
- 화면에 Dashboard 카드 내용이 보인다.
- `Sidebar.jsx`의 메뉴 문구를 바꾸면 화면도 바뀐다.
- `Dashboard.jsx`의 카드 문구를 바꾸면 화면도 바뀐다.

## 직접 해볼 것

아래 내용을 직접 바꿔본다.

- Sidebar 메뉴에 `설정` 항목 추가하기
- Dashboard에 새로운 `article` 하나 추가하기
- `Header`, `Sidebar`, `Dashboard`의 문구를 내 프로젝트에 맞게 변경하기

예시:

```jsx
<article>
  <h3>공부 시간</h3>
  <p>오늘은 30분 동안 리액트 구조를 익힌다.</p>
</article>
```

## 자주 나는 실수

### export를 빼먹은 경우

컴포넌트 파일 아래에 `export default`가 없으면 다른 파일에서 import할 수 없다.

```jsx
export default Sidebar
```

### import 경로를 잘못 쓴 경우

파일 위치에 맞게 경로를 적어야 한다.

```jsx
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
```

### 컴포넌트 이름을 소문자로 시작한 경우

React 컴포넌트 이름은 대문자로 시작한다.

좋은 예:

```jsx
function Dashboard() {}
```

나쁜 예:

```jsx
function dashboard() {}
```

## 다음 단계

다음에는 CSS를 추가해서 현재 화면을 대시보드처럼 보이게 정리한다.

다음 목표:

- 전체 레이아웃 잡기
- 사이드바를 왼쪽에 배치하기
- 대시보드 카드를 보기 좋게 정렬하기
