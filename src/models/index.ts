
import Medico from './medico';
import Paciente from './paciente';
import Consulta, { ConsultaView } from './consulta';
import Plano from './plano';
import Notificacao from './notificacao';


// Associações entre tabelas
Medico.hasMany(Consulta, { 
    foreignKey: 'medico_id',
    as: 'consultas'
});
Paciente.hasMany(Consulta, { 
    foreignKey: 'paciente_id',
    as: 'consultas'
});

Consulta.belongsTo(Medico, { 
    foreignKey: 'medico_id',
    as: 'medico'
});
Consulta.belongsTo(Paciente, { 
    foreignKey: 'paciente_id',
    as: 'paciente'
});

Plano.hasMany(Consulta, { 
    foreignKey: 'paciente_plano_id',
    as: 'consultas'
});
Consulta.belongsTo(Plano, { 
    foreignKey: 'paciente_plano_id',
    as: 'plano'
});

export { Medico, Paciente, Consulta, ConsultaView, Plano, Notificacao };
