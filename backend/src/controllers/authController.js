const { User } = require('../models');

const register = async (req, res) => {
    try {
        const { username, password } = req.body;
        const name = req.body.name || username; // Default name to username

        if (!username || !password) {
            return res.status(400).json({ message: 'Username dan Password harus diisi' });
        }
        if (password.length < 6) {
            return res.status(400).json({ message: 'Password minimal 6 karakter' });
        }

        // Simple check
        const existingUser = await User.findOne({ where: { username } });
        if (existingUser) {
            return res.status(400).json({ message: 'Username sudah digunakan' });
        }

        const newUser = await User.create({
            name,
            username,
            password,
            role: 'user' // Default role
        });

        res.status(201).json({ message: 'Registrasi berhasil', data: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Gagal registrasi', error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        const user = await User.findOne({ where: { username } });

        if (!user || user.password !== password) {
            return res.status(401).json({ message: 'Username atau Password salah' });
        }

        res.json({
            message: 'Login berhasil',
            user: {
                id: user.id,
                name: user.name,
                role: user.role
            }
        });
    } catch (error) {
        res.status(500).json({ message: 'Gagal login', error: error.message });
    }
};

module.exports = { register, login };
