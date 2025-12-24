const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getDb } = require('../database');

const register = async (req, res) => {
    const { name, username, email, password } = req.body;
    const db = getDb();

    // Basic validation
    if (!name || !username || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
    }

    // Password complexity check
    const passwordRegex = /^(?=.*[0-9])(?=.*[!@#$%^&*])[a-zA-Z0-9!@#$%^&*]{8,}$/;
    if (!passwordRegex.test(password)) {
        return res.status(400).json({
            error: 'Password must be at least 8 chars, include 1 number and 1 special char'
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);

        // Check if it's the first user (make them admin if needed, or stick to manual admin set)
        // For this requirement: "I (the owner) will Manually set an Admin password" or logic.
        // We'll stick to 'user' role by default.

        await db.run(
            `INSERT INTO users (name, username, email, password, role) VALUES (?, ?, ?, ?, ?)`,
            [name, username, email, hashedPassword, 'user']
        );

        res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        if (err.message.includes('UNIQUE constraint failed')) {
            return res.status(400).json({ error: 'Username or email already exists' });
        }
        res.status(500).json({ error: err.message });
    }
};

const login = async (req, res) => {
    const { identifier, password } = req.body; // identifier can be username or email
    const db = getDb();

    try {
        const user = await db.get(
            `SELECT * FROM users WHERE username = ? OR email = ?`,
            [identifier, identifier]
        );

        if (!user) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        if (user.is_banned) {
            return res.status(403).json({ error: 'Account is banned' });
        }

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            return res.status(400).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { id: user.id, username: user.username, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.json({ token, user: { id: user.id, name: user.name, username: user.username, role: user.role } });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getMe = async (req, res) => {
    const db = getDb();
    try {
        const user = await db.get('SELECT id, name, username, email, role, created_at FROM users WHERE id = ?', [req.user.id]);
        if (!user) return res.status(404).json({ error: 'User not found' });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const changePassword = async (req, res) => {
    const { currentPassword, newPassword } = req.body;
    const db = getDb();
    const userId = req.user.id;

    if (!newPassword || newPassword.length < 8) {
        return res.status(400).json({ error: 'New password must be at least 8 characters' });
    }

    try {
        const user = await db.get('SELECT password FROM users WHERE id = ?', [userId]);
        if (!user) return res.status(404).json({ error: 'User not found' });

        const validPassword = await bcrypt.compare(currentPassword, user.password);
        if (!validPassword) {
            return res.status(400).json({ error: 'Incorrect current password' });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await db.run('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, userId]);

        res.json({ message: 'Password updated successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { register, login, getMe, changePassword };
