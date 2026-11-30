import { Model, DataTypes } from 'sequelize';
import { sequelize } from '../config/database';

class Consulta extends Model {}

Consulta.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  paciente_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'paciente_id',
  },
  paciente_nome: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'paciente_nome',
  },
  paciente_plano_id: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'paciente_plano_id',
  },
  medico_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'medico_id',
  },
  medico_nome: {
    type: DataTypes.STRING,
    allowNull: true,
    field: 'medico_nome',
  },
  clinica: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  data_solicitacao: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: DataTypes.NOW,
    field: 'data_solicitacao',
  },
  data_agendamento: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    field: 'data_agendamento',
  },
  hora_agendamento: {
    type: DataTypes.TIME,
    allowNull: false,
    field: 'hora_agendamento',
  },
  valor_consulta: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
    field: 'valor_consulta',
  },
  aprovada: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: false,
  },
  observacao: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
}, {
  sequelize,
  modelName: 'Consulta',
  tableName: 'consultas',
  timestamps: false,
});



export const ConsultaView = sequelize.define('ConsultaView', {
  consulta_id: { type: DataTypes.INTEGER, primaryKey: true },
  data_agendamento: DataTypes.DATE,
  hora_agendamento: DataTypes.TIME,
  valor_consulta: DataTypes.DECIMAL(10, 2),
  aprovada: DataTypes.BOOLEAN,
  clinica: DataTypes.STRING,
  observacao: DataTypes.TEXT,
  medico_id: DataTypes.INTEGER,
  medico_nome: DataTypes.STRING,
  medico_plano: DataTypes.STRING,
  paciente_id: DataTypes.INTEGER,
  paciente_nome: DataTypes.STRING,
  paciente_plano: DataTypes.STRING,
  plano_id: DataTypes.INTEGER,
  plano_nome: DataTypes.STRING,
  plano_valor: DataTypes.DECIMAL(10, 2),
}, {
  tableName: 'vw_consultas_relatorio', 
  modelName: 'ConsultaView',
  timestamps: false,
});

export default Consulta;
