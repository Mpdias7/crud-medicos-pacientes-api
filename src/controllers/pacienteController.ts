import { Request, Response } from 'express';
import PacienteService from '../services/pacienteService';

class PacienteController {
    private pacienteService: PacienteService;

    constructor() {
        this.pacienteService = new PacienteService();
    }

    public async listar(req: Request, res: Response): Promise<void> {
        try {
            const { nome } = req.query;
            if (nome) {
                const pacientes = await this.pacienteService.buscarPorNome(nome as string);
                res.status(200).json(pacientes);
            } else {
                const pacientes = await this.pacienteService.listar();
                res.status(200).json(pacientes);
            }
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar paciente', error });
        }
    }

    public async buscarPorId(req: Request, res: Response): Promise<void> {
        try {
            const paciente = await this.pacienteService.buscarPorId(req.params.id);
            if (paciente) {
                res.status(200).json(paciente);
            } else {
                res.status(404).json({ message: 'Paciente não encontrado' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar paciente', error });
        }
    }

    public async cadastrar(req: Request, res: Response): Promise<void> {
        try {
            console.log('Dados recebidos:', req.body);
            const newpaciente = await this.pacienteService.cadastrar(req.body);
            res.status(201).json(newpaciente);
        } catch (error) {
            console.error('Erro detalhado:', error);
            res.status(400).json({ 
                message: 'Erro ao criar paciente', 
                error: error instanceof Error ? error.message : String(error),
                stack: error instanceof Error ? error.stack : undefined
            });
        }
    }


    public async atualizar(req: Request, res: Response): Promise<void> {
        try {
            const updatedPaciente = await this.pacienteService.atualizar(req.params.id, req.body);
            res.status(200).json(updatedPaciente);
        } catch (error) {
            res.status(400).json({ message: 'Erro ao atualizar paciente', error });
        }
    }


    public async excluir(req: Request, res: Response): Promise<void> {
        try {
            await this.pacienteService.excluir(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: 'Erro ao deletar paciente', error });
        }
    }
}

export default PacienteController;