import {useState} from "react";
import DashboardCard from "../components/DashboardCard.jsx";
import TodoForm from "../components/TodoForm.jsx";
import TodoList from "../components/TodoList.jsx";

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

function Dashboard() {
    const [studyMinutes, setStudyMinutes] = useState(0)
    const [todoText, setTodoText] = useState('')
    const [todos, setTodos] = useState([])

    function addStudyMinutes(m) {
        if (m === 0) {
            setStudyMinutes(0)
            return
        }
        setStudyMinutes((prevMinutes) => prevMinutes + m)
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
        <section className={"dashboard"}>
            <h2>대시보드</h2>

            <article className={"dashboard-card"}>
                <h3>오늘 공부 시간 </h3>
                <p>{studyMinutes}분</p>
                {studyMinutes >= 60 && <p>한시간 이상 공부했어요.</p>}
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

            <article className={"dashboard-card"}>
                <h3>오늘의 할 일 입력</h3>
                <TodoForm
                    todoText={todoText}
                    onTodoTextChange={setTodoText}
                    onSubmit={handleTodoSubmit}
                />
                <TodoList
                    todos={todos}
                    onToggle={handleTodoToggle}
                    onDelete={handleTodoDelete}
                />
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