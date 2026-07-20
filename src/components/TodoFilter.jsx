function TodoFilter({todos, setFilter, filter}) {
    return (
        <div className={"todo-filters"}>
            <button type={"button"}
                    className={filter === 'all' ? 'selected' : ''}
                    onClick={() => setFilter('all')}>
                전체({todos.length})
            </button>
            <button type={"button"}
                    className={filter === 'active' ? 'selected' : ''}
                    onClick={() => setFilter('active')}>
                미완료({todos.filter((todo) => !todo.completed).length})
            </button>
            <button type={"button"}
                    className={filter === 'completed' ? 'selected' : ''}
                    onClick={() => setFilter('completed')}>
                완료({todos.filter((todo) => todo.completed).length})
            </button>
        </div>
    )
}

export default TodoFilter