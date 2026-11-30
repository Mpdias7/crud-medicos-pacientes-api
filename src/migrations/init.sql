
CREATE TABLE medicos ( 
    id SERIAL PRIMARY KEY,
    nome TEXT NOT NULL,
    cpf TEXT UNIQUE NOT NULL,
    crm TEXT UNIQUE NOT NULL,
    data_nascimento DATE NOT NULL,
    plano VARCHAR(10) CHECK (plano IN ('Básico', 'intermediário', 'Avançado', 'Premium', 'VIP')) NOT NULL
);

CREATE TABLE pacientes (
    id SERIAL PRIMARY KEY,
    nome TEXT NOT NULL,
    cpf TEXT UNIQUE NOT NULL,
    data_nascimento DATE NOT NULL,
    plano VARCHAR(10) CHECK (plano IN ('Básico', 'intermediário', 'Avançado', 'Premium', 'VIP')) NOT NULL,
    telefone TEXT,
    email TEXT
);

CREATE TABLE planos (
    id SERIAL PRIMARY KEY,
    nome TEXT NOT NULL,
    valor NUMERIC(10,2) NOT NULL,
    descricao TEXT,
    codigo VARCHAR(10)
);

CREATE TABLE consultas (
  id SERIAL PRIMARY KEY,
  paciente_id INTEGER NOT NULL REFERENCES pacientes(id),
  paciente_nome TEXT NOT NULL,
  paciente_plano_id INTEGER REFERENCES planos(id),
  medico_id INTEGER NOT NULL REFERENCES medicos(id),
  medico_nome TEXT NOT NULL,
  clinica TEXT,
  data_solicitacao TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT NOW(),
  data_agendamento DATE NOT NULL,
  hora_agendamento TIME NOT NULL,
  valor_consulta NUMERIC(10,2) NOT NULL,
  aprovada BOOLEAN NOT NULL DEFAULT TRUE,
  observacao TEXT
);