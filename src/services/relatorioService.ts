import { Op, QueryTypes, Sequelize } from 'sequelize';
import { sequelize } from '../config/database';
import { Medico, Paciente, Plano, Consulta, ConsultaView } from '../models';

type ViewMode = 'raw' | 'agg' | 'both';

function clampLimit(limit?: number): number {
  const DEFAULT_LIMIT = 50;
  const MAX_LIMIT = 200;
  if (!limit || Number.isNaN(limit)) return DEFAULT_LIMIT;
  return Math.min(Math.max(1, limit), MAX_LIMIT);
}

function buildPagination(page?: number, limit?: number) {
  const safeLimit = clampLimit(limit);
  const safePage = !page || Number.isNaN(page) || page < 1 ? 1 : page;
  const offset = (safePage - 1) * safeLimit;
  return { page: safePage, limit: safeLimit, offset };
}

function parseView(view?: string): ViewMode {
  if (view === 'raw' || view === 'agg' || view === 'both') return view;
  return 'both';
}

export class RelatorioService {
  public async medicos(params: { plano?: string; page?: number; limit?: number; view?: string; }): Promise<any> {
    const { plano } = params;
    const { page, limit, offset } = buildPagination(params.page, params.limit);
    const view = parseView(params.view);

    const conditions: any[] = [];
    if (plano) conditions.push({ plano });
    // Idade > 51
    conditions.push(
      Sequelize.where(
        Sequelize.literal('EXTRACT(YEAR FROM AGE(CURRENT_DATE, "data_nascimento"))'),
        '>',
        51
      )
    );
    const where: any = { [Op.and]: conditions };

    let dadosBrutos: any[] | undefined;
    let totalItems = 0;
    if (view !== 'agg') {
      totalItems = await Medico.count({ where });
      dadosBrutos = await Medico.findAll({ where, offset, limit });
    }

    let dadosAgregados: any | undefined;
    if (view !== 'raw') {
      const rows = await Medico.findAll({
        where,
        attributes: ['plano', [Sequelize.fn('COUNT', Sequelize.col('id')), 'quantidade']],
        group: ['plano'],
        raw: true,
      });
      const total = rows.reduce((acc, r: any) => acc + Number(r.quantidade), 0);
      dadosAgregados = {
        total,
        porPlano: {
          labels: rows.map((r: any) => String(r.plano)),
          values: rows.map((r: any) => Number(r.quantidade)),
        },
      };
    }

    const totalPages = view === 'agg' ? 1 : Math.max(1, Math.ceil(totalItems / limit));
    return {
      dadosBrutos: view === 'agg' ? undefined : dadosBrutos,
      dadosAgregados: view === 'raw' ? undefined : dadosAgregados,
      pagination: view === 'agg' ? undefined : { page, totalPages, totalItems, limit },
    };
  }

  public async pacientes(params: { plano?: string; page?: number; limit?: number; view?: string; }): Promise<any> {
    const { plano } = params;
    const { page, limit, offset } = buildPagination(params.page, params.limit);
    const view = parseView(params.view);

    const conditions: any[] = [];
    if (plano) conditions.push({ plano });
    conditions.push(
      Sequelize.where(
        Sequelize.literal('EXTRACT(YEAR FROM AGE(CURRENT_DATE, "data_nascimento"))'),
        '>',
        21
      )
    );
    const where: any = { [Op.and]: conditions };

    let dadosBrutos: any[] | undefined;
    let totalItems = 0;
    if (view !== 'agg') {
      totalItems = await Paciente.count({ where });
      dadosBrutos = await Paciente.findAll({ where, offset, limit });
    }

    let dadosAgregados: any | undefined;
    if (view !== 'raw') {
      const rows = await Paciente.findAll({
        where,
        attributes: ['plano', [Sequelize.fn('COUNT', Sequelize.col('id')), 'quantidade']],
        group: ['plano'],
        raw: true,
      });
      const total = rows.reduce((acc, r: any) => acc + Number(r.quantidade), 0);
      dadosAgregados = {
        total,
        porPlano: {
          labels: rows.map((r: any) => String(r.plano)),
          values: rows.map((r: any) => Number(r.quantidade)),
        },
      };
    }

    const totalPages = view === 'agg' ? 1 : Math.max(1, Math.ceil(totalItems / limit));
    return {
      dadosBrutos: view === 'agg' ? undefined : dadosBrutos,
      dadosAgregados: view === 'raw' ? undefined : dadosAgregados,
      pagination: view === 'agg' ? undefined : { page, totalPages, totalItems, limit },
    };
  }

  public async planos(params: { page?: number; limit?: number; view?: string; }): Promise<any> {
    const { page, limit, offset } = buildPagination(params.page, params.limit);
    const view = parseView(params.view);

    const where: any = { valor: { [Op.gt]: 100 } };

    let dadosBrutos: any[] | undefined;
    let totalItems = 0;
    if (view !== 'agg') {
      totalItems = await Plano.count({ where });
      dadosBrutos = await Plano.findAll({ where, offset, limit });
    }

    let dadosAgregados: any | undefined;
    if (view !== 'raw') {
      const totals = await Plano.findAll({
        where,
        attributes: [
          [Sequelize.fn('COUNT', Sequelize.col('id')), 'quantidade'],
          [Sequelize.fn('SUM', Sequelize.col('valor')), 'somaValor'],
          [Sequelize.fn('AVG', Sequelize.col('valor')), 'mediaValor'],
        ],
        raw: true,
      });
      const row: any = totals[0] || {};
      dadosAgregados = {
        total: Number(row.quantidade || 0),
        somaValor: row.somaValor !== undefined ? Number(row.somaValor) : 0,
        mediaValor: row.mediaValor !== undefined ? Number(row.mediaValor) : 0,
      };
    }

    const totalPages = view === 'agg' ? 1 : Math.max(1, Math.ceil(totalItems / limit));
    return {
      dadosBrutos: view === 'agg' ? undefined : dadosBrutos,
      dadosAgregados: view === 'raw' ? undefined : dadosAgregados,
      pagination: view === 'agg' ? undefined : { page, totalPages, totalItems, limit },
    };
  }

  public async consultas(params: { medico_id?: number; paciente_id?: number; dataInicio?: string; dataFim?: string; page?: number; limit?: number; view?: string; }): Promise<any> {
    const { medico_id, paciente_id, dataInicio, dataFim } = params;
    const { page, limit, offset } = buildPagination(params.page, params.limit);
    const view = parseView(params.view);

    const where: any = {};
    if (medico_id) where.medico_id = medico_id;
    if (paciente_id) where.paciente_id = paciente_id;
    if (dataInicio && dataFim) {
      where.data_agendamento = { [Op.between]: [dataInicio, dataFim] };
    } else if (dataInicio) {
      where.data_agendamento = { [Op.gte]: dataInicio };
    } else if (dataFim) {
      where.data_agendamento = { [Op.lte]: dataFim };
    }

    let dadosBrutos: any[] | undefined;
    let totalItems = 0;
    if (view !== 'agg') {
      // Usar a VIEW para buscar dados com nomes atualizados
      totalItems = await ConsultaView.count({ where });
      dadosBrutos = await ConsultaView.findAll({ 
        where, 
        offset, 
        limit, 
        order: [['data_agendamento', 'ASC']]
      });
      
      // Mapear campos da VIEW para os nomes esperados pelo frontend
      dadosBrutos = dadosBrutos.map((consulta: any) => ({
        id: consulta.consulta_id,
        paciente_id: consulta.paciente_id,
        paciente_nome: consulta.paciente_nome,
        medico_id: consulta.medico_id,
        medico_nome: consulta.medico_nome,
        clinica: consulta.clinica,
        data_agendamento: consulta.data_agendamento,
        hora_agendamento: consulta.hora_agendamento,
        valor_consulta: consulta.valor_consulta,
        aprovada: consulta.aprovada,
        observacao: consulta.observacao
      }));
    }

    let dadosAgregados: any | undefined;
    if (view !== 'raw') {
      // Totais gerais 
      const totals = await ConsultaView.findAll({
        where,
        attributes: [
          [Sequelize.fn('COUNT', Sequelize.col('consulta_id')), 'quantidade'],
          [Sequelize.fn('SUM', Sequelize.col('valor_consulta')), 'somaValor'],
          [Sequelize.fn('AVG', Sequelize.col('valor_consulta')), 'mediaValor'],
        ],
        raw: true,
      });
      const trow: any = totals[0] || {};

      // Por médico
      const porMedicoRows = await ConsultaView.findAll({
        where,
        attributes: ['medico_id', 'medico_nome', [Sequelize.fn('COUNT', Sequelize.col('consulta_id')), 'quantidade']],
        group: ['medico_id', 'medico_nome'],
        order: [[Sequelize.literal('quantidade'), 'DESC']],
        raw: true,
      });

      // Por ID paciente 
      const porPacienteRows = await ConsultaView.findAll({
        where,
        attributes: ['paciente_id', 'paciente_nome', [Sequelize.fn('COUNT', Sequelize.col('consulta_id')), 'quantidade']],
        group: ['paciente_id', 'paciente_nome'],
        order: [[Sequelize.literal('quantidade'), 'DESC']],
        raw: true,
      });

      // Série por data (YYYY-MM-DD)
      const porDataRows = await ConsultaView.findAll({
        where,
        attributes: [
          [Sequelize.fn('TO_CHAR', Sequelize.col('data_agendamento'), 'YYYY-MM-DD'), 'data'],
          [Sequelize.fn('COUNT', Sequelize.col('consulta_id')), 'quantidade'],
          [Sequelize.fn('SUM', Sequelize.col('valor_consulta')), 'somaValor'],
        ],
        group: [Sequelize.literal('TO_CHAR("data_agendamento", \'YYYY-MM-DD\')') as unknown as string],
        order: [[Sequelize.literal('data'), 'ASC']],
        raw: true,
      });

      dadosAgregados = {
        total: Number(trow.quantidade || 0),
        somaValor: trow.somaValor !== undefined ? Number(trow.somaValor) : 0,
        mediaValor: trow.mediaValor !== undefined ? Number(trow.mediaValor) : 0,
        porMedico: {
          labels: porMedicoRows.map((r: any) => String(r.medico_nome)),
          values: porMedicoRows.map((r: any) => Number(r.quantidade)),
        },
        porPaciente: {
          labels: porPacienteRows.map((r: any) => String(r.paciente_nome)),
          values: porPacienteRows.map((r: any) => Number(r.quantidade)),
        },
        porData: {
          labels: porDataRows.map((r: any) => String(r.data)),
          values: porDataRows.map((r: any) => Number(r.quantidade)),
          valuesSoma: porDataRows.map((r: any) => Number(r.somaValor)),
        },
      };
    }

    const totalPages = view === 'agg' ? 1 : Math.max(1, Math.ceil(totalItems / limit));
    return {
      dadosBrutos: view === 'agg' ? undefined : dadosBrutos,
      dadosAgregados: view === 'raw' ? undefined : dadosAgregados,
      pagination: view === 'agg' ? undefined : { page, totalPages, totalItems, limit },
    };
  }
}

export default RelatorioService;



