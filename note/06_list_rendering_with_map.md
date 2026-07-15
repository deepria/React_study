# 6. 배열과 map으로 카드 목록 렌더링하기

## 오늘의 목표

`DashboardCard`를 여러 번 직접 작성하는 대신, 카드 데이터를 배열로 만들고 `map`을 사용해서 자동으로 렌더링한다.

이번 실습의 핵심은 **반복되는 UI는 배열 데이터와 `map`으로 처리할 수 있다**는 감각을 익히는 것이다.

## 현재 구조

이전 단계에서는 `DashboardCard`를 여러 번 직접 작성했다.

```jsx
<DashboardCard
  label="Todo"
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
```

이 방식도 동작하지만, 카드가 많아질수록 코드가 길어진다.

그래서 카드 정보를 배열로 모아두고, 배열을 화면으로 변환하는 방식으로 바꾼다.

## 목표 구조

```text
Dashboard
  dashboardCards 배열
  map으로 DashboardCard 렌더링
```

## 1. 카드 데이터 배열 만들기

`Dashboard.jsx`에서 `Dashboard` 함수 위에 배열을 만든다.

```jsx
const dashboardCards = [
  {
    label: 'Todo',
    title: '오늘의 할 일',
    description: '리액트 컴포넌트 구조 익히기',
  },
  {
    label: 'Goal',
    title: '이번 주 목표',
    description: 'Header, Sidebar, Dashboard를 직접 만들어보기',
  },
  {
    label: 'Memo',
    title: '최근 메모',
    description: '컴포넌트는 화면의 한 조각을 담당하는 함수이다.',
  },
]
```

이 배열은 화면에 보여줄 카드 데이터를 모아둔 것이다.

컴포넌트의 JSX 안에 모든 내용을 직접 쓰는 대신, 데이터와 화면 구조를 나누기 시작하는 단계이다.

## 2. `map`으로 카드 렌더링하기

`Dashboard.jsx`에서 여러 개의 `DashboardCard`를 직접 작성하던 부분을 아래처럼 바꾼다.

```jsx
function Dashboard() {
  return (
    <section className="dashboard">
      <h2>대시보드</h2>

      {dashboardCards.map((card) => (
        <DashboardCard
          key={card.title}
          label={card.label}
          title={card.title}
          description={card.description}
        />
      ))}
    </section>
  )
}
```

`map`은 배열의 각 요소를 하나씩 꺼내서 새로운 형태로 바꿔주는 JavaScript 메서드이다.

여기서는 카드 데이터 객체를 `DashboardCard` 컴포넌트로 바꾸고 있다.

## 3. `key` 이해하기

React에서 배열을 렌더링할 때는 각 요소에 `key`를 넣어야 한다.

```jsx
key={card.title}
```

`key`는 React가 목록의 각 항목을 구분하기 위해 사용하는 값이다.

지금은 카드 제목이 서로 다르기 때문에 `card.title`을 `key`로 사용할 수 있다.

나중에 실제 데이터에서는 보통 `id`를 key로 사용한다.

```jsx
key={card.id}
```

## 4. 조금 더 짧게 작성하기

props 이름과 객체의 속성 이름이 같으면 스프레드 문법을 사용할 수도 있다.

```jsx
{dashboardCards.map((card) => (
  <DashboardCard key={card.title} {...card} />
))}
```

`{...card}`는 아래 코드와 비슷한 의미이다.

```jsx
label={card.label}
title={card.title}
description={card.description}
```

처음에는 풀어서 쓰는 방식이 이해하기 쉽다.

익숙해지면 스프레드 문법을 사용해도 좋다.

## 전체 예시

`Dashboard.jsx`는 아래처럼 정리할 수 있다.

```jsx
import DashboardCard from '../components/DashboardCard'

const dashboardCards = [
  {
    label: 'Todo',
    title: '오늘의 할 일',
    description: '리액트 컴포넌트 구조 익히기',
  },
  {
    label: 'Goal',
    title: '이번 주 목표',
    description: 'Header, Sidebar, Dashboard를 직접 만들어보기',
  },
  {
    label: 'Memo',
    title: '최근 메모',
    description: '컴포넌트는 화면의 한 조각을 담당하는 함수이다.',
  },
]

function Dashboard() {
  return (
    <section className="dashboard">
      <h2>대시보드</h2>

      {dashboardCards.map((card) => (
        <DashboardCard
          key={card.title}
          label={card.label}
          title={card.title}
          description={card.description}
        />
      ))}
    </section>
  )
}

export default Dashboard
```

## 여기서 배운 개념

### 배열

여러 데이터를 순서대로 담는 자료구조이다.

```jsx
const dashboardCards = [
  { title: '오늘의 할 일' },
  { title: '이번 주 목표' },
]
```

### 객체

하나의 데이터가 여러 속성을 가질 때 사용한다.

```jsx
{
  label: 'Todo',
  title: '오늘의 할 일',
  description: '리액트 컴포넌트 구조 익히기',
}
```

### map

배열의 각 요소를 다른 형태로 바꿔주는 메서드이다.

```jsx
dashboardCards.map((card) => (
  <DashboardCard title={card.title} />
))
```

### key

React가 목록의 각 항목을 구분하기 위해 사용하는 값이다.

```jsx
key={card.title}
```

## 확인 기준

아래 조건을 만족하면 이번 실습은 성공이다.

- `npm run dev` 실행 시 에러가 없다.
- 화면에 카드 3개가 그대로 보인다.
- 카드 데이터가 `dashboardCards` 배열에 모여 있다.
- `DashboardCard`를 직접 여러 번 작성하지 않는다.
- `dashboardCards` 배열에 새 객체를 추가하면 카드가 하나 더 생긴다.
- 각 카드에는 `key`가 있다.

## 직접 해볼 것

아래 내용을 직접 해본다.

- `dashboardCards` 배열에 네 번째 카드 추가하기
- 카드의 `label`, `title`, `description` 변경하기
- `key={card.title}`을 `key={card.label}`로 바꿔보고 결과 확인하기
- 스프레드 문법 `{...card}`로 바꿔보기

예시:

```jsx
{
  label: 'Time',
  title: '공부 시간',
  description: '오늘은 30분 동안 리액트 렌더링을 익힌다.',
}
```

## 자주 나는 실수

### map 안에서 return을 빠뜨린 경우

중괄호 `{}`를 쓰면 `return`을 직접 써야 한다.

```jsx
dashboardCards.map((card) => {
  return <DashboardCard key={card.title} title={card.title} />
})
```

소괄호 `()`를 쓰면 바로 반환된다.

```jsx
dashboardCards.map((card) => (
  <DashboardCard key={card.title} title={card.title} />
))
```

### key를 빼먹은 경우

배열을 렌더링할 때 `key`가 없으면 React가 경고를 보여준다.

```jsx
<DashboardCard key={card.title} />
```

### key에 중복되는 값을 사용한 경우

`key`는 목록 안에서 고유해야 한다.

나중에는 각 데이터에 `id`를 추가해서 사용하는 방식이 더 좋다.

```jsx
const dashboardCards = [
  {
    id: 1,
    title: '오늘의 할 일',
  },
]
```

```jsx
<DashboardCard key={card.id} title={card.title} />
```

## 다음 단계

다음에는 `useState`를 사용해서 화면의 데이터를 바꾸는 연습을 한다.

목표는 버튼을 눌렀을 때 숫자가 바뀌거나, 간단한 입력값이 화면에 반영되도록 만드는 것이다.
