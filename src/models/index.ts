import { Sequelize } from 'sequelize';
import Ticket  from './Ticket';
import User  from './User';
import Comment  from './Comment';

// Initialize Sequelize
const sequelize = new Sequelize(process.env.DB_NAME as string, process.env.DB_USER as string, process.env.DB_PASSWORD as string, {
    host: process.env.DB_HOST,
    dialect: 'mysql',
});

// Import models
Ticket.initModel(sequelize);
User.initModel(sequelize);
Comment.initModel(sequelize);

const models = {
    Ticket,
    User,
    Comment,
};

// Define associations
Ticket.hasMany(Comment, { foreignKey: 'ticketId' });
Comment.belongsTo(Ticket, { foreignKey: 'ticketId' });

User.hasMany(Comment, { foreignKey: 'userId' });
Comment.belongsTo(User, { foreignKey: 'userId' });

// Export models and sequelize instance
export { sequelize, models };