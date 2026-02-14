import { useEffect, useState } from "react";

const Loader = () => {
    const [rowCount, setRowCount] = useState(5);

    useEffect(() => {
        const count = localStorage.getItem("pendingCount");
        if (count) {
            const parsedCount = parseInt(count, 10);
            // Default to 5 if count is 0 or less, otherwise use actual count
            setRowCount(parsedCount > 0 ? parsedCount : 5);
        }
    }, []);

    return (
        <div className="p-2 rounded mb-3">
            {Array.from({ length: rowCount }).map((_, i) => (
                <div key={i} className="flex gap-2 my-4 ml-4 items-center">
                    <div className="skeleton h-5 w-5 rounded"></div> 
                    <div className="skeleton w-10 h-10 rounded"></div> 
                    <div className="skeleton h-10 w-45 rounded"></div> 
                    <div className="skeleton h-10 w-16 rounded"></div> 
                    <div className="skeleton h-10 w-45 rounded"></div> 
                    <div className="skeleton h-10 w-45 rounded"></div> 
                    <div className="skeleton h-10 w-45 rounded"></div> 
                    <div className="skeleton h-10 w-24 rounded ml-2"></div> 
                    <div className="skeleton h-10 w-24 rounded ml-2"></div> 
                    <div className="skeleton h-10 w-24 rounded ml-2"></div> 
                </div>
            ))}
        </div>
    );
};

export default Loader;