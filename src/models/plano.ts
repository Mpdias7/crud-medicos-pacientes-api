import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

class Plano extends Model {}
  
Plano.init({
    id: { 
     type: DataTypes.INTEGER, 
     primaryKey: true, 
     autoIncrement: true 
    },
    nome: { 
     type: DataTypes.STRING(100), 
     allowNull: false 
    },
    valor: { 
     type: DataTypes.DECIMAL(10, 2), 
     allowNull: false 
    },
    descricao: { 
     type: DataTypes.TEXT, 
     allowNull: true 
    },
    codigo: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
}, {
  sequelize,
  modelName: 'Plano',
  tableName: 'planos',
  timestamps: false,
});

export default Plano;