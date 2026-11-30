import { Router } from "express";
import ConsultaController from "../controllers/consultaController";
import PlanoController from "../controllers/planoController";
import PacienteController from "../controllers/pacienteController";
import MedicoController from "../controllers/medicoController";
import RelatorioController from "../controllers/relatorioController";
import NotificacaoController from "../controllers/notificacaoController";
import validateCPF from "../middlewares/validateCPF";

const router = Router();

// ===== Consultas =====
const consultaController = new ConsultaController();
router.get("/consultas", (req, res) => consultaController.listar(req, res));
router.get("/consultas/:id", (req, res) => consultaController.buscarPorId(req, res));
router.post("/consultas", (req, res) => consultaController.cadastrar(req, res));
router.put("/consultas/:id", (req, res) => consultaController.atualizar(req, res));
router.delete("/consultas/:id", (req, res) => consultaController.excluir(req, res));

// ===== Planos =====
const planoController = new PlanoController();
router.get("/planos", (req, res) => planoController.listar(req, res));
router.get("/planos/:id", (req, res) => planoController.buscarPorId(req, res));
router.post("/planos", (req, res) => planoController.cadastrar(req, res));
router.put("/planos/:id", (req, res) => planoController.atualizar(req, res));
router.delete("/planos/:id", (req, res) => planoController.excluir(req, res));

// ===== Pacientes =====
const pacienteController = new PacienteController();
router.get("/pacientes", (req, res) => pacienteController.listar(req, res));
router.get("/pacientes/:id", (req, res) => pacienteController.buscarPorId(req, res));
router.post("/pacientes", validateCPF, (req, res) => pacienteController.cadastrar(req, res));
router.put("/pacientes/:id", validateCPF, (req, res) => pacienteController.atualizar(req, res));
router.delete("/pacientes/:id", (req, res) => pacienteController.excluir(req, res));

// ===== Médicos =====
const medicoController = new MedicoController();
router.get("/medicos", (req, res) => medicoController.listar(req, res));
router.get("/medicos/:id", (req, res) => medicoController.buscarPorId(req, res));
router.post("/medicos", validateCPF, (req, res) => medicoController.cadastrar(req, res));
router.put("/medicos/:id", validateCPF, (req, res) => medicoController.atualizar(req, res));
router.delete("/medicos/:id", (req, res) => medicoController.excluir(req, res));

// ===== Relatórios =====
const relatorioController = new RelatorioController();
router.get('/relatorios/medicos', (req, res) => relatorioController.medicos(req, res));
router.get('/relatorios/pacientes', (req, res) => relatorioController.pacientes(req, res));
router.get('/relatorios/planos', (req, res) => relatorioController.planos(req, res));
router.get('/relatorios/consultas', (req, res) => relatorioController.consultas(req, res));

// ===== Notificações =====
const notificacaoController = new NotificacaoController();
router.get('/notificacoes', (req, res) => notificacaoController.listar(req, res));
router.get('/notificacoes/nao-lidas', (req, res) => notificacaoController.listarNaoLidas(req, res));
router.get('/notificacoes/contar', (req, res) => notificacaoController.contarNaoLidas(req, res));
router.get('/notificacoes/:id', (req, res) => notificacaoController.buscarPorId(req, res));
router.patch('/notificacoes/:id', (req, res) => notificacaoController.marcarComoLida(req, res));

export default router;
