const { User, sequelize } = require('./models');

const seedAdmin = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connected to database...');

        // Cek jika admin sudah ada
        const existingAdmin = await User.findOne({ where: { username: 'admin' } });

        if (existingAdmin) {
            console.log('User Admin sudah ada!');
            console.log('Username: admin');
            console.log('Password: admin123 (jika belum diubah)');
        } else {
            await User.create({
                name: 'Administrator',
                username: 'admin',
                password: 'admin123',
                role: 'admin'
            });
            console.log('✅ Akun Admin berhasil dibuat!');
            console.log('Username: admin');
            console.log('Password: admin123');
        }

    } catch (error) {
        console.error('Gagal seeding admin:', error);
    } finally {
        await sequelize.close();
    }
};

seedAdmin();
