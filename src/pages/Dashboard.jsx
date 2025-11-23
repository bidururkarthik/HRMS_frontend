import { useAuth } from '../context/AuthContext';
import { motion } from 'framer-motion';

const Dashboard = () => {
    const { user } = useAuth();

    return (
        <div className="max-w-7xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <h1 className="text-3xl font-bold text-slate-800 mb-8">Dashboard</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <h3 className="text-slate-500 mb-2 font-medium">Welcome</h3>
                        <p className="text-2xl font-bold text-slate-800">{user?.username}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                        <h3 className="text-slate-500 mb-2 font-medium">Organization</h3>
                        <p className="text-2xl font-bold text-slate-800">{user?.orgName}</p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Dashboard;
