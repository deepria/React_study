# 12. 필터 state로 할 일 목록 골라 보기

## 오늘의 목표

현재 앱은 등록된 모든 할 일을 한 목록에 보여 준다. 이번에는 버튼을 눌러 아래 세 가지 목록을 전환한다.

- 전체
- 미완료
- 완료

이번 실습의 핵심은 **원본 `todos` state는 그대로 유지하고, 화면에 보여 줄 배열만 `filter()`로 따로 계산한다**는 것이다.

```text
todos: 모든 할 일 데이터
filter: 현재 선택한 보기 방식
visibleTodos: 화면에 보여 줄 할 일 데이터
```

## 완성할 화면 흐름

```text
[전체] [미완료] [완료]

전체 클릭
  → 모든 할 일 표시

미완료 클릭
  → completed가 false인 할 일만 표시

완료 클릭
  → completed가 true인 할 일만 표시
```

필터 버튼을 바꿔도 할 일이 삭제되거나 완료 상태가 바뀌면 안 된다. 목록을 **보는 방식만** 바뀐다.

## 1. filter state 만들기

`Dashboard.jsx`에서 `todos` state 아래에 현재 필터를 저장할 state를 만든다.

```jsx
const [filter, setFilter] = useState('all')
```

처음에는 모든 할 일을 보여 주므로 초기값은 `'all'`이다.

필터 값은 아래 셋 중 하나로만 사용한다.

```jsx
'all'
'active'
'completed'
```

| 값 | 의미 |
| --- | --- |
| `'all'` | 모든 할 일 |
| `'active'` | 완료하지 않은 할 일 |
| `'completed'` | 완료한 할 일 |

## 2. 보여 줄 배열 계산하기

`Dashboard` 함수 안에서 `return` 바로 전에 `visibleTodos`를 만든다.

```jsx
const visibleTodos = todos.filter((todo) => {
  if (filter === 'active') {
    return !todo.completed
  }

  if (filter === 'completed') {
    return todo.completed
  }

  return true
})
```

`filter()`는 조건을 만족하는 요소만 모아 **새 배열**을 만든다.

예를 들어 `todos`가 아래와 같다고 하자.

```jsx
[
  { id: 1, text: 'props 복습하기', completed: false },
  { id: 2, text: 'map 복습하기', completed: true },
]
```

`filter === 'active'`이면 결과는 아래와 같다.

```jsx
[
  { id: 1, text: 'props 복습하기', completed: false },
]
```

`todos` 원본 배열은 바뀌지 않는다. `visibleTodos`라는 별도의 배열만 만들어진다.

## 3. TodoList에 visibleTodos 전달하기

기존에는 `TodoList`에 원본 배열을 전달했다.

```jsx
<TodoList
  todos={todos}
  onToggle={handleTodoToggle}
  onDelete={handleTodoDelete}
/>
```

이제는 화면에 표시할 배열을 전달한다.

```jsx
<TodoList
  todos={visibleTodos}
  onToggle={handleTodoToggle}
  onDelete={handleTodoDelete}
/>
```

`TodoList`는 받은 `todos`를 그대로 렌더링하기만 하면 된다. 필터링 규칙과 `filter` state는 `Dashboard`가 담당한다.

## 4. 필터 버튼 만들기

`TodoList` 위, 같은 할 일 `<article>` 안에 아래 버튼을 추가한다.

```jsx
<div className="todo-filters">
  <button type="button" onClick={() => setFilter('all')}>
    전체
  </button>
  <button type="button" onClick={() => setFilter('active')}>
    미완료
  </button>
  <button type="button" onClick={() => setFilter('completed')}>
    완료
  </button>
</div>
```

각 버튼은 `setFilter`로 현재 필터 값만 바꾼다.

```text
미완료 버튼 클릭
  → setFilter('active')
  → Dashboard 다시 렌더링
  → visibleTodos 다시 계산
  → 미완료 항목만 TodoList에 전달
```

## 5. 선택한 버튼에 스타일 적용하기

현재 선택된 필터를 알 수 있도록 조건부 `className`을 추가한다.

```jsx
<button
  type="button"
  className={filter === 'all' ? 'selected' : ''}
  onClick={() => setFilter('all')}
>
  전체
</button>
```

나머지 버튼도 같은 방식으로 작성한다.

```jsx
className={filter === 'active' ? 'selected' : ''}
```

```jsx
className={filter === 'completed' ? 'selected' : ''}
```

`App.css` 아래에 스타일을 추가한다.

```css
.todo-filters {
  display: flex;
  gap: 8px;
  margin: 16px 0;
}

.todo-filters .selected {
  color: white;
  border-color: #2563eb;
  background: #2563eb;
}
```

## 6. 필터 결과가 없을 때 문구 구분하기

현재 `TodoList`는 전달받은 배열이 비어 있으면 `등록된 할 일이 없습니다.`를 보여 준다.

하지만 할 일은 있는데 완료 필터에서 결과가 없을 수도 있다.

예를 들어 할 일을 두 개 등록했지만 아직 아무것도 완료하지 않았을 때:

```text
전체: 2개
완료 필터 결과: 0개
```

이번 단계에서는 우선 기존 안내 문구가 보여도 괜찮다. 도전 과제에서 `TodoList`에 `hasTodos` prop을 추가해 아래 두 문구를 구분해 본다.

```text
등록된 할 일이 없습니다.
완료한 할 일이 없습니다.
```

## 전체 핵심 코드

`Dashboard`에서 새로 추가하거나 변경하는 핵심은 아래와 같다.

```jsx
const [filter, setFilter] = useState('all')

const visibleTodos = todos.filter((todo) => {
  if (filter === 'active') {
    return !todo.completed
  }

  if (filter === 'completed') {
    return todo.completed
  }

  return true
})
```

```jsx
<div className="todo-filters">
  <button
    type="button"
    className={filter === 'all' ? 'selected' : ''}
    onClick={() => setFilter('all')}
  >
    전체
  </button>
  <button
    type="button"
    className={filter === 'active' ? 'selected' : ''}
    onClick={() => setFilter('active')}
  >
    미완료
  </button>
  <button
    type="button"
    className={filter === 'completed' ? 'selected' : ''}
    onClick={() => setFilter('completed')}
  >
    완료
  </button>
</div>

<TodoList
  todos={visibleTodos}
  onToggle={handleTodoToggle}
  onDelete={handleTodoDelete}
/>
```

## 확인 기준

아래 조건을 모두 확인한다.

- 처음 화면을 열면 전체 필터가 선택되어 있다.
- 전체 버튼을 누르면 완료·미완료 항목이 모두 보인다.
- 미완료 버튼을 누르면 미완료 항목만 보인다.
- 완료 버튼을 누르면 완료한 항목만 보인다.
- 필터를 바꿔도 할 일이 삭제되거나 완료 상태가 바뀌지 않는다.
- 필터링된 목록에서 체크박스를 눌러도 상태가 정상 변경된다.
- 필터링된 목록에서 삭제해도 정상 동작한다.
- 선택된 버튼에만 `selected` 스타일이 적용된다.
- 기존 할 일 등록과 공부 시간 기능이 계속 동작한다.

마지막으로 아래 명령을 실행한다.

```shell
npm run lint
npm run build
```

두 명령이 모두 통과하면 검사 요청을 한다.

## 직접 해볼 것

필수 실습을 마친 뒤 아래 중 하나를 해 본다.

- 필터별 개수를 버튼에 표시하기. 예: `미완료 (2)`
- 필터 결과가 없을 때 현재 필터에 맞는 안내 문구 보여 주기
- `TodoFilter` 컴포넌트를 새로 만들고 필터 버튼만 분리하기
