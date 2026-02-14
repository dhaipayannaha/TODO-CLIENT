import { useTodos } from "@/Store/TodosContext";
import type { Todo } from "@/Types/types";
import { Input } from "../ui/input";
// import { use } from "react";
import Loader from '@/components/ui/Loader'

import man from '@/images/man.png'
import woman from '@/images/woman.png'
import NotFound from "./NotFound";
import { Link } from "react-router";


const ShowTodo = () => {
    const { date, todos, loading, search, toggleTodoAsComplete, handleMove, handleEditActive, handleSaveTodo, handleRemove, job, project } = useTodos();
    const filterData: Todo[] = todos.filter(todo =>
        todo.working !== true &&
        todo.deleted !== true &&
        (todo.name || "").toLowerCase().includes(search.trim().toLowerCase()) &&
        todo.date.includes(date) &&
        todo.workPosition.includes(job) &&
        todo.projectName.includes(project)
    );
    const access: string = 'notWorking';
    const allProjectNames = [...new Set(todos.map(todo => todo.projectName))]
    const allWorkPositions = [...new Set(todos.map(todo => todo.workPosition))]

    const onSave = (e: React.FormEvent<HTMLFormElement>, id: string) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const currentTodo = todos.find(t => t._id === id);

        const data = {
            name: (formData.get('name') as string) || currentTodo?.name || '',
            workPosition: (formData.get('workPosition') as string) || currentTodo?.workPosition || '',
            projectName: (formData.get('projectName') as string) || currentTodo?.projectName || '',
        }
        handleSaveTodo(id, data);
    }



    if (loading) {
        return <Loader></Loader>
    }

    return (
        <div>
            {
                filterData.length === 0 ? (<NotFound></NotFound>) : (
                    <ul className="bg-[#52527a] p-2 rounded mb-3">
                        {
                            filterData.map((todo) => {
                                return <li key={todo._id} className="flex gap-2 my-4">
                                    <form key={todo.editing ? 'edit' : 'view'} onSubmit={(e) => onSave(e, todo._id)}>
                                        <div className="flex gap-2 ml-2">
                                            <input
                                                className="mr-2 bg-[#e6f6fe] text-[#023047]"
                                                type="checkbox"
                                                id={todo._id}
                                                checked={todo.completed}
                                                onChange={() => toggleTodoAsComplete(todo._id)}
                                            />
                                            <img className="w-10 h-10 border-1 border-white rounded" src={todo.gender === 'Male' ? man : woman} alt="" />

                                            <Input className={`w-45 h-10 mr-1 pl-4 rounded text-[#023047] ${todo.editing ? 'border-3 border-[#859d3b] bg-[#f5f8ed]' : 'bg-[#e0e0eb]'}`} type="text" name="name" defaultValue={todo.name} disabled={!todo.editing} />


                                            <h2 className="bg-[#f0f0f5] rounded pt-2 px-5 mr-1 text-[#023047]">{todo.point}</h2>

                                            <input className={`w-45 h-10 mr-1 pl-4 rounded bg-[#e0e0eb] text-[#023047]`} type="text" name="" id="" value={todo.date} disabled />

                                            <select className={`w-45 h-10 mr-1 pl-4 rounded text-[#023047] ${todo.editing ? 'border-3 border-[#859d3b] bg-[#f5f8ed]' : 'bg-[#e0e0eb]'}`} name="workPosition" defaultValue={todo.workPosition} disabled={!todo.editing}>
                                                <option value="" disabled>Select a job</option>
                                                {
                                                    allWorkPositions.map((workPosition, index) => (
                                                        <option className="text-[#023047]" key={index} value={workPosition}>{workPosition}</option>
                                                    ))
                                                }
                                            </select>

                                            <select className={`w-45 h-10 mr-1 pl-4 rounded text-[#023047] ${todo.editing ? 'border-3 border-[#859d3b] bg-[#f5f8ed]' : 'bg-[#e0e0eb]'}`} name="projectName" defaultValue={todo.projectName} disabled={!todo.editing}>
                                                {
                                                    allProjectNames.map((projectName, index) => (
                                                        <option key={index} value={projectName}>{projectName}</option>
                                                    ))
                                                }
                                            </select>

                                            {/* <Button type="button" onClick={() => handleMove(todo._id, access)}>Move</Button> */}
                                            {
                                                !todo.editing && (
                                                    <Link to={`/users/${todo._id}`} className="bg-[#ffb703] text-[#023047] px-3 pt-2 rounded font-semibold hover:bg-[#e6a400]" type="button">Details</Link>
                                                )
                                            }
                                            {
                                                todo.editing && (
                                                    <button className="bg-[#78a9ba] text-[#023047] px-3 rounded font-semibold hover:bg-[#5794a8]" type="submit">Save</button>
                                                )
                                            }
                                            {
                                                !todo.editing && (
                                                    <button onClick={() => handleEditActive(todo._id)} className="bg-[#859d3b] text-black px-3 rounded font-semibold hover:bg-[#6d8131]" type="button">Edit</button>
                                                )
                                            }


                                            {
                                                !todo.completed && !todo.editing && (
                                                    <button className="bg-[#f8931f] text-[#023047] px-3 rounded font-semibold hover:bg-[#df7a07]" type="button" onClick={() => handleMove(todo._id, access)}>Move</button>
                                                )
                                            }



                                            {
                                                todo.completed && !todo.editing && (
                                                    <button className="bg-[#e24014] text-[#023047] px-3 rounded font-semibold hover:bg-[#c42f0f]" type="button" onClick={() => handleRemove(todo._id)}>Remove</button>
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
export default ShowTodo;