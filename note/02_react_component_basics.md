# 2. 첫 번째 컴포넌트 만들기

## 오늘의 목표

직접 컴포넌트를 만들고 `App.jsx`에서 불러와 화면에 표시한다.

이번 실습의 핵심은 **컴포넌트는 화면의 한 조각을 담당하는 함수**라는 감각을 익히는 것이다.

## 만들 컴포넌트

이번에는 `Header` 컴포넌트를 만든다.

`Header`는 앱 상단에 들어갈 제목 영역이다.

```text
App
  Header
```

## 1. `Header.jsx` 작성

`src/components/Header.jsx` 파일을 열고 아래 구조로 작성한다.

```jsx
function Header() {
  return (
    <header>
      <h1>오늘의 공부 대시보드</h1>
      <p>React 스터디 1주차</p>
    </header>
  )
}

export default Header
```

## 2. `App.jsx`에서 Header 불러오기

`src/App.jsx` 상단에 import를 추가한다.

```jsx
import Header from './components/Header'
```

이 코드는 `Header.jsx`에서 내보낸 컴포넌트를 `App.jsx`에서 사용하겠다는 뜻이다.

## 3. `App.jsx` 화면에 Header 표시하기

`App.jsx`의 `return` 안에 아래 코드를 넣는다.

```jsx
<Header />
```

처음에는 Vite 기본 코드가 많아서 복잡해 보일 수 있다.

지금은 전체를 완벽히 이해하려고 하기보다, `<Header />`를 넣었을 때 화면에 직접 만든 컴포넌트가 보이는지 확인한다.

## 여기서 배운 개념

### 컴포넌트

컴포넌트는 화면의 한 부분을 담당하는 함수이다.

예를 들어 `Header` 컴포넌트는 앱의 상단 제목 영역을 담당한다.

### JSX

JSX는 JavaScript 안에서 HTML처럼 화면 구조를 작성하는 문법이다.

```jsx
return (
  <header>
    <h1>오늘의 공부 대시보드</h1>
  </header>
)
```

겉보기에는 HTML과 비슷하지만, 실제로는 React가 해석하는 JavaScript 문법이다.

### export

다른 파일에서 컴포넌트를 사용할 수 있도록 내보내는 문법이다.

```jsx
export default Header
```

### import

다른 파일에서 내보낸 컴포넌트를 가져오는 문법이다.

```jsx
import Header from './components/Header'
```

## 확인 기준

아래 조건을 만족하면 이번 실습은 성공이다.

- `npm run dev` 실행 시 에러가 없다.
- 브라우저에서 앱이 열린다.
- 화면에 `오늘의 공부 대시보드` 문구가 보인다.
- `Header.jsx`의 문구를 바꾸면 브라우저 화면도 자동으로 바뀐다.

## 직접 해볼 것

아래 내용을 직접 바꿔본다.

- `h1` 문구를 원하는 제목으로 변경하기
- `p` 문구를 오늘의 학습 목표로 변경하기
- `Header.jsx`에 새로운 문장 하나 추가하기

예시:

```jsx
<p>오늘은 컴포넌트를 직접 만들어본다.</p>
```

## 다음 단계

다음에는 `Sidebar.jsx`와 `Dashboard.jsx`를 만들어 화면을 여러 영역으로 나눈다.

목표 구조:

```text
App
  Header
  Sidebar
  Dashboard
```
