import { useState, useEffect } from 'react';
import api from '../api/axios';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, UserPlus } from 'lucide-react';

const Employees = () => {
    const [employees, setEmployees] = useState([]);
    const [teams, setTeams] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [showAssignForm, setShowAssignForm] = useState(false);
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [formData, setFormData] = useState({ name: '', email: '', position: '', department: '' });
    const [assignData, setAssignData] = useState({ teamId: '' });

    useEffect(() => {
        fetchEmployees();
        fetchTeams();
    }, []);

    const fetchEmployees = async () => {
        const res = await api.get('/employees');
        setEmployees(res.data);
    };

    const fetchTeams = async () => {
        const res = await api.get('/teams');
        setTeams(res.data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedEmployee) {
                await api.put(`/employees/${selectedEmployee.id}`, formData);
            } else {
                await api.post('/employees', formData);
            }
            setShowForm(false);
            setSelectedEmployee(null);
            setFormData({ name: '', email: '', position: '', department: '' });
            fetchEmployees();
        } catch (error) {
            console.error(error);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure?')) {
            await api.delete(`/employees/${id}`);
            fetchEmployees();
        }
    };

    const handleAssign = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/employees/${selectedEmployee.id}/assign`, assignData);
            setShowAssignForm(false);
            setSelectedEmployee(null);
            setAssignData({ teamId: '' });
            fetchEmployees();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-slate-800">Employees</h1>
                <button
                    className="btn btn-primary flex items-center gap-2"
                    onClick={() => { setSelectedEmployee(null); setFormData({ name: '', email: '', position: '', department: '' }); setShowForm(true); }}
                >
                    <Plus size={18} /> Add Employee
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {employees.map((emp) => (
                    <motion.div
                        key={emp.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-semibold text-slate-800">{emp.name}</h3>
                                <p className="text-sm text-slate-500">{emp.position}</p>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => { setSelectedEmployee(emp); setFormData(emp); setShowForm(true); }} className="text-slate-400 hover:text-purple-600 transition-colors"><Edit2 size={16} /></button>
                                <button onClick={() => handleDelete(emp.id)} className="text-slate-400 hover:text-red-500 transition-colors"><Trash2 size={16} /></button>
                            </div>
                        </div>

                        <div className="space-y-1 mb-4">
                            <p className="text-sm text-slate-600">{emp.email}</p>
                            <p className="text-sm text-slate-600">{emp.department}</p>
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                            <p className="text-xs text-slate-400 mb-2 uppercase font-semibold tracking-wider">Teams</p>
                            <div className="flex flex-wrap gap-2">
                                {emp.Teams && emp.Teams.map(t => (
                                    <span key={t.id} className="text-xs bg-purple-50 text-purple-700 px-2 py-1 rounded-full border border-purple-100">
                                        {t.name}
                                    </span>
                                ))}
                                <button
                                    onClick={() => { setSelectedEmployee(emp); setShowAssignForm(true); }}
                                    className="text-xs border border-dashed border-slate-300 text-slate-500 px-2 py-1 rounded-full hover:border-purple-300 hover:text-purple-600 transition-colors"
                                >
                                    + Assign
                                </button>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {(showForm || showAssignForm) && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4">
                    <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-lg">
                        <h2 className="text-2xl font-bold text-slate-800 mb-6">{showAssignForm ? 'Assign Team' : (selectedEmployee ? 'Edit Employee' : 'Add Employee')}</h2>

                        {showAssignForm ? (
                            <form onSubmit={handleAssign} className="space-y-4">
                                <select
                                    className="input-field"
                                    value={assignData.teamId}
                                    onChange={(e) => setAssignData({ ...assignData, teamId: e.target.value })}
                                    required
                                >
                                    <option value="">Select Team</option>
                                    {teams.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                                </select>
                                <div className="flex gap-4 mt-6">
                                    <button type="button" onClick={() => setShowAssignForm(false)} className="btn btn-secondary flex-1">Cancel</button>
                                    <button type="submit" className="btn btn-primary flex-1">Assign</button>
                                </div>
                            </form>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <input className="input-field" placeholder="Name" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required />
                                <input className="input-field" placeholder="Email" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} required />
                                <input className="input-field" placeholder="Position" value={formData.position} onChange={e => setFormData({ ...formData, position: e.target.value })} required />
                                <input className="input-field" placeholder="Department" value={formData.department} onChange={e => setFormData({ ...formData, department: e.target.value })} />

                                <div className="flex gap-4 mt-6">
                                    <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary flex-1">Cancel</button>
                                    <button type="submit" className="btn btn-primary flex-1">Save</button>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Employees;
