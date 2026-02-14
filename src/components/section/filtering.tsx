import { useTodos } from "@/Store/TodosContext";




const Filtering = () => {
    const { todos, search, setSearch, date, setDate, job, setJob, project, setProject } = useTodos();
    const allWorkPositions = [...new Set(todos.map(todo => todo.workPosition))];
    const allProjectNames = [...new Set(todos.map(todo => todo.projectName))];

    return (
        <div className="bg-[#fb8500] my-3 rounded px-3 flex items-center gap-3">
            {/* Name Search */}
            <input
                type="text"
                className="rounded px-1 py-2 bg-[#fff3e6] text-[#023047]"
                placeholder="Search by name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* Job/Position Search */}
            <select
                className="flex rounded p-2 bg-[#919ebc] text-[#023047]"
                value={job}
                onChange={(e) => setJob(e.target.value)}
            >
                <option value="">All Jobs</option>
                {
                    allWorkPositions.map((workPosition, index) => (
                        <option key={index} value={workPosition}>{workPosition}</option>
                    ))
                }
            </select>

            {/* Date Search */}
            <input
                type="date"
                className="rounded px-3 py-2 bg-[#fff3e6] text-[#023047] accent-black"
                value={date}
                onChange={(e) => setDate(e.target.value)}
            />

            {/* Project Search */}
            <select
                className="flex rounded p-2 pr-10 bg-[#919ebc]"
                value={project}
                onChange={(e) => setProject(e.target.value)}
            >
                <option value="">All Projects</option>
                {
                    allProjectNames.map((projectName, index) => (
                        <option key={index} value={projectName}>{projectName}</option>
                    ))
                }
            </select>
        </div>
    );
};

export default Filtering;