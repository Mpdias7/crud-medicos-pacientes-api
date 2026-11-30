import { Request, Response } from 'express';
import PlanoService from '../services/planoService';

class PlanoController {
    private planoService: PlanoService;

    constructor() {
        this.planoService = new PlanoService();
    }

    public async listar(req: Request, res: Response): Promise<void> {
        try {
            const planos = await this.planoService.listar();
            res.status(200).json(planos);
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar plano', error });
        }
    }


    public async buscarPorId(req: Request, res: Response): Promise<void> {
        try {
            const plano = await this.planoService.buscarPorId(req.params.id);
            if (plano) {
                res.status(200).json(plano);
            } else {
                res.status(404).json({ message: 'plano não encontrado' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar plano', error });
        }
    }

    public async cadastrar(req: Request, res: Response): Promise<void> {
        try {
            console.log('Dados recebidos:', req.body);
            const newplano = await this.planoService.cadastrar(req.body);
            res.status(201).json(newplano);
        } catch (error) {
            console.error('Erro detalhado:', error);
            res.status(400).json({ 
                message: 'Erro ao criar plano', 
                error: error instanceof Error ? error.message : String(error),
                stack: error instanceof Error ? error.stack : undefined
            });
        }
    }


    public async atualizar(req: Request, res: Response): Promise<void> {
        try {
            const updatedplano = await this.planoService.atualizar(req.params.id, req.body);
            res.status(200).json(updatedplano);
        } catch (error) {
            res.status(400).json({ message: 'Erro ao atualizar plano', error });
        }
    }


    public async excluir(req: Request, res: Response): Promise<void> {
        try {
            await this.planoService.excluir(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: 'Erro ao deletar plano', error });
        }
    }
}

export default PlanoController;