import { Request, Response } from 'express';
import NotificacaoService from '../services/notificacaoService';

class NotificacaoController {
    private notificacaoService: NotificacaoService;

    constructor() {
        this.notificacaoService = new NotificacaoService();
    }

    public async listar(req: Request, res: Response): Promise<void> {
        try {
            const notificacoes = await this.notificacaoService.listar();
            res.status(200).json(notificacoes);
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar notificações', error });
        }
    }

    public async buscarPorId(req: Request, res: Response): Promise<void> {
        try {
            const notificacao = await this.notificacaoService.buscarPorId(req.params.id);
            if (notificacao) {
                res.status(200).json(notificacao);
            } else {
                res.status(404).json({ message: 'Notificação não encontrada' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar notificação', error });
        }
    }

    public async marcarComoLida(req: Request, res: Response): Promise<void> {
        try {
            const notificacao = await this.notificacaoService.marcarComoLida(req.params.id);
            res.status(200).json(notificacao);
        } catch (error) {
            res.status(400).json({ message: 'Erro ao marcar notificação como lida', error });
        }
    }

    public async contarNaoLidas(req: Request, res: Response): Promise<void> {
        try {
            const count = await this.notificacaoService.contarNaoLidas();
            res.status(200).json({ count });
        } catch (error) {
            res.status(500).json({ message: 'Erro ao contar notificações não lidas', error });
        }
    }

    public async listarNaoLidas(req: Request, res: Response): Promise<void> {
        try {
            const notificacoes = await this.notificacaoService.listarNaoLidas();
            res.status(200).json(notificacoes);
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar notificações não lidas', error });
        }
    }
}

export default NotificacaoController;
