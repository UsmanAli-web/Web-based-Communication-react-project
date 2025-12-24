import { useState, useEffect } from 'react';
import axios from 'axios';

export default function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [stats, setStats] = useState({ totalUsers: 0, onlineUsers: 0 });
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const [usersRes, statsRes] = await Promise.all([
                axios.get('/api/admin/users'),
                axios.get('/api/admin/stats')
            ]);
            setUsers(usersRes.data);
            setStats(statsRes.data);
            setLoading(false);
        } catch (err) {
            console.error('Failed to fetch admin data', err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleBan = async (id, isBanned) => {
        try {
            const endpoint = isBanned ? `/api/admin/users/${id}/unban` : `/api/admin/users/${id}/ban`;
            await axios.put(endpoint);
            fetchData(); // Refresh list
        } catch (err) {
            console.error('Action failed', err);
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this user?')) return;
        try {
            await axios.delete(`/api/admin/users/${id}`);
            fetchData();
        } catch (err) {
            console.error('Delete failed', err);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Admin Dashboard</h2>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                <div className="glass-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Total Users</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>{stats.totalUsers}</p>
                </div>
                <div className="glass-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Online Users</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>{stats.onlineUsers}</p>
                </div>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem', overflowX: 'auto' }}>
                <h3 style={{ marginBottom: '1.5rem' }}>User Management</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border)', textAlign: 'left' }}>
                            <th style={{ padding: '1rem' }}>User</th>
                            <th style={{ padding: '1rem' }}>Role</th>
                            <th style={{ padding: '1rem' }}>Status</th>
                            <th style={{ padding: '1rem' }}>Joined</th>
                            <th style={{ padding: '1rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(user => (
                            <tr key={user.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                <td style={{ padding: '1rem' }}>
                                    <div>{user.name}</div>
                                    <small style={{ color: 'var(--text-muted)' }}>@{user.username}</small>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{
                                        padding: '0.25rem 0.5rem',
                                        borderRadius: '4px',
                                        background: user.role === 'admin' ? 'rgba(99, 102, 241, 0.2)' : 'rgba(148, 163, 184, 0.2)',
                                        color: user.role === 'admin' ? 'var(--primary)' : 'var(--text-muted)',
                                        fontSize: '0.8rem'
                                    }}>
                                        {user.role}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    <span style={{ color: user.is_banned ? 'var(--danger)' : 'var(--success)' }}>
                                        {user.is_banned ? 'Banned' : 'Active'}
                                    </span>
                                </td>
                                <td style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                                    {new Date(user.created_at).toLocaleDateString()}
                                </td>
                                <td style={{ padding: '1rem' }}>
                                    {user.role !== 'admin' && (
                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                            <button
                                                onClick={() => handleBan(user.id, user.is_banned)}
                                                className="btn"
                                                style={{
                                                    padding: '0.4rem 0.8rem',
                                                    fontSize: '0.8rem',
                                                    background: user.is_banned ? 'var(--success)' : 'var(--danger)',
                                                    color: 'white'
                                                }}
                                            >
                                                {user.is_banned ? 'Unban' : 'Ban'}
                                            </button>
                                            <button
                                                onClick={() => handleDelete(user.id)}
                                                className="btn"
                                                style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', border: '1px solid var(--danger)', color: 'var(--danger)' }}
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
