import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

export default function Chat() {
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState('');
    const messagesEndRef = useRef(null);
    const { user } = useAuth();
    const [loading, setLoading] = useState(true);

    const fetchMessages = async () => {
        try {
            const res = await axios.get('/api/messages');
            setMessages(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Failed to fetch messages', err);
        }
    };

    useEffect(() => {
        fetchMessages();
        const interval = setInterval(fetchMessages, 3000); // Polling every 3s
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSend = async (e) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        try {
            await axios.post('/api/messages', { content: newMessage });
            setNewMessage('');
            fetchMessages();
        } catch (err) {
            console.error('Failed to send message', err);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 100px)' }}>
            <div className="glass-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <div style={{
                    padding: '1rem',
                    borderBottom: '1px solid var(--border)',
                    background: 'rgba(30, 41, 59, 0.5)'
                }}>
                    <h2 style={{ fontSize: '1.2rem', margin: 0 }}>Community Chat</h2>
                    <small style={{ color: 'var(--text-muted)' }}>Logged in as {user.username}</small>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                    {messages.map((msg) => {
                        const isOwn = msg.username === user.username;
                        return (
                            <div key={msg.id} style={{
                                alignSelf: isOwn ? 'flex-end' : 'flex-start',
                                maxWidth: '70%',
                            }}>
                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: isOwn ? 'flex-end' : 'flex-start'
                                }}>
                                    {!isOwn && <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '2px' }}>{msg.name}</span>}
                                    <div style={{
                                        padding: '0.75rem 1rem',
                                        background: isOwn ? 'var(--primary)' : 'var(--bg-card)',
                                        borderRadius: isOwn ? '12px 12px 0 12px' : '12px 12px 12px 0',
                                        color: isOwn ? 'white' : 'var(--text-main)',
                                        fontSize: '0.95rem',
                                        lineHeight: '1.4'
                                    }}>
                                        {msg.content}
                                    </div>
                                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px', opacity: 0.7 }}>
                                        {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={handleSend} style={{
                    padding: '1rem',
                    borderTop: '1px solid var(--border)',
                    background: 'rgba(30, 41, 59, 0.5)',
                    display: 'flex',
                    gap: '0.5rem'
                }}>
                    <input
                        type="text"
                        className="input-field"
                        style={{ marginBottom: 0, borderRadius: '24px' }}
                        placeholder="Type a message..."
                        value={newMessage}
                        onChange={e => setNewMessage(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary" style={{ borderRadius: '24px', padding: '0 1.5rem' }}>
                        Send
                    </button>
                </form>
            </div>
        </div>
    );
}
