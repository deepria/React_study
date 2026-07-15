# 7. useState로 화면 상태 바꾸기

## 오늘의 목표

`useState`를 사용해서 버튼을 눌렀을 때 화면의 값이 바뀌도록 만든다.

이번 실습의 핵심은 **React에서 화면에 영향을 주는 값은 state로 관리한다**는 것을 이해하는 것이다.

## 지금까지 만든 것

지금까지는 화면에 보여줄 내용을 코드에 직접 작성했다.

```jsx
const dashboardCards = [
  {
    label: 'Todo',
    title: '오늘의 할 일',
    description: '리액트 컴포넌트 구조 익히기',
  },
]
```

이 데이터는 화면에 표시되지만, 사용자가 버튼을 눌러도 값이 바뀌지는 않는다.

이제 버튼을 누르면 숫자가 바뀌는 작은 기능을 만들면서 `useState`를 익힌다.

## 1. useState import하기

`Dashboard.jsx` 상단에 `useState`를 import한다.

```jsx
import { useState } from 'react'
```

이미 다른 import가 있다면 이렇게 함께 둔다.

```jsx
import { useState } from 'react'
import DashboardCard from '../components/DashboardCard'
```

## 2. state 만들기

`Dashboard` 함수 안에 아래 코드를 추가한다.

```jsx
const [studyMinutes, setStudyMinutes] = useState(0)
```

전체 구조는 이런 느낌이다.

```jsx
function Dashboard() {
  const [studyMinutes, setStudyMinutes] = useState(0)

  return (
    <section className="dashboard">
      <h2>대시보드</h2>
    </section>
  )
}
```

여기서 각각의 의미는 다음과 같다.

- `studyMinutes`: 현재 값
- `setStudyMinutes`: 값을 바꾸는 함수
- `useState(0)`: 초기값을 `0`으로 설정

## 3. 화면에 state 표시하기

`Dashboard` 안에 공부 시간을 보여주는 카드를 하나 추가한다.

```jsx
<article className="dashboard-card">
  <h3>오늘 공부 시간</h3>
  <p>{studyMinutes}분</p>
</article>
```

JSX 안에서 JavaScript 값을 보여줄 때는 `{}`를 사용한다.

```jsx
{studyMinutes}
```

## 4. 버튼으로 state 변경하기

공부 시간 카드 안에 버튼을 추가한다.

```jsx
<article className="dashboard-card">
  <h3>오늘 공부 시간</h3>
  <p>{studyMinutes}분</p>

  <button onClick={() => setStudyMinutes(studyMinutes + 10)}>
    10분 추가
  </button>
</article>
```

버튼을 클릭하면 `setStudyMinutes`가 실행되고, `studyMinutes` 값이 10 증가한다.

React는 state가 바뀌면 화면을 다시 렌더링한다.

## 5. 이전 값을 기준으로 업데이트하기

state를 바꿀 때는 이전 값을 기준으로 업데이트하는 방식이 더 안전하다.

```jsx
<button onClick={() => setStudyMinutes((prevMinutes) => prevMinutes + 10)}>
  10분 추가
</button>
```

여기서 `prevMinutes`는 변경 직전의 값이다.

이 방식은 여러 번 빠르게 업데이트되거나, 업데이트 로직이 복잡해질 때 더 안정적이다.

## 전체 예시

`Dashboard.jsx`의 핵심 구조는 아래처럼 된다.

```jsx
import { useState } from 'react'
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
  const [studyMinutes, setStudyMinutes] = useState(0)

  return (
    <section className="dashboard">
      <h2>대시보드</h2>

      {dashboardCards.map((card) => (
        <DashboardCard key={card.label} {...card} />
      ))}

      <article className="dashboard-card">
        <h3>오늘 공부 시간</h3>
        <p>{studyMinutes}분</p>

        <button onClick={() => setStudyMinutes((prevMinutes) => prevMinutes + 10)}>
          10분 추가
        </button>
      </article>
    </section>
  )
}

export default Dashboard
```

## 여기서 배운 개념

### state

state는 화면에 영향을 주는 컴포넌트 내부의 값이다.

state가 바뀌면 React는 컴포넌트를 다시 렌더링하고 화면을 업데이트한다.

### useState

React에서 state를 만들 때 사용하는 Hook이다.

```jsx
const [value, setValue] = useState(initialValue)
```

예시:

```jsx
const [studyMinutes, setStudyMinutes] = useState(0)
```

### 이벤트 처리

사용자의 클릭, 입력 같은 동작을 처리하는 것이다.

```jsx
<button onClick={() => setStudyMinutes(studyMinutes + 10)}>
```

React에서는 이벤트 이름을 camelCase로 작성한다.

- HTML: `onclick`
- React: `onClick`

### 리렌더링

state가 바뀌면 React가 컴포넌트 함수를 다시 실행하고, 바뀐 결과를 화면에 반영한다.

## 확인 기준

아래 조건을 만족하면 이번 실습은 성공이다.

- `npm run dev` 실행 시 에러가 없다.
- 화면에 `오늘 공부 시간` 카드가 보인다.
- 처음에는 `0분`으로 표시된다.
- `10분 추가` 버튼을 누르면 숫자가 10씩 증가한다.
- 새로고침하면 다시 `0분`으로 돌아온다.

새로고침하면 값이 사라지는 것은 정상이다.

아직 브라우저 저장소에 저장하지 않았기 때문이다.

## 직접 해볼 것

아래 내용을 직접 해본다.

- `10분 추가` 버튼을 `30분 추가`로 바꿔보기
- `5분 추가` 버튼을 하나 더 만들기
- `초기화` 버튼을 만들어 `0`으로 되돌리기
- 공부 시간이 60분 이상이면 `1시간 이상 공부했어요` 문구 보여주기

초기화 버튼 예시:

```jsx
<button onClick={() => setStudyMinutes(0)}>
  초기화
</button>
```

조건부 문구 예시:

```jsx
{studyMinutes >= 60 && <p>1시간 이상 공부했어요</p>}
```

## 자주 나는 실수

### state 값을 직접 바꾸는 경우

아래처럼 직접 값을 바꾸면 안 된다.

```jsx
studyMinutes = studyMinutes + 10
```

state는 반드시 setter 함수를 사용해서 바꾼다.

```jsx
setStudyMinutes((prevMinutes) => prevMinutes + 10)
```

### 버튼 클릭 시 함수를 바로 실행한 경우

아래 코드는 렌더링되는 순간 바로 실행된다.

```jsx
<button onClick={setStudyMinutes(studyMinutes + 10)}>
```

클릭했을 때 실행하려면 함수로 감싸야 한다.

```jsx
<button onClick={() => setStudyMinutes(studyMinutes + 10)}>
```

### useState를 컴포넌트 밖에서 사용한 경우

Hook은 컴포넌트 함수 안에서 사용한다.

좋은 예:

```jsx
function Dashboard() {
  const [studyMinutes, setStudyMinutes] = useState(0)
}
```

나쁜 예:

```jsx
const [studyMinutes, setStudyMinutes] = useState(0)

function Dashboard() {}
```

## 다음 단계

다음에는 입력창을 만들고, 사용자가 입력한 값을 state로 관리한다.

목표는 간단한 할 일 입력창을 만들고 화면에 입력값을 표시하는 것이다.
