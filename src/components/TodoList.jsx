import TodoItem from "./TodoItem.jsx";

function TodoList({todos, onToggle, onDelete}) {
    if (todos.length === 0) {
        return <p>등록된 할 일이 없습니다.</p>
    }

    return (
        <>
            <span>전체 : {todos.length} 건 중 미완료 {todos.filter((todo) => !todo.completed).length} 건 </span>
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
        </>
    )
}

export default TodoList