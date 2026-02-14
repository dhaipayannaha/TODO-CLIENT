import Footer from "@/Shared/Footer";
import Navbar from "@/Shared/Navbar";
import { Outlet } from 'react-router';


const RootLayouts = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default RootLayouts;