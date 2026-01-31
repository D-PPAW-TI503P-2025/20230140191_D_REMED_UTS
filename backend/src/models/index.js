const sequelize = require('../config/database');
const Book = require('./Book');
const BorrowLog = require('./BorrowLog');
const User = require('./User');

// Define Associations
Book.hasMany(BorrowLog, { foreignKey: 'bookId' });
BorrowLog.belongsTo(Book, { foreignKey: 'bookId' });

User.hasMany(BorrowLog, { foreignKey: 'userId' });
BorrowLog.belongsTo(User, { foreignKey: 'userId' });

const syncDatabase = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
        await sequelize.sync({ alter: true }); // Using alter to update tables without dropping
        console.log('Database synced successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

module.exports = {
    sequelize,
    Book,
    BorrowLog,
    User,
    syncDatabase
};
