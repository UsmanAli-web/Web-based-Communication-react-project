const bcrypt = require('bcryptjs');
const { initDb } = require('../database');

async function fixAdmin() {
    try {
        const db = await initDb();
        const hashedPassword = await bcrypt.hash('admin123', 10);

        // Update user 1 (the first user registered) to be the admin with simple credentials
        await db.run(
            `UPDATE users SET username = 'admin', password = ?, role = 'admin' WHERE id = 1`,
            [hashedPassword]
        );

        console.log('Admin credentials updated successfully:');
        console.log('Username: admin');
        console.log('Password: admin123');
    } catch (err) {
        console.error('Error fixing admin:', err);
    }
}

fixAdmin();
