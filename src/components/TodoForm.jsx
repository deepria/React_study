function TodoForm({todoText, onTodoTextChange, onSubmit}) {
    return (
        <form onSubmit={onSubmit}>
            <input
                type={"text"}
                value={todoText}
                onChange={(event) => onTodoTextChange(event.target.value)}
                placeholder={"테스크를 입력하세요"}
            />
            {todoText && <button type={"submit"}>등록</button>}
        </form>
    )
}
export default TodoForm