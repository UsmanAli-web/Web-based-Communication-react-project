const bcrypt = require('bcryptjs');
const { initDb } = require('../database');

const username = process.argv[2];
const newPassword = process.argv[3];

if (!username || !newPassword) {
    console.error('Usage: node scripts/resetPassword.js <username> <new_password>');
    process.exit(1);
}

async function resetPassword() {
    try {
        const db = await initDb();
        const user = await db.get('SELECT * FROM users WHERE username = ?', [username]);

        if (!user) {
            console.error(`User "${username}" not found.`);
            process.exit(1);
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        await db.run('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, user.id]);

        console.log(`Password for user "${username}" has been reset successfully.`);
    } catch (err) {
        console.error('Error resetting password:', err);
    }
}

resetPassword();
