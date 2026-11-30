import { Request, Response } from 'express';
import RelatorioService from '../services/relatorioService';

class RelatorioController {
  private service: RelatorioService;

  constructor() {
    this.service = new RelatorioService();
  }

  public async medicos(req: Request, res: Response): Promise<void> {
    try {
      const { plano, page, limit, view } = req.query;
      const result = await this.service.medicos({
        plano: plano as string,
        page: page ? parseInt(page as string, 10) : undefined,
        limit: limit ? parseInt(limit as string, 10) : undefined,
        view: view as string,
      });
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao gerar relatório de médicos', error });
    }
  }

  public async pacientes(req: Request, res: Response): Promise<void> {
    try {
      const { plano, page, limit, view } = req.query;
      const result = await this.service.pacientes({
        plano: plano as string,
        page: page ? parseInt(page as string, 10) : undefined,
        limit: limit ? parseInt(limit as string, 10) : undefined,
        view: view as string,
      });
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao gerar relatório de pacientes', error });
    }
  }

  public async planos(req: Request, res: Response): Promise<void> {
    try {
      const { page, limit, view } = req.query;
      const result = await this.service.planos({
        page: page ? parseInt(page as string, 10) : undefined,
        limit: limit ? parseInt(limit as string, 10) : undefined,
        view: view as string,
      });
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao gerar relatório de planos', error });
    }
  }

  public async consultas(req: Request, res: Response): Promise<void> {
    try {
      const { medico_id, paciente_id, dataInicio, dataFim, page, limit, view } = req.query;
      const result = await this.service.consultas({
        medico_id: medico_id ? parseInt(medico_id as string, 10) : undefined,
        paciente_id: paciente_id ? parseInt(paciente_id as string, 10) : undefined,
        dataInicio: dataInicio as string,
        dataFim: dataFim as string,
        page: page ? parseInt(page as string, 10) : undefined,
        limit: limit ? parseInt(limit as string, 10) : undefined,
        view: view as string,
      });
      res.status(200).json(result);
    } catch (error) {
      res.status(500).json({ message: 'Erro ao gerar relatório de consultas', error });
    }
  }
}

export default RelatorioController;



