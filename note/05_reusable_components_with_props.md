# 5. props로 재사용 가능한 카드 만들기

## 오늘의 목표

`Dashboard.jsx` 안에 반복해서 작성한 `article` 카드를 하나의 컴포넌트로 분리한다.

이번 실습의 핵심은 **props를 사용해서 컴포넌트에 데이터를 전달하는 것**이다.

## 목표 구조

```text
Dashboard
  DashboardCard
  DashboardCard
  DashboardCard
```

## 1. `DashboardCard.jsx` 파일 만들기

`src/components/DashboardCard.jsx` 파일을 새로 만든다.

```jsx
function DashboardCard({ title, description }) {
  return (
    <article className="dashboard-card">
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

export default DashboardCard
```

## 2. props 이해하기

props는 부모 컴포넌트가 자식 컴포넌트에게 전달하는 값이다.

예를 들어 아래처럼 작성하면:

```jsx
<DashboardCard
  title="오늘의 할 일"
  description="리액트 컴포넌트 구조 익히기"
/>
```

`DashboardCard` 컴포넌트 안에서는 이렇게 받을 수 있다.

```jsx
function DashboardCard({ title, description }) {
```

그리고 JSX 안에서는 `{}`를 사용해서 JavaScript 값을 화면에 표시한다.

```jsx
<h3>{title}</h3>
<p>{description}</p>
```

## 3. `Dashboard.jsx`에서 불러오기

`src/pages/Dashboard.jsx` 상단에 import를 추가한다.

```jsx
import DashboardCard from '../components/DashboardCard'
```

`Dashboard.jsx`는 `pages` 폴더 안에 있고, `DashboardCard.jsx`는 `components` 폴더 안에 있다.

그래서 `../components/DashboardCard`처럼 한 단계 위로 올라간 뒤 components 폴더로 이동한다.

## 4. 반복되는 article을 컴포넌트로 교체하기

기존의 `article` 코드를 `DashboardCard`로 바꾼다.

```jsx
function Dashboard() {
  return (
    <section className="dashboard">
      <h2>대시보드</h2>

      <DashboardCard
        title="오늘의 할 일"
        description="리액트 컴포넌트 구조 익히기"
      />

      <DashboardCard
        title="이번 주 목표"
        description="Header, Sidebar, Dashboard를 직접 만들어보기"
      />

      <DashboardCard
        title="최근 메모"
        description="컴포넌트는 화면의 한 조각을 담당하는 함수이다."
      />
    </section>
  )
}
```

## 여기서 배운 개념

### props

props는 컴포넌트 밖에서 안으로 전달되는 값이다.

```jsx
<DashboardCard title="오늘의 할 일" />
```

### 구조 분해 할당

props 객체에서 필요한 값만 꺼내는 문법이다.

```jsx
function DashboardCard({ title, description }) {
```

아래 코드와 비슷한 의미이다.

```jsx
function DashboardCard(props) {
  const title = props.title
  const description = props.description
}
```

### 재사용

하나의 컴포넌트를 여러 번 사용하면서 props만 다르게 전달할 수 있다.

```jsx
<DashboardCard title="오늘의 할 일" description="..." />
<DashboardCard title="이번 주 목표" description="..." />
<DashboardCard title="최근 메모" description="..." />
```

## 확인 기준

아래 조건을 만족하면 이번 실습은 성공이다.

- `npm run dev` 실행 시 에러가 없다.
- 화면에 기존 Dashboard 카드 3개가 그대로 보인다.
- 카드 스타일이 유지된다.
- `DashboardCard.jsx`의 구조를 바꾸면 모든 카드에 함께 반영된다.
- 각 카드의 제목과 설명은 props로 다르게 표시된다.

## 직접 해볼 것

아래 내용을 직접 해본다.

- `DashboardCard`를 하나 더 추가하기
- `title`과 `description` 문구 바꿔보기
- `DashboardCard`에 `label` props를 하나 더 추가하기

예시:

```jsx
function DashboardCard({ label, title, description }) {
  return (
    <article className="dashboard-card">
      <span>{label}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
```

사용할 때는 이렇게 전달한다.

```jsx
<DashboardCard
  label="Todo"
  title="오늘의 할 일"
  description="리액트 컴포넌트 구조 익히기"
/>
```

## 추가 보완: label이 있을 때만 보여주기

`DashboardCard`에 `label` props를 추가했는데, 어떤 카드에는 `label`을 전달하지 않을 수도 있다.

이때 아래처럼 작성하면 `label`이 없는 카드에도 빈 `span` 태그가 생긴다.

```jsx
function DashboardCard({ label, title, description }) {
  return (
    <article className="dashboard-card">
      <span>{label}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
```

이럴 때는 `label`이 있을 때만 `span`을 보여주도록 조건부 렌더링을 사용한다.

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
```

`label && <span>{label}</span>`의 의미는 다음과 같다.

- `label` 값이 있으면 `<span>{label}</span>`을 보여준다.
- `label` 값이 없으면 아무것도 보여주지 않는다.

이런 방식을 **조건부 렌더링**이라고 한다.

## 자주 나는 실수

### props 이름이 서로 다른 경우

전달한 이름과 받는 이름이 같아야 한다.

```jsx
<DashboardCard title="오늘의 할 일" />
```

```jsx
function DashboardCard({ title }) {
```

### 문자열이 아닌 값을 전달할 때 따옴표를 쓰는 경우

문자열은 따옴표로 전달한다.

```jsx
title="오늘의 할 일"
```

숫자나 배열 같은 JavaScript 값은 `{}`로 전달한다.

```jsx
count={3}
```

### import 경로를 잘못 쓴 경우

`Dashboard.jsx`에서 `DashboardCard`를 가져올 때는 현재 파일 위치를 기준으로 경로를 작성한다.

```jsx
import DashboardCard from '../components/DashboardCard'
```

## 다음 단계

다음에는 카드 데이터를 배열로 만들고, `map`을 사용해서 여러 카드를 자동으로 렌더링한다.

목표는 아래처럼 반복되는 컴포넌트 호출도 줄이는 것이다.

```jsx
const cards = [
  { title: '오늘의 할 일', description: '리액트 컴포넌트 구조 익히기' },
  { title: '이번 주 목표', description: '컴포넌트 재사용 익히기' },
]
```
