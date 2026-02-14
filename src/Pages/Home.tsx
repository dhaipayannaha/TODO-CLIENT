import AddToDo from "@/components/section/AddToDo";
import Filter from "@/components/section/filter";
import ShowTodo from "@/components/section/ShowTodo";
import WorkingShowTodo from "@/components/section/WorkingShowTodo";
import Filtering from "@/components/section/filtering";
import { Link } from "react-router";

const Home = () => {
    return (
        <div>
            <AddToDo></AddToDo>
            <div className="flex justify-between">
                <Filter></Filter>
                <Filtering></Filtering>
                <Link  className="bg-[#fb8500] px-3 py-3 rounded my-3 text-samibold" to="/history"><span className="text-center font-semibold">History</span></Link>
            </div>
            
            <ShowTodo></ShowTodo>   
            <WorkingShowTodo></WorkingShowTodo>
        </div>
    );
};

export default Home;