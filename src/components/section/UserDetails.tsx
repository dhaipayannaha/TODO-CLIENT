import { useParams } from "react-router";
import { useTodos } from "@/Store/TodosContext";
import man from '@/images/man.png'
import woman from '@/images/woman.png'

const UserDetails = () => {
    const { id } = useParams();
    const { todos, loading } = useTodos();

    const user = todos.find(t => t._id === id);

    if (loading) {
        return <div className="p-10 text-white text-center text-2xl font-bold">Loading User Details...</div>;
    }

    if (!user) {
        return <div className="p-10 text-white text-center text-2xl font-bold italic">User not found</div>;
    }

    const formatDuration = (ms: number) => {
        if (!ms) return "0s";
        const seconds = Math.floor((ms / 1000) % 60);
        const minutes = Math.floor((ms / (1000 * 60)) % 60);
        const hours = Math.floor((ms / (1000 * 60 * 60)) % 24);
        const days = Math.floor(ms / (1000 * 60 * 60 * 24));

        const parts = [];
        if (days > 0) parts.push(`${days}d`);
        if (hours > 0) parts.push(`${hours}h`);
        if (minutes > 0) parts.push(`${minutes}m`);
        if (seconds > 0 || parts.length === 0) parts.push(`${seconds}s`);
        return parts.join(" ");
    };

    const formatDateTime = (isoString?: string) => {
        if (!isoString) return "Not recorded";
        return new Date(isoString).toLocaleString();
    };

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6 text-white">User Details & Work Log</h1>
            <div className="flex gap-10 bg-[#52527a] p-8 rounded-xl shadow-2xl text-white">
                <div className="flex flex-col items-center">
                    <img className="w-64 h-64 border-4 border-white rounded-2xl object-cover shadow-lg mb-4" src={user.gender === 'Male' ? man : woman} alt="" />
                    <span className={`px-4 py-1 rounded-full text-sm font-bold ${user.deleted ? 'bg-red-500' : user.working ? 'bg-green-500' : 'bg-yellow-500'}`}>
                        {user.deleted ? 'Currently Deleted' : user.working ? 'Currently Working' : 'Currently Pending'}
                    </span>
                </div>

                <div className="flex-1 grid grid-cols-2 gap-x-8 gap-y-4">
                    <div className="space-y-4">
                        <h2 className="text-xl font-bold border-b border-white/30 pb-2">Basic Information</h2>
                        <p className="text-lg"><span className="font-semibold text-gray-300">Name:</span> {user.name}</p>
                        <p className="text-lg"><span className="font-semibold text-gray-300">Gender:</span> {user.gender}</p>
                        <p className="text-lg"><span className="font-semibold text-gray-300">Points:</span> {user.point}</p>
                        <p className="text-lg"><span className="font-semibold text-gray-300">Job ID:</span> {user.JobId}</p>
                        <p className="text-lg"><span className="font-semibold text-gray-300">Position:</span> {user.workPosition}</p>
                        <p className="text-lg"><span className="font-semibold text-gray-300">Project:</span> {user.projectName}</p>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-xl font-bold border-b border-white/30 pb-2">Working Time Log</h2>
                        <p className="text-lg"><span className="font-semibold text-gray-300">Last Started:</span> {formatDateTime(user.workingStartTime)}</p>
                        <p className="text-lg"><span className="font-semibold text-gray-300">Last Ended:</span> {formatDateTime(user.workingEndTime)}</p>
                        <p className="text-2xl font-black mt-6 bg-white/10 p-4 rounded-lg">
                            <span className="text-sm font-normal text-gray-300 block mb-1 uppercase tracking-widest">Total Working Time</span>
                            {formatDuration(user.totalWorkingTime || 0)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Detailed Work History Table */}
            <div className="mt-10 bg-[#52527a] p-8 rounded-xl shadow-2xl text-white">
                <h2 className="text-2xl font-bold mb-6 border-b border-white/30 pb-2 text-center">Full Session History</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-white/10">
                                <th className="px-6 py-4 font-bold uppercase text-sm tracking-wider">#</th>
                                <th className="px-6 py-4 font-bold uppercase text-sm tracking-wider">Started At</th>
                                <th className="px-6 py-4 font-bold uppercase text-sm tracking-wider">Ended At</th>
                                <th className="px-6 py-4 font-bold uppercase text-sm tracking-wider">Session Duration</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {user.workHistory && user.workHistory.length > 0 ? (
                                user.workHistory.map((session: any, index: number) => (
                                    <tr key={index} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4 text-gray-300 font-mono">{index + 1}</td>
                                        <td className="px-6 py-4">{formatDateTime(session.start)}</td>
                                        <td className="px-6 py-4">
                                            {session.end ? formatDateTime(session.end) : (
                                                user.deleted ? <span className="text-red-400 font-bold italic">Deleted</span> :
                                                    <span className="text-green-400 font-bold animate-pulse italic">Active Now</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 font-mono text-sm">
                                            {session.duration ? formatDuration(session.duration) : "---"}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-6 py-10 text-center text-gray-400 italic">
                                        No working sessions recorded yet.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UserDetails;
