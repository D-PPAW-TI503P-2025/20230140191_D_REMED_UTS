const authMiddleware = (req, res, next) => {
    const role = req.headers['x-user-role'];
    const userId = req.headers['x-user-id'];

    req.user = {
        role: role,
        id: userId
    };

    next();
};

const isAdmin = (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Akses ditolak. Hanya Admin yang boleh mengakses.' });
    }
    next();
};

const isUser = (req, res, next) => {
    if (req.user.role !== 'user') {
        return res.status(403).json({ message: 'Akses ditolak. Hanya User yang boleh mengakses.' });
    }
    if (!req.user.id) {
        return res.status(400).json({ message: 'User ID diperlukan pada header x-user-id.' });
    }
    next();
};

module.exports = { authMiddleware, isAdmin, isUser };
