import { Consulta, ConsultaView, Paciente, Medico, Plano } from '../models';
import NotificacaoService from './notificacaoService';

export class ConsultaService {
    private notificacaoService: NotificacaoService;

    constructor() {
        this.notificacaoService = new NotificacaoService();
    }
    async listar() {
        return await Consulta.findAll({
            include: [
                {
                    model: Paciente,
                    as: 'paciente',
                    attributes: ['id', 'nome', 'cpf', 'plano']
                },
                {
                    model: Medico,
                    as: 'medico',
                    attributes: ['id', 'nome', 'crm', 'plano']
                },
                {
                    model: Plano,
                    as: 'plano',
                    attributes: ['id', 'nome', 'valor']
                }
            ]
        });
    }

    async buscarPorId(id: string) {
        return await Consulta.findByPk(parseInt(id), {
            include: [
                {
                    model: Paciente,
                    as: 'paciente',
                    attributes: ['id', 'nome', 'cpf', 'plano']
                },
                {
                    model: Medico,
                    as: 'medico',
                    attributes: ['id', 'nome', 'crm', 'plano']
                },
                {
                    model: Plano,
                    as: 'plano',
                    attributes: ['id', 'nome', 'valor']
                }
            ]
        });
    }

    async cadastrar(data: any) {
        console.log('Dados recebidos na criação de consulta:', data);
        
        let paciente;
        if (data.pacienteId) {
            paciente = await Paciente.findByPk(data.pacienteId);
        } else if (data.pacienteNome) {
            paciente = await Paciente.findOne({ where: { nome: data.pacienteNome } });
        }
        
        if (!paciente) {
            throw new Error('Paciente não encontrado');
        }

        // Buscar médico específico se fornecido
        let medico;
        if (data.medicoId) {
            console.log('Buscando médico específico com ID:', data.medicoId);
            medico = await Medico.findByPk(data.medicoId);
            if (!medico) {
                throw new Error('Médico não encontrado');
            }
            console.log('Médico encontrado:', (medico as any).nome);
        } else {
            console.log('Nenhum médicoId fornecido, usando seleção aleatória');
            
            const medicos = await Medico.findAll();
            if (medicos.length === 0) {
                throw new Error('Nenhum médico disponível');
            }
            medico = medicos[Math.floor(Math.random() * medicos.length)];
            console.log('Médico aleatório selecionado:', (medico as any).nome);
        }

        const consulta = await Consulta.create({
            paciente_id: (paciente as any).id,
            paciente_plano_id: this.getPlanoIdFromEnum((paciente as any).plano),
            medico_id: (medico as any).id,
            clinica: data.clinica,
            data_agendamento: data.dataAgendamento,
            hora_agendamento: data.horaAgendamento,
            valor_consulta: data.valorConsulta,
            aprovada: true, 
            observacao: data.observacao || 'Consulta de rotina'
        });

        const hoje = new Date().toISOString().split('T')[0];
        if (data.dataAgendamento === hoje) {
            const mensagem = `Consulta marcada para hoje com o paciente ${(paciente as any).nome} às ${data.horaAgendamento}.`;
            const notificacao = await this.notificacaoService.criar(mensagem, 'Agendamento');
            

            const io = (global as any).io;
            if (io) {
                io.emit('novaNotificacao', notificacao);
            }
        }

        return consulta;
    }

    private getPlanoIdFromEnum(plano: string): number {
        const planoMap: { [key: string]: number } = {
            'Básico': 1,
            'Intermediário': 2,
            'Avançado': 3,
            'Premium': 4,
            'VIP': 5,
        };
        return planoMap[plano] || 1;
    }

    async atualizar(id: string, data: any) {
        const consulta = await this.buscarPorId(id);
        if (consulta) {
            return await consulta.update(data);
        }
        throw new Error('Consulta não encontrado');
    }

    async delete(id: string) {
        const consulta = await this.buscarPorId(id);
        if (consulta) {
            await consulta.destroy();
            return true;
        }
        throw new Error('Consulta não encontrado');
    }
}

export default ConsultaService;