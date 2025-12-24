const { initDb } = require('../database');

const username = process.argv[2];

if (!username) {
    console.error('Please provide a username. Usage: node scripts/setAdmin.js <username>');
    process.exit(1);
}

async function setAdmin() {
    try {
        const db = await initDb();
        const user = await db.get('SELECT * FROM users WHERE username = ?', [username]);

        if (!user) {
            console.error(`User "${username}" not found.`);
            process.exit(1);
        }

        await db.run('UPDATE users SET role = "admin" WHERE username = ?', [username]);
        console.log(`User "${username}" has been promoted to admin successfully.`);
    } catch (err) {
        console.error('Error updating user role:', err);
    }
}

setAdmin();
