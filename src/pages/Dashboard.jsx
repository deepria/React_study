import {useState, useEffect} from "react";
import DashboardCard from "../components/DashboardCard.jsx";
import TodoForm from "../components/TodoForm.jsx";
import TodoList from "../components/TodoList.jsx";
import TodoFilter from "../components/TodoFilter.jsx";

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
        description: '이력'
    }
]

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

const STUDY_MINUTES = 'my-study-minutes'

function getSavedStudyMinutes() {
    const savedStudyMinutes = parseInt(localStorage.getItem(STUDY_MINUTES))
    return savedStudyMinutes ? savedStudyMinutes : 0
}

function Dashboard() {
    const [studyMinutes, setStudyMinutes] = useState(getSavedStudyMinutes)
    const [todoText, setTodoText] = useState('')
    const [todos, setTodos] = useState(getSavedTodos)
    const [filter, setFilter] = useState('all')
    const [isTimerRunning, setIsTimerRunning] = useState(false)

    function addStudyMinutes(m) {
        if (m === 0) {
            setStudyMinutes(0)
            return
        }
        setStudyMinutes((prevMinutes) => prevMinutes + m)
    }

    useEffect(() => {
        if (!isTimerRunning) {
            document.title = '리액트 스터디'
            return
        }
        const timerId = window.setInterval(() => {
            setStudyMinutes((prevMinutes) => prevMinutes + 1)
        }, 60_000)

        return () => {
            window.clearInterval(timerId)
        }
    }, [isTimerRunning])

    useEffect(() => {
        localStorage.setItem(STUDY_MINUTES, studyMinutes.toString())
        document.title = isTimerRunning ? `공부중 - ${studyMinutes}분` : '리액트 스터디'
    }, [isTimerRunning, studyMinutes])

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

    useEffect(() => {
        localStorage.setItem(TODOS_STORAGE_KEY, JSON.stringify(todos))
    }, [todos])

    function removeTodos() {
        localStorage.removeItem(TODOS_STORAGE_KEY)
        setTodos([])
    }

    const visibleTodos = todos.filter((todo) => {
        if (filter === 'active') {
            return !todo.completed
        }

        if (filter === 'completed') {
            return todo.completed
        }
        return true
    })

    return (
        <section className={"dashboard"}>
            <h2>대시보드</h2>
            <article className={"dashboard-card"}>
                <h3>TODO</h3>
                <button type={'button'}
                        onClick={() => removeTodos()}
                >
                    초기화
                </button>
                <TodoForm
                    todoText={todoText}
                    onTodoTextChange={setTodoText}
                    onSubmit={handleTodoSubmit}
                />
                <TodoFilter
                    todos={todos}
                    setFilter={setFilter}
                    filter={filter}
                />
                <TodoList
                    todos={visibleTodos}
                    onToggle={handleTodoToggle}
                    onDelete={handleTodoDelete}
                    filter={filter}
                />
            </article>
            <article className={"dashboard-card"}>
                <h3>오늘 공부 시간 </h3>
                <p>{studyMinutes}분</p>
                {studyMinutes >= 60 && <p>한시간 이상 공부했어요.</p>}
                <p>{isTimerRunning ? '자동 기록 중' : '자동 기록 정지'}</p>
                <button
                    type={"button"}
                    onClick={() => setIsTimerRunning((prevRunning) => !prevRunning)}
                >
                    {isTimerRunning ? '일시 정지' : '자동 타이머 시작'}
                </button>
                <button onClick={() => (addStudyMinutes(30))}>
                    30분 추가
                </button>
                <button onClick={() => addStudyMinutes(5)}>
                    5분 추가
                </button>
                <button onClick={() => addStudyMinutes(0)}>
                    초기화
                </button>
            </article>
            {dashboardCards.map((card) => {
                    return <DashboardCard
                        key={card.label}
                        {...card}
                    />
                }
            )}
        </section>
    )
}

export default Dashboard