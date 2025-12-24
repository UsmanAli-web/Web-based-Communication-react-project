const { initDb } = require('../database');

async function viewUsers() {
    try {
        const db = await initDb();
        const users = await db.all('SELECT id, name, username, email, role, is_banned, created_at FROM users');

        console.log('\n--- Registered Accounts ---');
        if (users.length === 0) {
            console.log('No accounts found in the database.');
        } else {
            users.forEach(user => {
                console.log(`\nID: ${user.id}`);
                console.log(`Name: ${user.name}`);
                console.log(`Username: ${user.username}`);
                console.log(`Email: ${user.email}`);
                console.log(`Role: ${user.role}`);
                console.log(`Status: ${user.is_banned ? 'BANNED' : 'Active'}`);
                console.log(`Joined: ${user.created_at}`);
                console.log('---------------------------');
            });
        }
    } catch (err) {
        console.error('Error fetching users:', err);
    }
}

viewUsers();
