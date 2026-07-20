# 14. useEffect 의존성 배열과 cleanup 이해하기

## 오늘의 목표

13단계에서 `todos`와 `studyMinutes`가 바뀔 때 `localStorage`에 저장하기 위해 `useEffect`를 사용했다. 이번에는 그 effect가 **언제 실행되는지**를 의존성 배열로 이해하고, 타이머를 멈출 때 필요한 **cleanup**까지 직접 구현한다.

이번 실습에서는 공부 시간 카드에 자동 타이머를 추가한다.

```text
[자동 타이머 시작]
  → 1분마다 studyMinutes 1 증가

[일시 정지]
  → 타이머 중지
  → 기존 localStorage effect가 최신 공부 시간을 저장
```

## 1. side effect와 useEffect

컴포넌트 함수는 JSX를 반환해 화면을 설명하는 역할을 한다. 반면 아래 작업은 화면을 계산하는 일 밖에서 일어난다.

- `localStorage`에 저장하기
- 타이머 시작하기
- 브라우저 제목 바꾸기
- 이벤트 리스너 등록하기

이런 작업을 **side effect**라고 하며, `useEffect` 안에서 처리한다.

현재 코드에도 이미 아래 effect가 있다.

```jsx
useEffect(() => {
  localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos))
}, [todos])
```

`[todos]`는 의존성 배열이다. `todos`가 바뀐 뒤에만 저장 effect가 다시 실행된다.

| 의존성 배열 | 실행 시점 |
| --- | --- |
| 없음 | 렌더링할 때마다 |
| `[]` | 처음 화면에 나타날 때 한 번 |
| `[todos]` | 처음 화면에 나타날 때와 `todos`가 바뀔 때 |

## 2. 자동 타이머 상태 만들기

`Dashboard`의 다른 state 아래에 자동 타이머의 실행 여부를 저장한다.

```jsx
const [isTimerRunning, setIsTimerRunning] = useState(false)
```

처음에는 타이머가 멈춰 있어야 하므로 `false`로 시작한다.

## 3. 타이머 effect 작성하기

`addStudyMinutes` 함수 아래에 아래 effect를 추가한다.

```jsx
useEffect(() => {
  if (!isTimerRunning) {
    return
  }

  const timerId = window.setInterval(() => {
    setStudyMinutes((prevMinutes) => prevMinutes + 1)
  }, 60_000)

  return () => {
    window.clearInterval(timerId)
  }
}, [isTimerRunning])
```

`60_000`은 60,000밀리초, 즉 1분이다. 타이머의 콜백에서는 이전 값을 기준으로 증가시키므로 함수형 업데이트를 사용한다.

```jsx
setStudyMinutes((prevMinutes) => prevMinutes + 1)
```

## 4. cleanup이 필요한 이유

`setInterval()`은 한 번 시작하면 직접 멈추기 전까지 계속 실행된다. 실행 중인 타이머를 정리하지 않으면 버튼을 여러 번 눌렀을 때 타이머가 중복될 수 있다.

effect에서 함수를 `return`하면 React가 아래 시점에 그 함수를 실행한다.

```text
isTimerRunning 값이 바뀌기 직전
컴포넌트가 화면에서 사라질 때
```

```jsx
return () => {
  window.clearInterval(timerId)
}
```

이것이 cleanup이다. `isTimerRunning`이 `true`에서 `false`로 바뀌면 기존 interval이 정리되고, 새 effect는 `if`에서 끝난다.

## 5. 시작·일시 정지 버튼 추가하기

공부 시간 카드에서 기존 `30분 추가` 버튼 위에 아래 JSX를 추가한다.

```jsx
<p>{isTimerRunning ? '자동 기록 중' : '자동 기록이 멈춰 있습니다.'}</p>

<button
  type="button"
  onClick={() => setIsTimerRunning((prevRunning) => !prevRunning)}
>
  {isTimerRunning ? '일시 정지' : '자동 타이머 시작'}
</button>
```

버튼 하나가 현재 state에 따라 두 역할을 한다.

```text
false
  → 자동 타이머 시작 클릭
  → true
  → interval 생성

true
  → 일시 정지 클릭
  → false
  → cleanup으로 기존 interval 제거
```

## 6. 기존 localStorage effect와 함께 동작하는 이유

자동 타이머는 `setStudyMinutes`로 기존 공부 시간 state를 변경한다. 이미 작성한 아래 effect가 `studyMinutes` 변경을 감지해 저장한다.

```jsx
useEffect(() => {
  localStorage.setItem(STUDY_MINUTES, studyMinutes.toString())
}, [studyMinutes])
```

따라서 타이머용 저장 코드를 따로 만들 필요가 없다. 한 state를 바꾸는 곳은 여러 개일 수 있지만, 저장 책임은 하나의 effect가 맡는 구조다.

## 전체 핵심 코드

```jsx
const [studyMinutes, setStudyMinutes] = useState(getSavedStudyMinutes)
const [isTimerRunning, setIsTimerRunning] = useState(false)

useEffect(() => {
  if (!isTimerRunning) {
    return
  }

  const timerId = window.setInterval(() => {
    setStudyMinutes((prevMinutes) => prevMinutes + 1)
  }, 60_000)

  return () => {
    window.clearInterval(timerId)
  }
}, [isTimerRunning])
```

```jsx
<p>{isTimerRunning ? '자동 기록 중' : '자동 기록이 멈춰 있습니다.'}</p>

<button
  type="button"
  onClick={() => setIsTimerRunning((prevRunning) => !prevRunning)}
>
  {isTimerRunning ? '일시 정지' : '자동 타이머 시작'}
</button>
```

## 확인 기준

아래를 모두 확인한다.

1. 처음 화면에서는 `자동 기록이 멈춰 있습니다.`가 보인다.
2. `자동 타이머 시작`을 누르면 문구와 버튼이 `자동 기록 중`, `일시 정지`로 바뀐다.
3. 1분 뒤 공부 시간이 1분 증가한다.
4. 증가한 공부 시간이 새로고침 뒤에도 유지된다.
5. `일시 정지`를 누른 뒤 1분 이상 기다려도 공부 시간이 더 이상 증가하지 않는다.
6. 시작과 일시 정지를 여러 번 반복해도 1분에 정확히 1분만 증가한다.
7. 기존 `30분 추가`, `5분 추가`, `초기화` 버튼이 계속 정상 동작한다.

마지막으로 아래 명령을 실행한다.

```shell
npm run lint
npm run build
```

## 직접 해볼 것

필수 실습을 마친 뒤 하나를 선택해 본다.

- 타이머가 실행 중일 때 브라우저 탭 제목을 `공부 중 · 30분`처럼 바꾸고, cleanup에서 기본 제목으로 되돌리기
- 1분을 기다리지 않고 확인할 수 있도록 개발 중에만 interval 시간을 `1_000`으로 잠시 바꾼 뒤, 확인 후 반드시 `60_000`으로 되돌리기
- 타이머가 실행 중인 동안 시작 버튼 대신 `일시 정지`만 보이도록 버튼을 두 개로 분리하기

다음 단계부터는 `useEffect`를 API 요청에도 활용한다. 지금은 “어떤 state가 바뀔 때, 어떤 브라우저 작업이 필요한가?”를 먼저 생각하는 습관을 만든다.
