function TodoItem({todo, onToggle, onDelete}) {
    return (
        <li className={todo.completed ? 'todo-item completed' : 'todo-item'}>
            <label>
                <input
                    type={"checkbox"}
                    checked={todo.completed}
                    onChange={() => onToggle(todo.id)}
                />
                <span>{todo.text}</span>
            </label>

            <span> {todo.completed ? '완료' : '미완료'} </span>
            <button type={"button"} onClick={() => onDelete(todo.id)}>
                삭제
            </button>
        </li>
    )
}

export default TodoItem