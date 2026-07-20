# 13. localStorage로 할 일 저장하기

## 오늘의 목표

지금까지 만든 할 일은 화면을 새로고침하면 모두 사라진다. 이번에는 브라우저의 `localStorage`를 사용해 할 일을 저장하고, 다음에 앱을 열 때 다시 불러온다.

이번 실습이 끝나면 아래 흐름이 동작한다.

```text
할 일 추가·완료 변경·삭제
  → todos state 변경
  → localStorage에 저장
  → 새로고침
  → localStorage의 데이터를 읽어 todos 초기값으로 사용
```

`filter`와 `todoText`는 화면을 편하게 사용하기 위한 임시 상태이므로 이번에는 저장하지 않는다. **할 일 데이터인 `todos`만 저장**한다.

## 먼저 알아둘 것

`localStorage`는 브라우저에 문자열 형태로 데이터를 보관하는 공간이다.

```js
localStorage.setItem('키', '문자열 값')
localStorage.getItem('키')
```

하지만 `todos`는 배열과 객체로 이루어진 값이다.

```js
[
  { id: 1, text: 'React 복습하기', completed: false },
]
```

배열을 저장할 때는 `JSON.stringify()`로 문자열로 바꾸고, 꺼낼 때는 `JSON.parse()`로 다시 배열로 바꾼다.

```js
const savedText = JSON.stringify(todos)
const savedTodos = JSON.parse(savedText)
```

## 1. useEffect import하기

`src/pages/Dashboard.jsx` 맨 위의 React import를 아래처럼 바꾼다.

```jsx
import { useEffect, useState } from 'react'
```

`useEffect`는 렌더링 결과를 브라우저 저장소에 기록하는 것처럼, 화면 렌더링 밖에서 처리할 작업을 연결할 때 사용한다.

## 2. 저장소 키 만들기

import 아래, `dashboardCards` 위에 저장소 키를 상수로 만든다.

```jsx
const TODOS_STORAGE_KEY = 'my-study-dashboard-todos'
```

키 이름을 한 곳에서 관리하면 나중에 오타로 다른 저장 공간을 읽거나 쓰는 일을 줄일 수 있다.

## 3. 저장된 할 일을 안전하게 읽는 함수 만들기

`TODOS_STORAGE_KEY` 아래에 다음 함수를 추가한다.

```jsx
function getSavedTodos() {
  const savedTodos = localStorage.getItem(TODOS_STORAGE_KEY)

  if (savedTodos === null) {
    return []
  }

  try {
    const parsedTodos = JSON.parse(savedTodos)

    return Array.isArray(parsedTodos) ? parsedTodos : []
  } catch {
    return []
  }
}
```

이 함수가 필요한 이유는 두 가지다.

- 처음 방문한 경우에는 저장된 값이 없으므로 빈 배열을 사용해야 한다.
- 브라우저 개발자 도구 등으로 저장 값을 잘못 바꾸면 `JSON.parse()`가 오류를 낼 수 있다. `try...catch`로 막고 빈 배열을 사용한다.

`Array.isArray()`는 JSON은 맞지만 배열이 아닌 값까지 거르는 역할을 한다.

## 4. todos의 초기값을 저장된 데이터로 바꾸기

기존 `todos` state는 빈 배열로 시작한다.

```jsx
const [todos, setTodos] = useState([])
```

이를 아래처럼 변경한다.

```jsx
const [todos, setTodos] = useState(getSavedTodos)
```

여기서 `getSavedTodos()`처럼 바로 실행하지 않고, `getSavedTodos`를 함수 자체로 전달한 점을 살펴본다.

```jsx
useState(getSavedTodos)
```

React는 이 함수를 처음 state를 만들 때 한 번 실행한다. 따라서 렌더링할 때마다 저장소를 읽지 않는다. 이를 **lazy initial state**라고 한다.

## 5. todos가 바뀔 때마다 저장하기

`Dashboard` 함수 안에서 `visibleTodos`를 계산하기 전에 아래 effect를 추가한다.

```jsx
useEffect(() => {
  localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos))
}, [todos])
```

의존성 배열 `[todos]`는 `todos`가 바뀔 때만 이 저장 작업을 실행하라는 뜻이다.

```text
setTodos(...) 실행
  → Dashboard 다시 렌더링
  → todos가 이전과 달라짐
  → useEffect 실행
  → 최신 todos를 localStorage에 저장
```

할 일을 추가하거나, 완료 상태를 바꾸거나, 삭제할 때 모두 이미 `setTodos`를 사용하고 있다. 따라서 기존 핸들러를 따로 바꿀 필요는 없다.

## 전체 핵심 코드

`Dashboard.jsx`에서 이번 단계와 관련된 부분은 아래 형태가 된다.

```jsx
import { useEffect, useState } from 'react'

const TODOS_STORAGE_KEY = 'my-study-dashboard-todos'

function getSavedTodos() {
  const savedTodos = localStorage.getItem(TODOS_STORAGE_KEY)

  if (savedTodos === null) {
    return []
  }

  try {
    const parsedTodos = JSON.parse(savedTodos)

    return Array.isArray(parsedTodos) ? parsedTodos : []
  } catch {
    return []
  }
}

function Dashboard() {
  const [todoText, setTodoText] = useState('')
  const [todos, setTodos] = useState(getSavedTodos)
  const [filter, setFilter] = useState('all')

  // 기존 handleTodoSubmit, handleTodoDelete, handleTodoToggle 함수

  useEffect(() => {
    localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  const visibleTodos = todos.filter((todo) => {
    // 기존 필터링 코드
  })
}
```

## 확인 기준

아래 순서대로 직접 확인한다.

1. 할 일 두 개를 등록한다.
2. 한 항목을 완료 처리한다.
3. 페이지를 새로고침한다.
4. 두 할 일이 그대로 남아 있고, 완료 상태도 유지되는지 확인한다.
5. 한 항목을 삭제한 뒤 새로고침해 삭제 상태가 유지되는지 확인한다.
6. 전체·미완료·완료 필터가 새로고침 뒤에도 정상 동작하는지 확인한다.
7. 처음 방문한 상태처럼 저장 데이터가 없을 때도 오류 없이 빈 목록이 보이는지 확인한다.

마지막으로 아래 명령을 실행한다.

```shell
npm run lint
npm run build
```

두 명령이 통과하고 위 동작이 모두 맞으면 검사 요청을 한다.

## 직접 해볼 것

필수 실습을 마친 뒤 아래 중 하나를 해 본다.

- 브라우저 개발자 도구의 Application 탭에서 `my-study-dashboard-todos` 값을 직접 지운 뒤 앱이 안전하게 동작하는지 확인하기
- `localStorage.removeItem(TODOS_STORAGE_KEY)`를 사용하는 “모든 할 일 초기화” 버튼 만들기
- 공부 시간(`studyMinutes`)도 별도 키에 저장해 새로고침 후 유지하기

`localStorage`는 같은 브라우저와 같은 사이트에서만 유지된다. 다른 기기나 다른 브라우저와 동기화되는 저장소는 아니라는 점도 기억한다.
