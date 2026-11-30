import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

class Medico extends Model {}

Medico.init({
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
  crm: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  data_nascimento: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'data_nascimento', 
  },
  plano: {
    type: DataTypes.ENUM('Básico', 'Intermediário', 'Avançado', 'Premium', 'VIP'),
    allowNull: false,
  },
}, {
  sequelize,
  modelName: 'Medico',
  tableName: 'medicos',
  timestamps: false,
});

export default Medico;