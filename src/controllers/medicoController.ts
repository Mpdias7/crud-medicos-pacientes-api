import { Request, Response } from 'express';
import MedicoService from '../services/medicoService';

class MedicoController {
    private medicoService: MedicoService;

    constructor() {
        this.medicoService = new MedicoService();
    }

    public async listar(req: Request, res: Response): Promise<void> {
        try {
            const plano = req.query.plano as string;
            const medicos = await this.medicoService.listar(plano);
            res.status(200).json(medicos);
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar médicos', error });
        }
    }

    public async cadastrar(req: Request, res: Response): Promise<void> {
        try {
            console.log('Dados recebidos:', req.body);
            const newMedico = await this.medicoService.cadastrar(req.body);
            res.status(201).json(newMedico);
        } catch (error) {
            console.error('Erro detalhado:', error);
            res.status(400).json({ 
                message: 'Erro ao criar médico', 
                error: error instanceof Error ? error.message : String(error),
                stack: error instanceof Error ? error.stack : undefined
            });
        }
    }

    public async atualizar(req: Request, res: Response): Promise<void> {
        try {
            const updatedMedico = await this.medicoService.atualizar(req.params.id, req.body);
            res.status(200).json(updatedMedico);
        } catch (error) {
            res.status(400).json({ message: 'Erro ao atualizar médico', error });
        }
    }

    public async excluir(req: Request, res: Response): Promise<void> {
        try {
            await this.medicoService.excluir(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: 'Erro ao deletar médico', error });
        }
    }

    public async buscarPorId(req: Request, res: Response): Promise<void> {
        try {
            const medico = await this.medicoService.buscarPorId(req.params.id);
            if (medico) {
                res.status(200).json(medico);
            } else {
                res.status(404).json({ message: 'Médico não encontrado' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar médico', error });
        }
    }
}

export default MedicoController;