import { Request, Response } from 'express';
import ConsultaService from '../services/consultaService';

class ConsultaController {
    private consultaService: ConsultaService;

    constructor() {
        this.consultaService = new ConsultaService();
    }

    public async listar(req: Request, res: Response): Promise<void> {
        try {
            const consultas = await this.consultaService.listar();
            res.status(200).json(consultas);
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar consulta', error });
        }
    }

    public async buscarPorId(req: Request, res: Response): Promise<void> {
        try {
            const consulta = await this.consultaService.buscarPorId(req.params.id);
            if (consulta) {
                res.status(200).json(consulta);
            } else {
                res.status(404).json({ message: 'Consulta não encontrado' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Erro ao carregar consulta', error });
        }
    }

    public async cadastrar(req: Request, res: Response): Promise<void> {
        try {
            console.log('Dados recebidos:', req.body);
            const newconsulta = await this.consultaService.cadastrar(req.body);
            res.status(201).json(newconsulta);
        } catch (error) {
            console.error('Erro detalhado:', error);
            res.status(400).json({ 
                message: 'Erro ao criar consulta', 
                error: error instanceof Error ? error.message : String(error),
                stack: error instanceof Error ? error.stack : undefined
            });
        }
    }

    public async atualizar(req: Request, res: Response): Promise<void> {
        try {
            const updatedConsulta = await this.consultaService.atualizar(req.params.id, req.body);
            res.status(200).json(updatedConsulta);
        } catch (error) {
            res.status(400).json({ message: 'Erro ao atualizar consulta', error });
        }
    }


    public async excluir(req: Request, res: Response): Promise<void> {
        try {
            await this.consultaService.delete(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ message: 'Erro ao deletar consulta', error });
        }
    }
}


export default ConsultaController;