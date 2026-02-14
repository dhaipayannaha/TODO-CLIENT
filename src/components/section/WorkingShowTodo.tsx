import { useTodos } from "@/Store/TodosContext";
import type { Todo } from "@/Types/types";
import { Input } from "../ui/input";
import NotFound from "./NotFound";
import man from '@/images/man.png'
import woman from '@/images/woman.png'
import { Link } from "react-router";
import LoaderinWorking from "../ui/LoaderinWorking";

const WorkingShowTodo = () => {
    const { date, todos, loading, search, handleMove, handlePoint, job, project } = useTodos();
    const filterData: Todo[] = todos.filter(todo =>
        todo.working === true &&
        todo.deleted !== true &&
        (todo.name || "").toLowerCase().includes(search.trim().toLowerCase()) &&
        todo.date.includes(date) &&
        todo.workPosition.includes(job) &&
        todo.projectName.includes(project)
    );



    if (loading) {
        return <div className="text-black text-center p-4"><LoaderinWorking></LoaderinWorking></div>
    }

    return (
        <div>
            {
                filterData.length === 0 ? (<NotFound></NotFound>) : (
                    <ul className="bg-[#52527a] p-2 rounded">
                        {
                            filterData.map((todo) => {
                                return <li key={todo._id} className="flex gap-2 my-3 justify-center">
                                    <form action="">
                                        <div className="flex gap-2">

                                            <img className="w-10 h-10 border-1 border-white rounded" src={todo.gender === 'Male' ? man : woman} alt="" />

                                            <Input className="w-40 h-10 mr-3 pl-4 bg-[#e0e0eb] text-[#023047]" type="text" name="" id="" value={todo.name} disabled />

                                            <h2 className="bg-[#f0f0f5] rounded pt-2 px-5 mr-1 text-[#023047]">{todo.point}</h2>

                                            <Input className="w-40 h-10 mr-3 pl-4 bg-[#e0e0eb] text-[#023047]" type="text" name="" id="" value={todo.JobId} disabled />
                                            <Input className="w-40 h-10 mr-3 pl-4 bg-[#e0e0eb] text-[#023047]" type="text" name="" id="" value={todo.workPosition} disabled />
                                            <Input className="w-40 h-10 mr-3 pl-4 bg-[#e0e0eb] text-[#023047]" type="text" name="" id="" value={todo.projectName} disabled />


                                            <button className="bg-[#f8931f] text-[#023047] px-3 rounded font-semibold hover:bg-[#df7a07]" type="button" onClick={() => handleMove(todo._id)}>Move</button>
                                            <button
                                                className={`px-3 rounded font-semibold text-[#023047] ${todo.achivement ? 'bg-gray-400 text-gray-600 cursor-not-allowed' : 'bg-[#ff75a1] hover:bg-[#ff5c8d]'}`}
                                                type="button"
                                                onClick={() => handlePoint(todo._id)}
                                                disabled={todo.achivement}
                                            >
                                                Achivement
                                            </button>

                                            {
                                                !todo.editing && (
                                                    <Link to={`/users/${todo._id}`} className="bg-[#ffb703] text-[#023047] px-3 pt-2 rounded font-semibold hover:bg-[#e6a400]" type="button">Details</Link>
                                                )
                                            }



                                        </div>

                                    </form>
                                </li>
                            })
                        }
                    </ul>
                )
            }
        </div>
    );
};
export default WorkingShowTodo;