import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

class Paciente extends Model {}

Paciente.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cpf: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  data_nascimento: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'data_nascimento',
  },
  telefone: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  email: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  plano: {
    type: DataTypes.ENUM('Básico', 'Intermediário', 'Avançado', 'Premium', 'VIP'),
    allowNull: false,
  },
}, {
  sequelize,
  modelName: 'Paciente',
  tableName: 'pacientes',
  timestamps: false,
});

export default Paciente;