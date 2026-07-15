# 11. 할 일 UI를 컴포넌트로 분리하고 props로 연결하기

## 오늘의 목표

현재 `Dashboard.jsx`에는 공부 시간 기능과 할 일 입력, 목록, 한 개의 할 일 UI가 모두 들어 있다.

이번 실습에서는 할 일 UI를 작은 컴포넌트로 나눈다. 단, **할 일 state와 state를 바꾸는 함수는 계속 `Dashboard`가 관리한다.** 자식 컴포넌트는 필요한 데이터와 함수를 props로 받아 화면에 보여 주고 이벤트를 전달한다.

이번 단계에서 만들 구조는 다음과 같다.

```text
Dashboard (state와 이벤트 함수 관리)
  ├─ TodoForm (입력창과 등록 버튼)
  └─ TodoList (빈 목록 안내와 목록 렌더링)
       └─ TodoItem (할 일 한 개, 체크박스, 삭제 버튼)
```

이번 실습에서 익힐 내용:

- 컴포넌트별 책임 나누기
- 부모에서 자식으로 props 전달하기
- 자식 컴포넌트의 이벤트를 부모 state 변경 함수와 연결하기
- 배열을 `TodoList`에서 렌더링하고, 한 항목 UI를 `TodoItem`으로 분리하기

## 왜 컴포넌트로 나눌까?

`Dashboard`가 모든 JSX를 직접 가지고 있어도 동작에는 문제가 없다. 하지만 기능이 늘어나면 한 파일이 길어져서 읽고 수정하기 어려워진다.

각 컴포넌트가 한 가지 역할을 맡도록 나누면 역할이 분명해진다.

| 컴포넌트 | 담당하는 일 |
| --- | --- |
| `Dashboard` | `todoText`, `todos` state와 등록·완료·삭제 함수 관리 |
| `TodoForm` | 입력값을 보여 주고 등록 제출 이벤트 전달 |
| `TodoList` | 목록이 비었는지 판단하고 여러 `TodoItem` 렌더링 |
| `TodoItem` | 한 할 일의 체크박스, 텍스트, 삭제 버튼 표시 |

여기서 중요한 규칙은 다음이다.

```text
state를 실제로 바꾸는 함수는 state를 가진 Dashboard에 둔다.
자식은 props로 받은 함수를 호출해 부모에게 변경을 요청한다.
```

## 시작하기 전에

현재 `Dashboard.jsx`의 아래 값과 함수는 그대로 유지한다.

```jsx
const [todoText, setTodoText] = useState('')
const [todos, setTodos] = useState([])
```

```jsx
function handleTodoSubmit(event) { /* ... */ }
function handleTodoDelete(todoId) { /* ... */ }
function handleTodoToggle(todoId) { /* ... */ }
```

이번 단계에서 `Dashboard`에서 옮기는 것은 할 일 관련 JSX뿐이다. `setTodos`를 `TodoList`나 `TodoItem`으로 넘길 필요는 없다.

## 1. TodoForm 컴포넌트 만들기

`src/components/TodoForm.jsx` 파일을 만든다.

```jsx
function TodoForm({ todoText, onTodoTextChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        value={todoText}
        onChange={(event) => onTodoTextChange(event.target.value)}
        placeholder="할 일을 입력하세요"
      />
      <button type="submit">등록</button>
    </form>
  )
}

export default TodoForm
```

`TodoForm`이 받는 props는 세 가지다.

- `todoText`: 현재 입력창에 표시할 값
- `onTodoTextChange`: 입력값이 바뀔 때 호출할 함수
- `onSubmit`: form을 제출할 때 호출할 함수

자식 컴포넌트는 `todoText` state 자체를 만들지 않는다. 부모가 준 값으로 입력창을 표시하고, 변경이 생기면 부모가 준 함수를 호출한다.

```text
입력창에 "React 복습" 입력
  → TodoForm의 onChange 실행
  → onTodoTextChange("React 복습") 호출
  → Dashboard의 setTodoText("React 복습") 실행
  → Dashboard가 새 state로 다시 렌더링
  → TodoForm이 새 todoText prop을 받음
```

## 2. TodoItem 컴포넌트 만들기

`src/components/TodoItem.jsx` 파일을 만든다.

```jsx
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.completed ? 'todo-item completed' : 'todo-item'}>
      <label>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span>{todo.text}</span>
      </label>

      <button type="button" onClick={() => onDelete(todo.id)}>
        삭제
      </button>
    </li>
  )
}

export default TodoItem
```

이 컴포넌트는 할 일 한 개를 의미하는 `todo` 객체를 받는다.

```jsx
{
  id: 1,
  text: 'React 복습하기',
  completed: false,
}
```

체크박스를 바꾸면 `onToggle(todo.id)`를, 삭제 버튼을 누르면 `onDelete(todo.id)`를 호출한다. 실제로 `todos`를 변경하는 일은 `Dashboard`의 함수가 담당한다.

`key`는 여기의 `<li>`에 작성하지 않는다. `key`는 배열을 `map`으로 렌더링하는 위치인 다음 `TodoList`에서 `TodoItem`에 작성해야 한다.

## 3. TodoList 컴포넌트 만들기

`src/components/TodoList.jsx` 파일을 만들고 `TodoItem`을 import한다.

```jsx
import TodoItem from './TodoItem'

function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return <p>등록된 할 일이 없습니다.</p>
  }

  return (
    <ul>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  )
}

export default TodoList
```

`TodoList`의 역할은 두 가지다.

1. `todos`가 비어 있으면 안내 문구를 보여 준다.
2. 할 일이 있으면 `map`으로 `TodoItem`을 여러 개 렌더링한다.

`key={todo.id}`는 `TodoItem`을 만드는 `map` 바로 옆에 둔다. React는 이 `key`로 각각의 `TodoItem`을 구분한다.

## 4. Dashboard에서 새 컴포넌트 import하기

`Dashboard.jsx` 상단에 아래 import를 추가한다.

```jsx
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'
```

`.jsx` 확장자를 함께 써도 되고 생략해도 된다. 프로젝트의 기존 import 스타일 중 하나로 통일하면 된다.

## 5. Dashboard의 할 일 JSX 교체하기

기존 `Dashboard` 안의 할 일 `<article>`에는 입력 form, 목록 조건문, `todos.map`이 모두 들어 있다. 그 내용을 아래처럼 교체한다.

```jsx
<article className="dashboard-card">
  <h3>오늘의 할 일 입력</h3>

  <TodoForm
    todoText={todoText}
    onTodoTextChange={setTodoText}
    onSubmit={handleTodoSubmit}
  />

  <p>입력 중: {todoText}</p>

  <TodoList
    todos={todos}
    onToggle={handleTodoToggle}
    onDelete={handleTodoDelete}
  />
</article>
```

props 연결을 한 줄씩 읽어 본다.

```jsx
onTodoTextChange={setTodoText}
```

`TodoForm`에서 `onTodoTextChange(새값)`을 호출하면, 실제로는 `setTodoText(새값)`이 실행된다.

```jsx
onToggle={handleTodoToggle}
```

`TodoItem`에서 `onToggle(todo.id)`를 호출하면, 실제로는 `Dashboard`의 `handleTodoToggle(todo.id)`가 실행된다.

## 완성된 데이터와 이벤트 흐름

```text
Dashboard
  todos state
  └─ TodoList에 todos 전달
       └─ TodoItem에 todo 한 개 전달

TodoItem에서 체크박스 변경
  → onToggle(todo.id)
  → Dashboard의 handleTodoToggle(todo.id)
  → setTodos로 state 변경
  → 변경된 todos가 다시 TodoList와 TodoItem으로 전달
```

props는 부모에서 자식 방향으로 전달된다. 자식이 부모의 state를 직접 바꾸는 대신, 부모가 전달한 함수를 호출해 변경을 요청한다.

## Dashboard.jsx에서 제거할 JSX

새 컴포넌트로 교체한 뒤에는 `Dashboard`의 할 일 `<article>` 안에서 아래 코드를 남기지 않는다.

- `<form>...</form>` 전체
- `todos.length === 0 ? ... : ...` 조건부 렌더링 전체
- `todos.map(...)`으로 직접 만든 `<li>` 전체

이 JSX가 남아 있으면 입력창이나 목록이 두 번 나타날 수 있다.

`handleTodoSubmit`, `handleTodoDelete`, `handleTodoToggle` 함수와 `todoText`, `todos` state는 삭제하지 않는다.

## 확인 기준

아래 항목을 모두 확인한다.

- `TodoForm.jsx`, `TodoList.jsx`, `TodoItem.jsx` 파일이 생성되었다.
- `Dashboard`가 `todoText`와 `todos` state를 계속 가지고 있다.
- 입력창에 입력한 글자가 `입력 중:` 문구에 표시된다.
- 등록하면 입력창이 비워지고 새 할 일이 목록에 나타난다.
- 공백만 입력한 뒤 등록해도 항목이 추가되지 않는다.
- 체크박스로 한 항목의 완료 상태만 바꿀 수 있다.
- 완료한 항목에만 취소선 스타일이 적용된다.
- 삭제 버튼으로 원하는 항목만 삭제할 수 있다.
- 목록이 비면 `등록된 할 일이 없습니다.`가 표시된다.
- 브라우저 콘솔에 `key` 또는 controlled input 관련 경고가 없다.

마지막으로 아래 명령을 실행한다.

```shell
npm run lint
npm run build
```

두 명령이 모두 통과하면 검사 요청을 한다.

## 직접 해볼 것

필수 실습을 마친 뒤 아래 중 하나를 시도해 본다.

- `TodoList`에 전체 할 일 수를 표시하기
- `TodoItem`에 완료/미완료 상태 글자를 표시하기
- `TodoForm`의 등록 버튼을 입력값이 공백일 때 비활성화하기

직접 해본 기능은 다음 검사 요청 때 함께 확인한다.
