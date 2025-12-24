const { getDb } = require('../database');

const getAllUsers = async (req, res) => {
    const db = getDb();
    try {
        const users = await db.all('SELECT id, name, username, email, role, is_banned, created_at FROM users');
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const banUser = async (req, res) => {
    const { id } = req.params;
    const db = getDb();
    try {
        await db.run('UPDATE users SET is_banned = 1 WHERE id = ?', [id]);
        res.json({ message: 'User banned successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const unbanUser = async (req, res) => {
    const { id } = req.params;
    const db = getDb();
    try {
        await db.run('UPDATE users SET is_banned = 0 WHERE id = ?', [id]);
        res.json({ message: 'User unbanned successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const deleteUser = async (req, res) => {
    const { id } = req.params;
    const db = getDb();
    try {
        await db.run('DELETE FROM users WHERE id = ?', [id]);
        res.json({ message: 'User deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getStats = async (req, res) => {
    const db = getDb();
    try {
        const userCount = await db.get('SELECT COUNT(*) as count FROM users');
        // For "online users", we'd need a more complex system (websockets/heartbeat). 
        // For MVP, we can treat "active in last 5 mins" if we tracked last_seen.
        // Given requirements, let's just return total users for now or mock online count.
        res.json({
            totalUsers: userCount.count,
            onlineUsers: Math.floor(Math.random() * (userCount.count / 2)) // Mocking for MVP based on simplified requirement
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { getAllUsers, banUser, unbanUser, deleteUser, getStats };
