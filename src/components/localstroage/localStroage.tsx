import { useEffect, useState } from "react";
import type { Todo } from "@/Types/types";

const LocalStroage = () => {
    const [stats, setStats] = useState({ working: 0, pending: 0 });
    const [pendingItems, setPendingItems] = useState<Todo[]>([]);

    useEffect(() => {
        const updateStats = () => {
            const working = localStorage.getItem("workingCount") || "0";
            const pending = localStorage.getItem("pendingCount") || "0";
            const items = localStorage.getItem("pendingTodos");

            setStats({
                working: parseInt(working, 10),
                pending: parseInt(pending, 10)
            });

            if (items) {
                setPendingItems(JSON.parse(items));
            }
        };

        // Initial load
        updateStats();

        // Check for updates every 2 seconds to reflect changes from Provider
        const interval = setInterval(updateStats, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col gap-6 p-6 bg-[#023047] rounded-xl text-white shadow-2xl max-w-2xl border border-white/10">
            {/* Stats Overview */}
            <div className="flex gap-4">
                <div className="flex-1 px-4 py-3 bg-white/5 rounded-lg border-l-4 border-green-500">
                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1">LocalStorage: Working</p>
                    <p className="text-3xl font-black text-green-400">{stats.working}</p>
                </div>
                <div className="flex-1 px-4 py-3 bg-white/5 rounded-lg border-l-4 border-yellow-500">
                    <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1">LocalStorage: Pending</p>
                    <p className="text-3xl font-black text-yellow-500">{stats.pending}</p>
                </div>
            </div>

            {/* Pending Items List */}
            <div className="space-y-3">
                <h3 className="text-sm font-bold text-gray-300 border-b border-white/10 pb-2 flex justify-between items-center">
                    Pending Tasks Details
                    <span className="bg-yellow-500/20 text-yellow-500 px-2 py-0.5 rounded text-[10px] uppercase">From Cache</span>
                </h3>

                <div className="max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                    {pendingItems.length > 0 ? (
                        pendingItems.map((todo) => (
                            <div key={todo._id} className="flex items-center justify-between p-3 bg-white/5 rounded mt-2 hover:bg-white/10 transition-colors border border-white/5">
                                <div>
                                    <p className="font-bold text-sm text-[#e6f6fe]">{todo.name}</p>
                                    <p className="text-[10px] text-gray-400 italic">{todo.projectName} - {todo.workPosition}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-[10px] font-mono text-yellow-500">{todo.date}</p>
                                    <p className="text-[10px] text-gray-500">Points: {todo.point}</p>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center py-6 text-gray-500 italic text-sm">No pending tasks found in LocalStorage</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LocalStroage;