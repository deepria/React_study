# 8. 입력창과 controlled component

## 오늘의 목표

입력창에 작성한 값을 `useState`로 관리하고, 간단한 할 일 입력 폼을 만든다.

이번 실습의 핵심은 **입력창의 현재 값을 React state와 연결한다**는 것을 이해하는 것이다.

이번 단계에서는 아래 내용을 익힌다.

- 문자열 state 만들기
- `value`로 입력창의 값을 state와 연결하기
- `onChange`로 입력할 때마다 state 변경하기
- `form`의 `onSubmit`으로 할 일 등록하기
- 빈 값이 등록되지 않도록 처리하기

## 지금까지 만든 것

이전 단계에서는 숫자 state를 만들고 버튼으로 값을 변경했다.

```jsx
const [studyMinutes, setStudyMinutes] = useState(0)
```

```jsx
<button onClick={() => add(30)}>
  30분 추가
</button>
```

이번에는 사용자가 직접 입력한 문자열을 state에 저장한다.

완성할 화면의 흐름은 다음과 같다.

```text
입력창에 할 일 작성
  → todoText state 변경
  → 입력 중인 내용 화면에 표시
  → 등록 버튼 클릭
  → 등록한 할 일 화면에 표시
```

## 1. 입력값을 저장할 state 만들기

`Dashboard.jsx`의 `Dashboard` 함수 안에 `todoText` state를 추가한다.

```jsx
function Dashboard() {
  const [studyMinutes, setStudyMinutes] = useState(0)
  const [todoText, setTodoText] = useState('')

  // 나머지 코드
}
```

각 값의 의미는 다음과 같다.

- `todoText`: 입력창의 현재 문자열
- `setTodoText`: 입력 문자열을 바꾸는 함수
- `useState('')`: 처음에는 빈 문자열로 시작

공부 시간은 숫자이므로 초기값이 `0`이었지만, 입력할 내용은 문자열이므로 초기값으로 `''`을 사용한다.

## 2. 입력창 만들기

`Dashboard`의 JSX 안에 새로운 카드를 추가한다.

공부 시간 카드 다음에 작성하면 된다.

```jsx
<article className="dashboard-card">
  <h3>오늘의 할 일 입력</h3>

  <input
    type="text"
    placeholder="할 일을 입력하세요"
  />
</article>
```

아직 이 입력창은 React state와 연결되지 않은 일반 입력창이다.

## 3. value로 입력창과 state 연결하기

`input`에 `value`를 추가한다.

```jsx
<input
  type="text"
  value={todoText}
  placeholder="할 일을 입력하세요"
/>
```

이제 입력창에 표시되는 값은 `todoText`가 결정한다.

하지만 이 상태에서 키보드로 글자를 입력해도 화면에 나타나지 않는다. `todoText`의 초기값인 빈 문자열이 계속 `value`로 전달되기 때문이다.

입력값을 바꾸려면 `onChange`도 함께 작성해야 한다.

## 4. onChange로 state 변경하기

사용자가 입력할 때 실행되는 `onChange`를 추가한다.

```jsx
<input
  type="text"
  value={todoText}
  onChange={(event) => setTodoText(event.target.value)}
  placeholder="할 일을 입력하세요"
/>
```

입력이 일어날 때마다 다음 과정이 반복된다.

1. `onChange`가 실행된다.
2. `event.target.value`로 입력창의 최신 값을 가져온다.
3. `setTodoText`가 state를 변경한다.
4. React가 화면을 다시 렌더링한다.
5. 변경된 `todoText`가 다시 `value`에 전달된다.

여기서 `event.target`은 입력 이벤트가 발생한 `input`을 가리키고, `event.target.value`는 그 입력창에 작성된 현재 문자열이다.

## 5. 입력 중인 내용 확인하기

입력창 아래에 `todoText`를 출력한다.

```jsx
<article className="dashboard-card">
  <h3>오늘의 할 일 입력</h3>

  <input
    type="text"
    value={todoText}
    onChange={(event) => setTodoText(event.target.value)}
    placeholder="할 일을 입력하세요"
  />

  <p>입력 중: {todoText}</p>
</article>
```

입력창에 글자를 작성할 때 아래 문구도 동시에 바뀌면 state가 제대로 연결된 것이다.

```text
입력 중: React 복습하기
```

## 6. controlled component 이해하기

현재 `input`은 React가 값을 관리하는 **controlled component(제어 컴포넌트)**이다.

```jsx
<input
  value={todoText}
  onChange={(event) => setTodoText(event.target.value)}
/>
```

핵심은 `value`와 `onChange`를 함께 사용하는 것이다.

- `value`: state 값을 입력창에 보여준다.
- `onChange`: 사용자의 입력으로 state를 변경한다.

즉, 입력창의 값을 브라우저에만 맡기지 않고 React state를 기준으로 관리한다.

## 7. form으로 제출하기

입력창과 등록 버튼을 `form`으로 감싼다.

```jsx
<form>
  <input
    type="text"
    value={todoText}
    onChange={(event) => setTodoText(event.target.value)}
    placeholder="할 일을 입력하세요"
  />
  <button type="submit">등록</button>
</form>
```

버튼의 `type="submit"`은 이 버튼이 폼을 제출하는 버튼이라는 뜻이다.

`form`을 사용하면 버튼을 클릭할 때뿐 아니라 입력창에서 Enter를 눌렀을 때도 제출할 수 있다.

## 8. 제출 이벤트 처리하기

`Dashboard` 함수 안에 `handleTodoSubmit` 함수를 만든다.

```jsx
function handleTodoSubmit(event) {
  event.preventDefault()
  console.log(todoText)
}
```

그리고 `form`의 `onSubmit`에 연결한다.

```jsx
<form onSubmit={handleTodoSubmit}>
  <input
    type="text"
    value={todoText}
    onChange={(event) => setTodoText(event.target.value)}
    placeholder="할 일을 입력하세요"
  />
  <button type="submit">등록</button>
</form>
```

`event.preventDefault()`는 폼 제출 시 브라우저가 페이지를 새로고침하는 기본 동작을 막는다.

이 코드를 빼면 제출할 때 페이지가 새로고침되고 state가 초기화될 수 있다.

## 9. 등록한 할 일을 화면에 표시하기

입력 중인 값과 등록된 값을 구분하기 위해 state를 하나 더 만든다.

```jsx
const [todoText, setTodoText] = useState('')
const [submittedTodo, setSubmittedTodo] = useState('')
```

제출 함수에서 입력값을 `submittedTodo`에 저장하고 입력창을 비운다.

```jsx
function handleTodoSubmit(event) {
  event.preventDefault()

  setSubmittedTodo(todoText)
  setTodoText('')
}
```

등록된 내용은 조건부 렌더링으로 보여준다.

```jsx
{submittedTodo && <p>등록한 할 일: {submittedTodo}</p>}
```

`submittedTodo`가 빈 문자열이면 문구가 보이지 않고, 값이 있으면 화면에 표시된다.

## 10. 빈 값 등록 막기

빈 문자열이나 공백만 입력한 내용은 등록하지 않도록 검사한다.

```jsx
function handleTodoSubmit(event) {
  event.preventDefault()

  if (todoText.trim() === '') {
    return
  }

  setSubmittedTodo(todoText)
  setTodoText('')
}
```

`trim()`은 문자열 앞뒤의 공백을 제거한다.

```jsx
'   React 공부   '.trim() // 'React 공부'
'      '.trim()          // ''
```

등록할 값 자체도 앞뒤 공백을 제거하려면 아래처럼 작성할 수 있다.

```jsx
setSubmittedTodo(todoText.trim())
```

## 전체 예시

현재 코드에 입력 폼을 추가하면 `Dashboard.jsx`의 핵심 구조는 아래와 같다.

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
  {
    label: 'History',
    title: '히스토리',
    description: '이력',
  },
]

function Dashboard() {
  const [studyMinutes, setStudyMinutes] = useState(0)
  const [todoText, setTodoText] = useState('')
  const [submittedTodo, setSubmittedTodo] = useState('')

  function add(minutes) {
    if (minutes === 0) {
      setStudyMinutes(0)
      return
    }

    setStudyMinutes((prevMinutes) => prevMinutes + minutes)
  }

  function handleTodoSubmit(event) {
    event.preventDefault()

    if (todoText.trim() === '') {
      return
    }

    setSubmittedTodo(todoText.trim())
    setTodoText('')
  }

  return (
    <section className="dashboard">
      <h2>대시보드</h2>

      {dashboardCards.map((card) => (
        <DashboardCard key={card.label} {...card} />
      ))}

      <article className="dashboard-card">
        <h3>오늘 공부 시간</h3>
        <p>{studyMinutes}분</p>
        {studyMinutes >= 60 && <p>한 시간 이상 공부했어요.</p>}

        <button onClick={() => add(30)}>30분 추가</button>
        <button onClick={() => add(5)}>5분 추가</button>
        <button onClick={() => add(0)}>초기화</button>
      </article>

      <article className="dashboard-card">
        <h3>오늘의 할 일 입력</h3>

        <form onSubmit={handleTodoSubmit}>
          <input
            type="text"
            value={todoText}
            onChange={(event) => setTodoText(event.target.value)}
            placeholder="할 일을 입력하세요"
          />
          <button type="submit">등록</button>
        </form>

        <p>입력 중: {todoText}</p>
        {submittedTodo && <p>등록한 할 일: {submittedTodo}</p>}
      </article>
    </section>
  )
}

export default Dashboard
```

## 여기서 배운 개념

### 문자열 state

문자열도 숫자와 같은 방식으로 state에 저장할 수 있다.

```jsx
const [todoText, setTodoText] = useState('')
```

### value

React state의 값을 입력창에 표시한다.

```jsx
value={todoText}
```

### onChange

입력값이 바뀔 때 실행되는 이벤트이다.

```jsx
onChange={(event) => setTodoText(event.target.value)}
```

### onSubmit

폼이 제출될 때 실행되는 이벤트이다.

```jsx
<form onSubmit={handleTodoSubmit}>
```

### preventDefault

브라우저의 기본 폼 제출 동작인 페이지 새로고침을 막는다.

```jsx
event.preventDefault()
```

### controlled component

입력값을 React state로 관리하는 입력 요소이다.

```jsx
<input value={todoText} onChange={handleChange} />
```

## 확인 기준

아래 조건을 만족하면 이번 실습은 성공이다.

- `npm run dev` 실행 시 에러가 없다.
- 입력창에 작성한 내용이 `입력 중` 문구에 바로 표시된다.
- 등록 버튼을 클릭하면 입력한 할 일이 화면에 표시된다.
- 입력창에서 Enter를 눌러도 등록된다.
- 등록 후 입력창이 빈 값으로 초기화된다.
- 빈 문자열이나 공백만 입력하면 등록되지 않는다.
- 기존 공부 시간 버튼도 정상적으로 동작한다.

## 직접 해볼 것

아래 내용을 직접 추가해 본다.

- 입력값이 없으면 등록 버튼을 비활성화하기
- 입력 가능한 글자 수를 30자로 제한하기
- 현재 입력한 글자 수를 화면에 표시하기
- 등록한 할 일을 지우는 버튼 만들기

등록 버튼 비활성화 예시:

```jsx
<button type="submit" disabled={todoText.trim() === ''}>
  등록
</button>
```

글자 수 제한과 표시 예시:

```jsx
<input
  value={todoText}
  onChange={(event) => setTodoText(event.target.value)}
  maxLength={30}
/>

<p>{todoText.length} / 30</p>
```

등록한 할 일 지우기 예시:

```jsx
<button onClick={() => setSubmittedTodo('')}>
  삭제
</button>
```

## 자주 나는 실수

### value만 작성한 경우

`value`만 연결하고 `onChange`를 작성하지 않으면 입력값을 바꿀 수 없다.

```jsx
<input value={todoText} />
```

`onChange`로 state도 변경해야 한다.

```jsx
<input
  value={todoText}
  onChange={(event) => setTodoText(event.target.value)}
/>
```

### event.target.value 대신 event만 저장한 경우

아래 코드는 문자열이 아니라 이벤트 객체를 state에 저장하려고 한다.

```jsx
onChange={(event) => setTodoText(event)}
```

입력 문자열은 `event.target.value`에 들어 있다.

```jsx
onChange={(event) => setTodoText(event.target.value)}
```

### onSubmit에서 함수를 실행해 버린 경우

아래처럼 괄호를 붙이면 렌더링할 때 함수가 바로 실행된다.

```jsx
<form onSubmit={handleTodoSubmit()}>
```

함수 자체를 전달해야 한다.

```jsx
<form onSubmit={handleTodoSubmit}>
```

### preventDefault를 빠뜨린 경우

폼을 제출할 때 페이지가 새로고침된다면 아래 코드가 있는지 확인한다.

```jsx
event.preventDefault()
```

### input에 닫는 태그를 작성한 경우

JSX에서 `input`은 스스로 닫는 태그로 작성한다.

```jsx
<input />
```

## 다음 단계

다음에는 하나의 할 일만 표시하는 것에서 확장해 여러 할 일을 배열 state에 저장한다.

목표는 다음과 같다.

- 배열 state 만들기
- 새 할 일을 배열에 추가하기
- `map`으로 할 일 목록 렌더링하기
- 각 할 일에 고유한 `id`와 `key` 사용하기
- 삭제 버튼으로 특정 할 일 제거하기
