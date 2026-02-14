import { useState, type FormEvent } from "react";
import { useTodos } from "@/Store/TodosContext";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import Swal from "sweetalert2";





const AddToDo = () => {

    const [todo, setTodos] = useState({
        name: "",
        date: "",
        point: 0,
        workPosition: "",
        gender: '',
        projectName: "",
        JobId: ""
    })

    const { handleAddToDo } = useTodos();

    const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!todo.name || !todo.date || !todo.workPosition || !todo.gender || !todo.projectName || !todo.JobId) {
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: "Please fill in all fields"
            });
            return;
        }

        handleAddToDo({
            name: todo.name,
            date: todo.date,
            point: todo.point,
            workPosition: todo.workPosition,
            gender: todo.gender,
            projectName: todo.projectName,
            JobId: todo.JobId
        });

        setTodos({
            name: "",
            date: '',
            point: 0,
            workPosition: "",
            gender: "",
            projectName: "",
            JobId: ""
        })

    }





    return (
        <div className="bg-[#023047] p-3 rounded">
            <form className="flex gap-2" onSubmit={handleFormSubmit}>
                <Input
                    className="rounded pl-2 bg-[#e6f6fe] text-black font-semibold"
                    type="text"
                    placeholder="Name"
                    value={todo.name}
                    onChange={(e) => setTodos({ ...todo, name: e.target.value })}
                />

                <select name="workPosition" value={todo.workPosition}
                    onChange={(e) => setTodos({ ...todo, workPosition: e.target.value })}
                    className="flex  rounded p-2 pr-10 bg-[#919ebc] font-semibold">
                    <option value="" disabled>Select a job</option>
                    <option value="FullStack">FullStack</option>
                    <option value="FrontEnd">FrontEnd</option>
                    <option value="BackEnd">BackEnd</option>
                </select>



                <Input
                    className="rounded pl-2 bg-[#e6f6fe] text-black font-semibold"
                    type="date"
                    placeholder="Description"
                    value={todo.date}
                    onChange={(e) => setTodos({ ...todo, date: e.target.value })}
                />
                <Input
                    className="rounded pl-2 bg-[#e6f6fe] text-black font-semibold"
                    type="text"
                    placeholder="ProjectName"
                    value={todo.projectName}
                    onChange={(e) => setTodos({ ...todo, projectName: e.target.value })}
                />
                <Input
                    className="rounded pl-2 w-[190px] bg-[#e6f6fe] text-black font-semibold"
                    type="text"
                    placeholder="JobId"
                    value={todo.JobId}
                    onChange={(e) => setTodos({ ...todo, JobId: e.target.value })}
                />

                <select name="gender" value={todo.gender} onChange={(e) => setTodos({ ...todo, gender: e.target.value })} className="flex rounded p-2 bg-[#919ebc] font-semibold">
                    <option value="" disabled>Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                </select>


                <Button className="bg-[#fb8500] font-bold text-2xl py-2" type="submit">+</Button>

            </form>
        </div>
    );
};

export default AddToDo;