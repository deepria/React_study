import TodoItem from "./TodoItem.jsx";

function TodoList({todos, onToggle, onDelete, filter}) {
    if (todos.length === 0) {
        if(filter === 'all'){
            return <p>등록된 테스크가 없습니다.</p>
        }
        if(filter === 'active'){
            return <p>미완료 테스크가 없습니다.</p>
        }
        if(filter === 'completed'){
            return <p>완료된 테스크가 없습니다.</p>
        }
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