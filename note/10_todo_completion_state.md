# 10. 할 일 완료 상태 관리하기

## 오늘의 목표

각 할 일에 완료 여부를 추가하고, 체크박스를 눌러 완료 상태를 변경한다.

이번 실습의 핵심은 **배열 안의 특정 객체를 직접 수정하지 않고 `map`으로 새로운 객체와 배열을 만든다**는 것을 이해하는 것이다.

이번 단계에서는 아래 내용을 익힌다.

- 할 일 객체에 `completed` 속성 추가하기
- 체크박스의 `checked`와 `onChange` 사용하기
- `map`으로 배열 안의 특정 객체 업데이트하기
- 객체 스프레드 문법으로 기존 속성 복사하기
- 완료 여부에 따라 CSS 클래스 변경하기

## 지금까지 만든 것

이전 단계에서는 할 일을 다음과 같은 객체로 만들었다.

```jsx
const newTodo = {
  id: Date.now(),
  text: trimmedText,
}
```

여러 할 일 객체는 `todos` 배열 state에 저장했다.

```jsx
const [todos, setTodos] = useState([])
```

```jsx
setTodos((prevTodos) => [...prevTodos, newTodo])
```

이제 각 할 일 객체에 완료 여부를 나타내는 값을 추가한다.

완성할 데이터의 형태는 다음과 같다.

```jsx
{
  id: 1,
  text: 'React 복습하기',
  completed: false,
}
```

## 완성할 동작

```text
새 할일 등록
  → completed: false로 생성
  → 체크박스는 선택되지 않은 상태

체크박스 클릭
  → 선택한 todo의 completed 반전
  → false는 true로 변경
  → 완료 스타일 적용

체크박스 다시 클릭
  → true는 false로 변경
  → 완료 스타일 제거
```

## 1. 새 할 일에 completed 추가하기

`handleTodoSubmit` 함수에서 만드는 `newTodo` 객체에 `completed` 속성을 추가한다.

```jsx
const newTodo = {
  id: Date.now(),
  text: trimmedText,
  completed: false,
}
```

새로 등록한 할 일은 아직 완료하지 않았으므로 처음에는 `false`이다.

- `completed: false`: 완료하지 않음
- `completed: true`: 완료함

등록된 데이터는 다음과 같은 배열이 된다.

```jsx
[
  {
    id: 1,
    text: 'React 복습하기',
    completed: false,
  },
  {
    id: 2,
    text: 'props 복습하기',
    completed: true,
  },
]
```

## 2. 목록에 체크박스 추가하기

할 일 텍스트 앞에 체크박스를 추가한다.

기존 목록:

```jsx
<li key={todo.id}>
  <span>{todo.text}</span>
  <button
    type="button"
    onClick={() => handleTodoDelete(todo.id)}
  >
    삭제
  </button>
</li>
```

체크박스를 추가한 목록:

```jsx
<li key={todo.id}>
  <label>
    <input type="checkbox" />
    <span>{todo.text}</span>
  </label>

  <button
    type="button"
    onClick={() => handleTodoDelete(todo.id)}
  >
    삭제
  </button>
</li>
```

`label`로 체크박스와 텍스트를 감싸면 텍스트를 클릭해도 체크박스가 작동한다.

아직 체크박스는 `completed` state와 연결되지 않았다.

## 3. checked로 완료 상태 연결하기

체크박스의 `checked`에 `todo.completed`를 연결한다.

```jsx
<input
  type="checkbox"
  checked={todo.completed}
/>
```

`checked`는 체크박스가 선택된 상태인지를 결정한다.

- `checked={true}`: 선택된 체크박스
- `checked={false}`: 선택되지 않은 체크박스

하지만 `checked`만 작성하면 사용자가 체크박스를 눌러도 값을 변경할 수 없다.

입력창에서 `value`와 `onChange`를 함께 사용했던 것처럼, 체크박스도 `checked`와 `onChange`를 함께 사용해야 한다.

```text
텍스트 입력창: value + onChange
체크박스: checked + onChange
```

## 4. 완료 상태 변경 함수 만들기

`Dashboard` 함수 안에 `handleTodoToggle` 함수를 만든다.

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

코드가 길어 보이지만 아래 순서로 읽으면 된다.

1. 이전 할 일 배열인 `prevTodos`를 가져온다.
2. `map`으로 모든 할 일을 하나씩 확인한다.
3. 전달받은 `todoId`와 같은 할 일을 찾는다.
4. 찾은 할 일은 새로운 객체로 만들어 `completed`를 반대로 바꾼다.
5. 다른 할 일은 변경하지 않고 그대로 반환한다.
6. `map`이 만든 새로운 배열을 `setTodos`에 전달한다.

## 5. 객체 스프레드 문법 이해하기

아래 코드는 기존 `todo` 객체의 속성을 새 객체에 복사한다.

```jsx
{
  ...todo,
  completed: !todo.completed,
}
```

예를 들어 현재 객체가 다음과 같다고 가정한다.

```jsx
const todo = {
  id: 1,
  text: 'React 복습하기',
  completed: false,
}
```

객체 스프레드를 적용하면 다음과 같은 새 객체가 만들어진다.

```jsx
{
  id: 1,
  text: 'React 복습하기',
  completed: true,
}
```

`...todo`로 기존 속성을 복사한 다음, 뒤에서 작성한 `completed` 값으로 기존 값을 덮어쓴다.

속성을 작성하는 순서가 중요하다.

올바른 순서:

```jsx
{
  ...todo,
  completed: !todo.completed,
}
```

잘못된 순서:

```jsx
{
  completed: !todo.completed,
  ...todo,
}
```

잘못된 순서에서는 마지막의 `...todo`가 변경한 `completed`를 원래 값으로 다시 덮어쓴다.

## 6. 느낌표로 boolean 값 반전하기

`!`는 boolean 값을 반대로 바꾼다.

```jsx
!false // true
!true  // false
```

따라서 아래 코드는 현재 완료 상태를 반대로 변경한다.

```jsx
completed: !todo.completed
```

체크박스를 누를 때마다 다음처럼 바뀐다.

```text
false → true → false → true
```

## 7. 체크박스의 onChange 연결하기

체크박스에 `onChange`를 추가하고 현재 할 일의 `id`를 전달한다.

```jsx
<input
  type="checkbox"
  checked={todo.completed}
  onChange={() => handleTodoToggle(todo.id)}
/>
```

이제 체크박스를 누르면 다음 과정이 실행된다.

```text
체크박스 클릭
  → handleTodoToggle(todo.id)
  → id가 같은 할 일 찾기
  → completed 값 반전
  → todos state 변경
  → 화면 다시 렌더링
  → checked 상태 변경
```

## 8. 조건에 따라 className 변경하기

완료된 할 일에 다른 스타일을 적용하기 위해 `<li>`에 조건부 `className`을 작성한다.

```jsx
<li
  key={todo.id}
  className={todo.completed ? 'todo-item completed' : 'todo-item'}
>
```

`todo.completed`가 `false`일 때:

```html
<li class="todo-item">
```

`todo.completed`가 `true`일 때:

```html
<li class="todo-item completed">
```

삼항 연산자의 구조는 다음과 같다.

```jsx
조건 ? 참일 때의 값 : 거짓일 때의 값
```

## 9. 완료 스타일 작성하기

`App.css` 아래에 할 일 목록 스타일을 추가한다.

```css
.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.todo-item label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.todo-item.completed label span {
  color: #9ca3af;
  text-decoration: line-through;
}
```

완료된 항목에는 아래 스타일이 적용된다.

- 글자색이 연해진다.
- 텍스트 가운데에 취소선이 생긴다.

`label span`으로 범위를 지정했기 때문에 삭제 버튼의 글자에는 취소선이 생기지 않는다.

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
      completed: false,
    }

    setTodos((prevTodos) => [...prevTodos, newTodo])
    setTodoText('')
  }

  function handleTodoDelete(todoId) {
    setTodos((prevTodos) => {
      return prevTodos.filter((todo) => todo.id !== todoId)
    })
  }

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

        {todos.length === 0 ? (
          <p>등록된 할 일이 없습니다.</p>
        ) : (
          <ul>
            {todos.map((todo) => (
              <li
                key={todo.id}
                className={todo.completed ? 'todo-item completed' : 'todo-item'}
              >
                <label>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleTodoToggle(todo.id)}
                  />
                  <span>{todo.text}</span>
                </label>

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

`App.css`에는 아래 내용을 추가한다.

```css
.todo-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 8px;
}

.todo-item label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.todo-item.completed label span {
  color: #9ca3af;
  text-decoration: line-through;
}
```

## 여기서 배운 개념

### boolean

참과 거짓을 나타내는 값이다.

```jsx
const completed = false
```

### checked

체크박스의 선택 상태를 결정하는 React 속성이다.

```jsx
checked={todo.completed}
```

### 배열 안의 객체 업데이트

`map`으로 변경할 객체를 찾고, 객체 스프레드 문법으로 새 객체를 만든다.

```jsx
prevTodos.map((todo) => {
  if (todo.id === todoId) {
    return {
      ...todo,
      completed: !todo.completed,
    }
  }

  return todo
})
```

### 객체 스프레드 문법

기존 객체의 속성을 새로운 객체에 복사한다.

```jsx
{
  ...todo,
  completed: true,
}
```

### 조건부 className

state 값에 따라 다른 CSS 클래스를 적용한다.

```jsx
className={todo.completed ? 'todo-item completed' : 'todo-item'}
```

## 확인 기준

아래 조건을 만족하면 이번 실습은 성공이다.

- 새 할 일의 체크박스는 처음에 선택되지 않는다.
- 체크박스를 누르면 선택 상태로 변경된다.
- 선택한 할 일의 텍스트에만 완료 스타일이 적용된다.
- 다른 할 일의 완료 상태에는 영향을 주지 않는다.
- 체크박스를 다시 누르면 미완료 상태로 돌아온다.
- 완료한 할 일도 삭제할 수 있다.
- 여러 할 일을 등록하고 각각 독립적으로 완료 상태를 바꿀 수 있다.
- 기존 할 일 등록, 삭제, 공부 시간 기능이 정상적으로 동작한다.
- 브라우저 콘솔에 `checked`, `key` 관련 경고가 없다.

마지막으로 아래 명령도 실행한다.

```shell
npm run lint
npm run build
```

두 명령이 모두 통과하는지 확인한다.

## 직접 해볼 것

아래 기능을 직접 추가해 본다.

- 전체 할 일 개수 표시하기
- 완료한 할 일 개수 표시하기
- 모든 할 일을 한 번에 완료 처리하기
- 완료한 할 일만 한 번에 삭제하기

전체 개수와 완료 개수 예시:

```jsx
const completedCount = todos.filter((todo) => todo.completed).length
```

```jsx
<p>
  전체 {todos.length}개 / 완료 {completedCount}개
</p>
```

모두 완료 처리 예시:

```jsx
function handleCompleteAll() {
  setTodos((prevTodos) => {
    return prevTodos.map((todo) => ({
      ...todo,
      completed: true,
    }))
  })
}
```

완료한 할 일 삭제 예시:

```jsx
function handleDeleteCompleted() {
  setTodos((prevTodos) => {
    return prevTodos.filter((todo) => !todo.completed)
  })
}
```

## 자주 나는 실수

### completed 초기값을 빠뜨린 경우

```jsx
const newTodo = {
  id: Date.now(),
  text: trimmedText,
}
```

새 할 일에 완료 여부를 명확히 추가한다.

```jsx
const newTodo = {
  id: Date.now(),
  text: trimmedText,
  completed: false,
}
```

### checked만 작성한 경우

```jsx
<input
  type="checkbox"
  checked={todo.completed}
/>
```

`onChange`도 함께 연결해야 한다.

```jsx
<input
  type="checkbox"
  checked={todo.completed}
  onChange={() => handleTodoToggle(todo.id)}
/>
```

### todo 객체를 직접 수정한 경우

아래 코드는 기존 state 객체를 직접 변경한다.

```jsx
todo.completed = !todo.completed
```

새로운 객체를 만들어 반환해야 한다.

```jsx
return {
  ...todo,
  completed: !todo.completed,
}
```

### map에서 다른 항목을 반환하지 않은 경우

아래 코드에서는 선택하지 않은 할 일이 `undefined`로 바뀐다.

```jsx
prevTodos.map((todo) => {
  if (todo.id === todoId) {
    return {
      ...todo,
      completed: !todo.completed,
    }
  }
})
```

변경 대상이 아닌 할 일도 반환해야 한다.

```jsx
prevTodos.map((todo) => {
  if (todo.id === todoId) {
    return {
      ...todo,
      completed: !todo.completed,
    }
  }

  return todo
})
```

### completed를 항상 true로 설정한 경우

```jsx
completed: true
```

이 코드는 완료 처리는 할 수 있지만 미완료 상태로 되돌릴 수 없다.

현재 값의 반대 값을 사용한다.

```jsx
completed: !todo.completed
```

### 조건부 클래스에서 기본 클래스를 빠뜨린 경우

```jsx
className={todo.completed ? 'completed' : ''}
```

이렇게 작성하면 완료되지 않은 항목에 `todo-item` 기본 스타일이 적용되지 않는다.

```jsx
className={todo.completed ? 'todo-item completed' : 'todo-item'}
```

## 다음 단계

다음에는 할 일 입력과 목록 UI를 별도 컴포넌트로 분리한다.

목표는 다음과 같다.

- `TodoForm` 컴포넌트 만들기
- `TodoList`와 `TodoItem` 컴포넌트 만들기
- 부모 컴포넌트에서 state 관리하기
- props로 데이터와 이벤트 함수 전달하기
- 컴포넌트 책임 나누기
