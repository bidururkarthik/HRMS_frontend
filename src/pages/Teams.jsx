import { useState, useEffect } from 'react';
import api from '../api/axios';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2 } from 'lucide-react';

const Teams = () => {
    const [teams, setTeams] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [selectedTeam, setSelectedTeam] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '' });

    useEffect(() => {
        fetchTeams();
    }, []);

    const fetchTeams = async () => {
        const res = await api.get('/teams');
        setTeams(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedTeam) {
                await api.put(`/teams/${selectedTeam.id}`, formData);
            } else {
                await api.post('/teams', formData);
            }
            setShowForm(false);
            setSelectedTeam(null);
            setFormData({ name: '', description: '' });
            fetchTeams();
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`/teams/${id}`);
            fetchTeams();
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Teams</h1>
                <button
                    className="btn btn-primary flex items-center gap-2"
                    onClick={() => { setSelectedTeam(null); setFormData({ name: '', description: '' }); setShowForm(true); }}
                >
                    <Plus size={18} /> Add Team
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teams.map((team) => (
                    <motion.div
                        key={team.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-semibold text-slate-800">{team.name}</h3>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => { setSelectedTeam(team); setFormData(team); setShowForm(true); }} className="text-slate-400 hover:text-purple-600 transition-colors"><Edit2 size={16} /></button>
                                <button onClick={() => handleDelete(team.id)} className="text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                            </div>
                        </div>

                        <p className="text-slate-600 mb-4">{team.description}</p>

                        <div className="pt-4 border-t border-slate-100">
                            <p className="text-sm text-slate-500">Members: <span className="font-semibold text-slate-800">{team.Employees ? team.Employees.length : 0}</span></p>
                        </div>
                    </motion.div>
                ))}
            </div>

            {showForm && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg">
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">{selectedTeam ? 'Edit Team' : 'Add Team'}</h2>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input className="input-field" placeholder="Team Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                            <textarea className="input-field" placeholder="Description" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} rows={4} style={{ resize: 'none' }} />

                            <div className="flex gap-4 mt-6">
                                <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary flex-1">Cancel</button>
                                <button type="submit" className="btn btn-primary flex-1">Save</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Teams;
