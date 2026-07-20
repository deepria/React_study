# 15. 주간 공부 목표와 달성률 만들기

## 오늘의 목표

지금까지 `studyMinutes`는 누적 공부 시간을 보여 주기만 했다. 이번에는 사용자가 **이번 주 목표 시간**을 직접 정하고, 현재 공부 시간이 목표의 몇 %인지 계산해 대시보드에 표시한다.

이번 실습을 마치면 목표 카드가 아래처럼 동작한다.

```text
목표 시간 입력 후 저장
  → weeklyGoal state 변경
  → 달성률 계산
  → "이번 주 120분 / 목표 300분 (40%)" 표시
```

이번 단계에서는 목표를 새로고침 뒤에도 남기지 않는다. 우선 state, 숫자 입력, 계산된 값을 확실히 익힌 뒤 다음 단계에서 저장 기능을 확장한다.

## 1. 목표 state 만들기

`Dashboard` 컴포넌트의 다른 state 아래에 주간 목표를 저장할 state를 추가한다. 단위는 분으로 통일한다.

```jsx
const [weeklyGoal, setWeeklyGoal] = useState(300)
const [goalInput, setGoalInput] = useState('300')
```

- `weeklyGoal`: 실제로 저장되어 화면 계산에 쓰이는 목표 시간
- `goalInput`: 사용자가 입력창에서 편집 중인 문자열

입력값을 별도 state로 관리하면 사용자가 숫자를 지우는 중에도 `weeklyGoal`에 잘못된 값이 바로 들어가지 않는다.

## 2. 목표 저장 함수 작성하기

`addStudyMinutes` 아래에 다음 함수를 작성한다.

```jsx
function handleGoalSubmit(event) {
  event.preventDefault()

  const nextGoal = Number(goalInput)

  if (!Number.isFinite(nextGoal) || nextGoal <= 0) {
    return
  }

  setWeeklyGoal(nextGoal)
}
```

`Number(goalInput)`은 문자열 입력값을 숫자로 바꾼다. 목표는 0보다 커야 하므로 잘못된 값은 저장하지 않는다.

`studyMinutes`처럼 숫자를 바로 더하는 state와 달리, 폼의 입력값은 보통 문자열 state로 시작한다는 점을 기억한다.

## 3. 달성률은 state로 저장하지 않고 계산하기

`visibleTodos`를 만들기 전, `studyMinutes`와 `weeklyGoal`에서 달성률을 계산한다.

```jsx
const goalProgress = Math.min(
  100,
  Math.round((studyMinutes / weeklyGoal) * 100),
)
```

달성률은 다른 두 state로 항상 계산할 수 있는 값이다. 따라서 `useState`로 별도로 저장하면 값이 서로 어긋날 가능성이 생긴다.

```text
studyMinutes 또는 weeklyGoal 변경
  → Dashboard 다시 렌더링
  → goalProgress 다시 계산
  → 최신 달성률 표시
```

`Math.round()`는 소수점을 반올림하고, `Math.min(100, ...)`은 목표를 초과해도 표시가 100%를 넘지 않게 한다.

## 4. 기존 Goal 카드를 목표 폼으로 바꾸기

현재 `dashboardCards` 배열에 있는 `Goal` 카드는 고정된 설명을 보여 준다. 그 객체를 배열에서 삭제하고, `오늘 공부 시간` 카드 아래에 아래 JSX를 추가한다.

```jsx
<article className="dashboard-card">
  <h3>이번 주 목표</h3>
  <p>
    이번 주 {studyMinutes}분 / 목표 {weeklyGoal}분 ({goalProgress}%)
  </p>

  <form onSubmit={handleGoalSubmit}>
    <label htmlFor="weekly-goal">목표 시간(분)</label>
    <input
      id="weekly-goal"
      type="number"
      min="1"
      value={goalInput}
      onChange={(event) => setGoalInput(event.target.value)}
    />
    <button type="submit">목표 저장</button>
  </form>
</article>
```

`input`의 `value`와 `onChange`가 함께 있으므로 이 입력창도 controlled component다. `label`의 `htmlFor` 값과 input의 `id`를 연결해, 글자를 클릭해도 입력창에 포커스가 가도록 한다.

## 5. 목표 달성 메시지 추가하기

목표 카드의 `<p>` 아래에 다음 조건부 렌더링을 추가한다.

```jsx
{goalProgress === 100 && <p>이번 주 목표를 달성했어요! 🎉</p>}
```

목표를 초과한 경우도 `goalProgress`가 100으로 제한되어 있으므로, 이 메시지가 자연스럽게 유지된다.

## 전체 핵심 코드

```jsx
const [weeklyGoal, setWeeklyGoal] = useState(300)
const [goalInput, setGoalInput] = useState('300')

function handleGoalSubmit(event) {
  event.preventDefault()

  const nextGoal = Number(goalInput)

  if (!Number.isFinite(nextGoal) || nextGoal <= 0) {
    return
  }

  setWeeklyGoal(nextGoal)
}

const goalProgress = Math.min(
  100,
  Math.round((studyMinutes / weeklyGoal) * 100),
)
```

```jsx
<p>
  이번 주 {studyMinutes}분 / 목표 {weeklyGoal}분 ({goalProgress}%)
</p>
{goalProgress === 100 && <p>이번 주 목표를 달성했어요! 🎉</p>}
```

## 확인 기준

아래를 모두 직접 확인한다.

1. 처음에 목표 300분과 현재 공부 시간, 달성률이 보인다.
2. 목표를 60분으로 바꿔 저장하면 표시가 즉시 바뀐다.
3. `30분 추가`, 자동 타이머 등으로 공부 시간이 바뀌면 달성률도 바뀐다.
4. 목표보다 공부 시간이 많아져도 달성률은 100%를 넘지 않는다.
5. 목표를 달성하면 축하 메시지가 보인다.
6. 빈 값, `0`, 음수를 입력한 뒤 저장해도 기존 목표가 유지된다.
7. 기존 할 일, 필터, 타이머, 공부 시간 초기화가 계속 정상 동작한다.

마지막으로 아래 명령을 실행한다.

```shell
npm run lint
npm run build
```

두 명령과 위 동작이 모두 통과하면 검사 요청을 한다.

## 직접 해볼 것

필수 실습을 마친 뒤 하나를 선택해 본다.

- 목표가 없을 때는 달성률 대신 `목표를 설정해 주세요.`를 보여 주도록 확장하기
- `<progress value={goalProgress} max="100" />`를 추가해 진행 막대 만들기
- `weeklyGoal`도 `localStorage`에 저장해 새로고침 후 유지하기

다음 단계에서는 대시보드에 짧은 메모를 직접 추가하고 삭제한다. 목표와 마찬가지로 원본 데이터를 state에 두고, 화면에 필요한 요약 정보는 그 state에서 계산하는 흐름을 계속 사용한다.
