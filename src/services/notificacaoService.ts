import { Notificacao } from '../models';

export class NotificacaoService {
    async listar() {
        return await Notificacao.findAll({
            order: [['data_criacao', 'DESC']]
        });
    }

    async buscarPorId(id: string) {
        return await Notificacao.findByPk(parseInt(id));
    }

    async criar(mensagem: string, tipo: string = 'Agendamento') {
        return await Notificacao.create({
            mensagem,
            tipo,
            lida: false
        });
    }

    async marcarComoLida(id: string) {
        const notificacao = await this.buscarPorId(id);
        if (notificacao) {
            return await notificacao.update({ lida: true });
        }
        throw new Error('Notificação não encontrada');
    }

    async contarNaoLidas() {
        return await Notificacao.count({
            where: { lida: false }
        });
    }

    async listarNaoLidas() {
        return await Notificacao.findAll({
            where: { lida: false },
            order: [['data_criacao', 'DESC']]
        });
    }
}

export default NotificacaoService;
