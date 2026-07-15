# 4. CSS로 기본 레이아웃 잡기

## 오늘의 목표

이전 실습에서 만든 `Header`, `Sidebar`, `Dashboard`를 화면에서 보기 좋게 배치한다.

이번 실습의 핵심은 **컴포넌트에 `className`을 붙이고 CSS로 레이아웃을 조정하는 것**이다.

## 목표 화면 구조

```text
전체 화면
  왼쪽: Sidebar
  오른쪽:
    위: Header
    아래: Dashboard
```

코드 구조로 보면 이렇게 생각할 수 있다.

```text
App
  div.app-shell
    Sidebar
    main.app-main
      Header
      Dashboard
```

## 1. `App.jsx` 구조 정리하기

`App.jsx`의 `return`을 아래 구조로 정리한다.

```jsx
return (
  <div className="app-shell">
    <Sidebar />

    <main className="app-main">
      <Header />
      <Dashboard />
    </main>
  </div>
)
```

여기서 새로 나온 `className`은 HTML의 `class`와 비슷한 역할을 한다.

React에서는 JavaScript의 예약어인 `class`와 헷갈리지 않도록 `className`을 사용한다.

## 2. 각 컴포넌트에 className 추가하기

### `Header.jsx`

```jsx
function Header() {
  return (
    <header className="header">
      <h1>오늘의 공부 대시보드</h1>
      <p>React 스터디 1주차</p>
    </header>
  )
}
```

### `Sidebar.jsx`

```jsx
function Sidebar() {
  return (
    <aside className="sidebar">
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
```

### `Dashboard.jsx`

```jsx
function Dashboard() {
  return (
    <section className="dashboard">
      <h2>대시보드</h2>

      <article className="dashboard-card">
        <h3>오늘의 할 일</h3>
        <p>리액트 컴포넌트 구조 익히기</p>
      </article>

      <article className="dashboard-card">
        <h3>이번 주 목표</h3>
        <p>Header, Sidebar, Dashboard를 직접 만들어보기</p>
      </article>

      <article className="dashboard-card">
        <h3>최근 메모</h3>
        <p>컴포넌트는 화면의 한 조각을 담당하는 함수이다.</p>
      </article>
    </section>
  )
}
```

## 3. `App.css` 정리하기

처음 생성된 Vite 기본 CSS가 많이 들어있을 수 있다.

이번 실습에서는 `src/App.css`를 열고, 기존 내용을 지운 뒤 아래 CSS를 직접 작성한다.

```css
.app-shell {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 220px 1fr;
  background: #f5f6fa;
}

.app-main {
  padding: 32px;
}

.sidebar {
  padding: 24px;
  background: #ffffff;
  border-right: 1px solid #e5e7eb;
}

.sidebar ul {
  padding-left: 20px;
}

.sidebar li {
  margin-bottom: 12px;
}

.header {
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e5e7eb;
}

.header h1 {
  margin: 0 0 8px;
}

.header p {
  margin: 0;
  color: #6b7280;
}

.dashboard {
  display: grid;
  gap: 16px;
}

.dashboard-card {
  padding: 20px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background: #ffffff;
}

.dashboard-card h3 {
  margin: 0 0 8px;
}

.dashboard-card p {
  margin: 0;
  color: #4b5563;
}
```

## 4. `index.css`에서 기본 여백 정리하기

`src/index.css`에는 전체 페이지에 적용되는 스타일을 둔다.

기존 내용이 복잡하다면 아래처럼 단순하게 정리한다.

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI',
    sans-serif;
}
```

## 여기서 배운 개념

### `className`

React에서 CSS 클래스를 적용할 때 사용한다.

```jsx
<section className="dashboard">
```

HTML에서는 `class`를 쓰지만, React JSX에서는 `className`을 쓴다.

### CSS Grid

화면을 행과 열로 나누는 CSS 레이아웃 방식이다.

```css
display: grid;
grid-template-columns: 220px 1fr;
```

이 코드는 화면을 두 열로 나눈다.

- 첫 번째 열: `220px`
- 두 번째 열: 남은 공간 전체

### `min-height: 100vh`

요소의 최소 높이를 브라우저 화면 전체 높이로 만든다.

```css
min-height: 100vh;
```

대시보드처럼 전체 화면을 쓰는 앱에서 자주 사용한다.

### `gap`

Grid나 Flex 안의 요소 사이 간격을 정한다.

```css
gap: 16px;
```

## 확인 기준

아래 조건을 만족하면 이번 실습은 성공이다.

- 왼쪽에 Sidebar가 보인다.
- 오른쪽 위에 Header가 보인다.
- 오른쪽 아래에 Dashboard 카드들이 보인다.
- Sidebar와 본문 영역이 좌우로 나뉘어 있다.
- 카드들이 흰색 박스로 구분되어 보인다.
- 브라우저 새로고침 없이 CSS 수정이 바로 반영된다.

## 직접 해볼 것

아래 내용을 직접 바꿔본다.

- Sidebar 너비를 `220px`에서 `260px`로 바꿔보기
- `.dashboard-card`의 `padding` 값을 바꿔보기
- 배경색 `#f5f6fa`를 다른 색으로 바꿔보기
- 카드의 `border-radius` 값을 바꿔보기

## 자주 나는 실수

### `class`라고 작성한 경우

JSX에서는 `class`가 아니라 `className`을 사용한다.

좋은 예:

```jsx
<aside className="sidebar">
```

나쁜 예:

```jsx
<aside class="sidebar">
```

### CSS 파일을 import하지 않은 경우

`App.css`는 `App.jsx`에서 import되어 있어야 적용된다.

```jsx
import './App.css'
```

### 클래스 이름이 서로 다른 경우

JSX의 클래스 이름과 CSS 선택자 이름이 같아야 한다.

```jsx
<section className="dashboard">
```

```css
.dashboard {
  display: grid;
}
```

## 다음 단계

다음에는 `props`를 사용해서 컴포넌트에 데이터를 전달한다.

예를 들어 Dashboard 카드의 제목과 설명을 직접 하드코딩하지 않고, 하나의 카드 컴포넌트에 데이터만 바꿔서 전달하는 방식으로 개선한다.
