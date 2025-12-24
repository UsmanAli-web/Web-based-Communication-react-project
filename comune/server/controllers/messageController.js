const { getDb } = require('../database');

const getMessages = async (req, res) => {
    const db = getDb();
    try {
        const messages = await db.all(`
      SELECT m.id, m.content, m.created_at, u.username, u.name 
      FROM messages m 
      JOIN users u ON m.user_id = u.id 
      ORDER BY m.created_at ASC
    `);
        res.json(messages);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const createMessage = async (req, res) => {
    const { content } = req.body;
    const user_id = req.user.id;
    const db = getDb();

    if (!content) return res.status(400).json({ error: 'Message content required' });

    try {
        const result = await db.run(
            'INSERT INTO messages (user_id, content) VALUES (?, ?)',
            [user_id, content]
        );
        const newMessage = await db.get(
            `SELECT m.id, m.content, m.created_at, u.username, u.name 
         FROM messages m 
         JOIN users u ON m.user_id = u.id 
         WHERE m.id = ?`,
            [result.lastID]
        );
        res.status(201).json(newMessage);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { getMessages, createMessage };
