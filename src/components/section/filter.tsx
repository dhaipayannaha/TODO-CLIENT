import { useTodos } from "@/Store/TodosContext";

const Filter = () => {
    const { todos, toggleTodoAsCompleteAll, handleMoveAll, handleDeleteAll, handleEditAll } = useTodos();
    const targetTodos = todos.filter(todo => !todo.working);
    const allCompleted = targetTodos.length > 0 && targetTodos.every(todo => todo.completed);

    return (
        <div>
            <div className="bg-[#8ecae6] my-3 rounded pl-3">
                <input
                    className="mr-3"
                    type="checkbox"
                    checked={allCompleted}
                    onChange={() => toggleTodoAsCompleteAll()}
                />

                <button className="my-2 bg-[#98cee7] px-3 py-2 rounded  font-semibold hover:bg-[#eaf5fa] hover:text-[#023047] border-2 border-[#eaf5fa]" type="button" onClick={() => handleMoveAll()}>All Move</button>
                <button className="my-2 bg-[#98cee7] px-3 py-2 rounded mx-1 font-semibold hover:bg-[#eaf5fa] hover:text-[#023047] border-2 border-[#eaf5fa]" type="button" onClick={() => handleDeleteAll()}>All Delete</button>
                <button className="my-2 bg-[#98cee7] px-3 py-2 rounded mr-2 font-semibold hover:bg-[#eaf5fa] hover:text-[#023047] border-2 border-[#eaf5fa]" type="button" onClick={() => handleEditAll()}>All Edit</button>
            </div>
        </div>
    );
};

export default Filter;