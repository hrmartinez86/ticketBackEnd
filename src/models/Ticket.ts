import { DataTypes, Model, Sequelize } from 'sequelize';

class Ticket extends Model {
  static initModel(sequelize: Sequelize) {
    Ticket.init(
      {
        id: {
          type: DataTypes.INTEGER,
          primaryKey: true,
          autoIncrement: true,
        },
        title: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        description: {
          type: DataTypes.TEXT,
        },
        status: {
          type: DataTypes.ENUM('open', 'in-progress', 'closed'),
          defaultValue: 'open',
        },
        userId: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
      },
      {
        sequelize,
        modelName: 'Ticket',
        tableName: 'tickets',
      }
    );
  }
}

export default Ticket;