import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();

    return (
        <nav style={{
            background: 'rgba(15, 23, 42, 0.9)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--border)',
            padding: '1rem 0',
            position: 'sticky',
            top: 0,
            zIndex: 50
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary)' }}>
                    Comune
                </Link>

                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                    <Link to="/chat" style={{ fontWeight: 500 }}>Chat</Link>
                    {user?.role === 'admin' && (
                        <Link to="/admin" style={{ color: 'var(--danger)', fontWeight: 500 }}>Admin</Link>
                    )}
                    <Link to="/settings" style={{ fontWeight: 500 }}>Settings</Link>
                    <button onClick={logout} className="btn" style={{ border: '1px solid var(--border)', padding: '0.5rem 1rem' }}>
                        Logout
                    </button>
                </div>
            </div>
        </nav>
    );
}
