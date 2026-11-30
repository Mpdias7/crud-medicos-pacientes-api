
CREATE OR REPLACE VIEW vw_consultas_relatorio AS
SELECT
    c.id AS consulta_id,
    c.data_agendamento,
    c.hora_agendamento,
    c.valor_consulta,
    c.aprovada,
    c.clinica,
    c.observacao,
    m.id AS medico_id,
    m.nome AS medico_nome,
    m.plano AS medico_plano,
    p.id AS paciente_id,
    p.nome AS paciente_nome,
    p.plano AS paciente_plano,
    pl.id AS plano_id,
    pl.nome AS plano_nome,
    pl.valor AS plano_valor
FROM consultas c
LEFT JOIN medicos m ON c.medico_id = m.id
LEFT JOIN pacientes p ON c.paciente_id = p.id
LEFT JOIN planos pl ON c.paciente_plano_id = pl.id;

Índices
CREATE INDEX IF NOT EXISTS idx_consultas_medico_id ON consultas (medico_id);
CREATE INDEX IF NOT EXISTS idx_consultas_paciente_id ON consultas (paciente_id);
CREATE INDEX IF NOT EXISTS idx_consultas_data_agendamento ON consultas (data_agendamento);
CREATE INDEX IF NOT EXISTS idx_medicos_plano ON medicos (plano);
CREATE INDEX IF NOT EXISTS idx_pacientes_plano ON pacientes (plano);
CREATE INDEX IF NOT EXISTS idx_planos_valor ON planos (valor);



