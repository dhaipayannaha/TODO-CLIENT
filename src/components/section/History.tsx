import man from '@/images/man.png'
import woman from '@/images/woman.png'
import { useTodos } from "@/Store/TodosContext";
import { Link } from 'react-router';

const History = () => {
    const { todos, search, handleDelete, handleRestore } = useTodos();
    const filteredTodos = todos.filter(todo => (todo.name || "").toLowerCase().includes(search.trim().toLowerCase()));

    return (
        <div>
            <section className="bg-[#52527a] p-2 rounded mb-3">
                {/* Column Headers */}
                <div className="flex gap-2 mb-1 border-b border-white/30">
                    <div className="w-10 h-10"></div> {/* Spacer for image */}
                    <p className="w-40 text-center font-bold text-white">Name</p>
                    <p className="w-15 text-center font-bold text-white mr-2">Point</p>
                    <p className="w-40 text-center font-bold text-white mr-2">Date</p>
                    <p className="w-40 text-center font-bold text-white mr-2">Work Position</p>
                    <p className="w-40 text-center font-bold text-white mr-2">Project Name</p>
                    <p className="w-40 text-center font-bold text-white mr-2">Job ID</p>
                </div>

                <ul>
                    {filteredTodos.map((item: any) => (
                        <li className={`flex gap-2 my-4 p-2 ${item.deleted ? 'border-1 border-red-500 rounded' : `${item.working ? 'border-1 border-green-500 rounded' : 'border-1 border-yellow-500 rounded'}`}`} key={item._id}>
                            <img className="w-10 h-10 border-1 border-white rounded" src={item.gender === 'Male' ? man : woman} alt="" />
                            <p className="bg-white w-40 text-center pt-2 rounded mr-2 text-[#023047] bg-[#e6f6fe]">{item.name}</p>
                            <p className="bg-white w-15 text-center pt-2 rounded mr-2 text-[#023047] bg-[#e6f6fe]">{item.point}</p>
                            <p className="bg-white w-40 text-center pt-2 rounded mr-2 text-[#023047] bg-[#e6f6fe]">{item.date}</p>
                            <p className="bg-white w-40 text-center pt-2 rounded mr-2 text-[#023047] bg-[#e6f6fe]">{item.workPosition}</p>
                            <p className="bg-white w-40 text-center pt-2 rounded mr-2 text-[#023047] bg-[#e6f6fe]">{item.projectName}</p>
                            <p className="bg-white w-40 text-center pt-2 rounded mr-2 text-[#023047] bg-[#e6f6fe]">{item.JobId}</p>

                            {
                                item.deleted ? (
                                    <button className="bg-[#e24014] px-3 rounded font-semibold hover:bg-[#c42f0f]" type="button" onClick={() => handleDelete(item._id)}>Delete</button>
                                ) : ''

                            }

                            {
                                item.deleted ? (
                                    <button className="bg-[#e24014] px-3 rounded font-semibold hover:bg-[#c42f0f]" type="button" onClick={() => handleRestore(item._id)}>Restore</button>
                                ) : ''
                            }   
                            {
                                item.deleted ? (
                                     <Link to={`/users/${item._id}`} className="bg-[#ffb703] px-3 pt-2 rounded font-semibold hover:bg-[#e6a400]" type="button">Details</Link>
                                ) : ''
                            }   

                        </li>
                    ))}
                </ul>
            </section>
        </div>
    );
};

export default History;