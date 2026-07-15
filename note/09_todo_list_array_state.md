# 9. 배열 state로 할 일 목록 만들기

## 오늘의 목표

하나의 할 일만 표시하던 기능을 확장해 여러 할 일을 배열 state에 저장한다.

이번 실습의 핵심은 **React state의 배열은 직접 수정하지 않고 새로운 배열로 교체한다**는 것을 이해하는 것이다.

이번 단계에서는 아래 내용을 익힌다.

- 배열 state 만들기
- 새 할 일을 객체로 만들어 배열에 추가하기
- `map`으로 할 일 목록 렌더링하기
- 각 할 일에 고유한 `id`와 `key` 사용하기
- `filter`로 특정 할 일 삭제하기

## 시작하기 전에

이전 단계에서 아래와 비슷한 방법으로 할 일을 배열에 넣으려고 시도했다.

```jsx
let todo = {
  label: 'Todo',
  title: '오늘의 할 일',
  description: '리액트 컴포넌트 구조 익히기',
  list: [],
}
```

```jsx
setSubmittedTodo(todoText.trim())
todo.list.push(submittedTodo)
```

이 방법에는 두 가지 문제가 있다.

### 문제 1. 일반 변수는 렌더링할 때 다시 만들어진다

`Dashboard` 함수 안에서 만든 `todo` 객체와 `list` 배열은 컴포넌트가 렌더링될 때마다 새로 생성된다.

```jsx
function Dashboard() {
  const todo = {
    list: [],
  }
}
```

state가 변경되어 다시 렌더링되면 `list`는 다시 빈 배열이 된다.

화면에 계속 유지되어야 하는 값은 state로 관리해야 한다.

### 문제 2. setter를 호출해도 현재 변수는 바로 바뀌지 않는다

```jsx
setSubmittedTodo(todoText.trim())
todo.list.push(submittedTodo)
```

`setSubmittedTodo`를 호출한 직후의 `submittedTodo`에는 아직 이전 값이 들어 있다.

새 할 일을 추가할 때는 이미 가지고 있는 `todoText`를 사용하면 된다.

이번 단계에서는 `submittedTodo` 대신 배열 state인 `todos`를 사용한다.

## 완성할 데이터 구조

할 일 한 개를 문자열로만 저장할 수도 있지만, 앞으로 기능을 확장하기 쉽도록 객체로 저장한다.

```jsx
{
  id: 1,
  text: 'React 복습하기',
}
```

여러 할 일은 배열에 담긴다.

```jsx
[
  { id: 1, text: 'React 복습하기' },
  { id: 2, text: '컴포넌트 직접 만들기' },
]
```

화면의 흐름은 다음과 같다.

```text
입력창에 할 일 작성
  → 등록 버튼 클릭
  → 새 할 일 객체 생성
  → todos 배열 state에 추가
  → map으로 목록 렌더링
  → 삭제 버튼 클릭
  → filter로 선택한 할 일 제거
```

## 1. 배열 state 만들기

`Dashboard` 함수 안에 `todos` state를 만든다.

```jsx
const [todoText, setTodoText] = useState('')
const [todos, setTodos] = useState([])
```

각 값의 의미는 다음과 같다.

- `todos`: 현재 등록된 할 일 배열
- `setTodos`: 할 일 배열을 변경하는 함수
- `useState([])`: 처음에는 빈 배열로 시작

이제 하나의 등록 결과를 저장하던 아래 state는 삭제해도 된다.

```jsx
const [submittedTodo, setSubmittedTodo] = useState('')
```

`Dashboard` 함수 안에서 직접 만들었던 `todo` 객체도 삭제한다.

```jsx
let todo = {
  label: 'Todo',
  title: '오늘의 할 일',
  description: '리액트 컴포넌트 구조 익히기',
  list: [],
}
```

## 2. 새 할 일 객체 만들기

`handleTodoSubmit` 함수에서 입력값을 검사한 다음 새 할 일 객체를 만든다.

```jsx
function handleTodoSubmit(event) {
  event.preventDefault()

  const trimmedText = todoText.trim()

  if (trimmedText === '') {
    return
  }

  const newTodo = {
    id: Date.now(),
    text: trimmedText,
  }
}
```

`trimmedText`를 변수로 만들면 `todoText.trim()`을 여러 번 작성하지 않아도 된다.

`Date.now()`는 현재 시각을 밀리초 단위 숫자로 반환한다.

```jsx
Date.now() // 예: 1784077200000
```

간단한 학습용 앱에서는 이 값을 할 일의 `id`로 사용할 수 있다.

실제 서버와 연결된 앱에서는 보통 서버나 데이터베이스가 생성한 `id`를 사용한다.

## 3. 배열 state에 할 일 추가하기

새 할 일 객체를 `todos` 배열에 추가한다.

```jsx
setTodos((prevTodos) => [...prevTodos, newTodo])
```

전체 제출 함수는 다음과 같다.

```jsx
function handleTodoSubmit(event) {
  event.preventDefault()

  const trimmedText = todoText.trim()

  if (trimmedText === '') {
    return
  }

  const newTodo = {
    id: Date.now(),
    text: trimmedText,
  }

  setTodos((prevTodos) => [...prevTodos, newTodo])
  setTodoText('')
}
```

`[...prevTodos, newTodo]`는 기존 요소를 복사하고 마지막에 새 요소를 추가한 새로운 배열을 만든다.

```jsx
const prevTodos = [
  { id: 1, text: 'React 복습하기' },
]

const nextTodos = [
  ...prevTodos,
  { id: 2, text: 'props 복습하기' },
]
```

## 4. push를 사용하지 않는 이유

아래처럼 state 배열을 직접 변경하면 안 된다.

```jsx
todos.push(newTodo)
setTodos(todos)
```

`push`는 기존 배열 자체를 수정한다.

React는 state가 새로운 값으로 교체되었는지를 기준으로 화면 업데이트를 판단하기 때문에, 기존 state를 직접 수정하면 변경을 올바르게 처리하기 어렵다.

배열 state는 새로운 배열을 만들어 setter에 전달한다.

```jsx
setTodos((prevTodos) => [...prevTodos, newTodo])
```

이런 방식을 **불변성을 지킨다**고 표현한다.

처음에는 아래 규칙만 기억하면 된다.

```text
state 배열을 변경할 때 push로 직접 수정하지 않는다.
새 배열을 만들어 setter에 전달한다.
```

## 5. map으로 할 일 목록 렌더링하기

입력 폼 아래에서 `todos.map`을 사용한다.

```jsx
<ul>
  {todos.map((todo) => (
    <li key={todo.id}>{todo.text}</li>
  ))}
</ul>
```

`map`은 할 일 객체 하나를 `<li>` 하나로 바꾼다.

```text
{ id: 1, text: 'React 복습하기' }
  → <li>React 복습하기</li>
```

등록된 할 일이 없을 때 안내 문구도 보여줄 수 있다.

```jsx
{todos.length === 0 ? (
  <p>등록된 할 일이 없습니다.</p>
) : (
  <ul>
    {todos.map((todo) => (
      <li key={todo.id}>{todo.text}</li>
    ))}
  </ul>
)}
```

이번에는 처음 사용하는 삼항 연산자가 등장한다.

```jsx
조건 ? 조건이 참일 때 : 조건이 거짓일 때
```

여기서는 `todos.length === 0`이면 안내 문구를 보여주고, 할 일이 있으면 목록을 보여준다.

## 6. key에 id 사용하기

배열을 JSX로 렌더링할 때는 각 요소에 `key`가 필요하다.

```jsx
<li key={todo.id}>{todo.text}</li>
```

`key`는 React가 목록의 각 항목을 구분할 때 사용하는 값이다.

할 일 내용인 `todo.text`를 key로 사용하면 같은 내용의 할 일을 두 번 등록했을 때 key가 중복될 수 있다.

```jsx
// 권장하지 않음
<li key={todo.text}>{todo.text}</li>
```

배열의 순서인 `index`도 항목이 삭제되거나 순서가 바뀌는 목록에서는 적절하지 않다.

```jsx
// 이번 목록에서는 권장하지 않음
{todos.map((todo, index) => (
  <li key={index}>{todo.text}</li>
))}
```

각 항목을 안정적으로 구분할 수 있는 `id`를 사용한다.

## 7. 삭제 버튼 만들기

각 할 일 옆에 삭제 버튼을 추가한다.

```jsx
<ul>
  {todos.map((todo) => (
    <li key={todo.id}>
      <span>{todo.text}</span>
      <button type="button">삭제</button>
    </li>
  ))}
</ul>
```

이 버튼은 폼을 제출하는 버튼이 아니므로 `type="button"`을 작성한다.

## 8. filter로 특정 할 일 삭제하기

`Dashboard` 함수 안에 삭제 함수를 만든다.

```jsx
function handleTodoDelete(todoId) {
  setTodos((prevTodos) => {
    return prevTodos.filter((todo) => todo.id !== todoId)
  })
}
```

`filter`는 조건을 만족하는 요소만 모아 새로운 배열을 만든다.

```jsx
todo.id !== todoId
```

삭제 버튼을 누른 할 일과 `id`가 다른 항목만 남긴다는 뜻이다.

삭제 버튼에서 현재 할 일의 `id`를 전달한다.

```jsx
<button
  type="button"
  onClick={() => handleTodoDelete(todo.id)}
>
  삭제
</button>
```

목록 전체 코드는 다음과 같다.

```jsx
<ul>
  {todos.map((todo) => (
    <li key={todo.id}>
      <span>{todo.text}</span>
      <button
        type="button"
        onClick={() => handleTodoDelete(todo.id)}
      >
        삭제
      </button>
    </li>
  ))}
</ul>
```

## 전체 예시

`Dashboard.jsx`의 핵심 구조는 아래처럼 정리할 수 있다.

```jsx
import { useState } from 'react'
import DashboardCard from '../components/DashboardCard'

const dashboardCards = [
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
  const [todos, setTodos] = useState([])

  function addStudyMinutes(minutes) {
    if (minutes === 0) {
      setStudyMinutes(0)
      return
    }

    setStudyMinutes((prevMinutes) => prevMinutes + minutes)
  }

  function handleTodoSubmit(event) {
    event.preventDefault()

    const trimmedText = todoText.trim()

    if (trimmedText === '') {
      return
    }

    const newTodo = {
      id: Date.now(),
      text: trimmedText,
    }

    setTodos((prevTodos) => [...prevTodos, newTodo])
    setTodoText('')
  }

  function handleTodoDelete(todoId) {
    setTodos((prevTodos) => {
      return prevTodos.filter((todo) => todo.id !== todoId)
    })
  }

  return (
    <section className="dashboard">
      <h2>대시보드</h2>

      <article className="dashboard-card">
        <h3>오늘 공부 시간</h3>
        <p>{studyMinutes}분</p>
        {studyMinutes >= 60 && <p>한 시간 이상 공부했어요.</p>}

        <button onClick={() => addStudyMinutes(30)}>30분 추가</button>
        <button onClick={() => addStudyMinutes(5)}>5분 추가</button>
        <button onClick={() => addStudyMinutes(0)}>초기화</button>
      </article>

      <article className="dashboard-card">
        <h3>오늘의 할 일</h3>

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

        {todos.length === 0 ? (
          <p>등록된 할 일이 없습니다.</p>
        ) : (
          <ul>
            {todos.map((todo) => (
              <li key={todo.id}>
                <span>{todo.text}</span>
                <button
                  type="button"
                  onClick={() => handleTodoDelete(todo.id)}
                >
                  삭제
                </button>
              </li>
            ))}
          </ul>
        )}
      </article>

      {dashboardCards.map((card) => (
        <DashboardCard key={card.label} {...card} />
      ))}
    </section>
  )
}

export default Dashboard
```

## 여기서 배운 개념

### 배열 state

여러 데이터를 화면에 유지할 때 배열을 state로 관리할 수 있다.

```jsx
const [todos, setTodos] = useState([])
```

### 불변성

기존 state를 직접 수정하지 않고 새로운 값으로 교체하는 원칙이다.

```jsx
setTodos((prevTodos) => [...prevTodos, newTodo])
```

### 스프레드 문법

배열의 기존 요소를 새 배열에 복사한다.

```jsx
[...prevTodos, newTodo]
```

### map

배열의 각 데이터를 JSX 요소로 변환한다.

```jsx
todos.map((todo) => (
  <li key={todo.id}>{todo.text}</li>
))
```

### filter

조건을 만족하는 요소만 남긴 새로운 배열을 만든다.

```jsx
prevTodos.filter((todo) => todo.id !== todoId)
```

### id와 key

`id`는 데이터의 항목을 구분하는 값이고, `key`는 React가 렌더링된 목록 항목을 구분할 때 사용한다.

```jsx
<li key={todo.id}>
```

## 확인 기준

아래 조건을 만족하면 이번 실습은 성공이다.

- `npm run dev` 실행 시 에러가 없다.
- 처음에는 `등록된 할 일이 없습니다.` 문구가 보인다.
- 할 일을 등록하면 입력한 내용이 목록에 추가된다.
- 여러 할 일을 등록하면 이전 항목을 유지하면서 계속 추가된다.
- 등록 후 입력창이 빈 값으로 초기화된다.
- 빈 문자열이나 공백만 입력하면 목록에 추가되지 않는다.
- 각 할 일의 삭제 버튼을 누르면 해당 항목만 사라진다.
- 할 일을 모두 삭제하면 빈 목록 안내 문구가 다시 보인다.
- 기존 공부 시간 기능도 정상적으로 동작한다.
- 브라우저 콘솔에 `key` 관련 경고가 없다.

마지막으로 아래 명령도 실행한다.

```shell
npm run lint
npm run build
```

두 명령이 모두 통과하는지 확인한다.

## 직접 해볼 것

아래 기능을 직접 추가해 본다.

- 현재 할 일 개수를 화면에 표시하기
- 목록 전체를 비우는 버튼 만들기
- 새 할 일을 목록 맨 앞에 추가해 보기
- 같은 내용의 할 일을 등록해도 서로 따로 삭제되는지 확인하기

할 일 개수 표시 예시:

```jsx
<p>할 일 {todos.length}개</p>
```

목록 전체 삭제 예시:

```jsx
<button type="button" onClick={() => setTodos([])}>
  전체 삭제
</button>
```

새 항목을 맨 앞에 추가하는 예시:

```jsx
setTodos((prevTodos) => [newTodo, ...prevTodos])
```

## 자주 나는 실수

### 일반 배열에 할 일을 저장한 경우

아래 배열은 렌더링할 때마다 다시 생성된다.

```jsx
function Dashboard() {
  const todos = []
}
```

화면에 유지할 배열은 state로 만든다.

```jsx
const [todos, setTodos] = useState([])
```

### push로 state 배열을 직접 변경한 경우

```jsx
todos.push(newTodo)
```

새 배열을 만들어 setter에 전달한다.

```jsx
setTodos((prevTodos) => [...prevTodos, newTodo])
```

### setter에 새 요소만 전달한 경우

아래 코드는 `todos`가 배열이 아니라 객체가 되게 한다.

```jsx
setTodos(newTodo)
```

기존 배열과 새 요소를 합친 배열을 전달해야 한다.

```jsx
setTodos((prevTodos) => [...prevTodos, newTodo])
```

### map에서 key를 빠뜨린 경우

```jsx
{todos.map((todo) => (
  <li>{todo.text}</li>
))}
```

각 항목을 구분할 수 있는 `key`를 작성한다.

```jsx
{todos.map((todo) => (
  <li key={todo.id}>{todo.text}</li>
))}
```

### 삭제 함수에 id를 전달하지 않은 경우

```jsx
<button onClick={handleTodoDelete}>삭제</button>
```

현재 할 일의 `id`를 전달해야 한다.

```jsx
<button onClick={() => handleTodoDelete(todo.id)}>
  삭제
</button>
```

### filter 조건을 반대로 작성한 경우

삭제할 항목과 같은 `id`만 남기면 다른 항목이 모두 사라진다.

```jsx
prevTodos.filter((todo) => todo.id === todoId)
```

삭제할 항목과 다른 `id`를 가진 요소를 남겨야 한다.

```jsx
prevTodos.filter((todo) => todo.id !== todoId)
```

## 다음 단계

다음에는 각 할 일에 완료 여부를 추가하고 체크박스로 상태를 변경한다.

목표는 다음과 같다.

- 할 일 객체에 `completed` 값 추가하기
- `map`으로 배열의 특정 객체 업데이트하기
- 체크박스로 완료 상태 변경하기
- 완료된 할 일에 다른 스타일 적용하기
