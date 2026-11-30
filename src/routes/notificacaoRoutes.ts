import { Router } from 'express';
import NotificacaoController from '../controllers/notificacaoController';

const router = Router();
const notificacaoController = new NotificacaoController();

// GET /notificacoes - Listar todas as notificações
router.get('/', (req, res) => notificacaoController.listar(req, res));

// GET /notificacoes/nao-lidas - Listar notificações não lidas
router.get('/nao-lidas', (req, res) => notificacaoController.listarNaoLidas(req, res));

// GET /notificacoes/contar - Contar notificações não lidas
router.get('/contar', (req, res) => notificacaoController.contarNaoLidas(req, res));

// GET /notificacoes/:id - Buscar notificação por ID
router.get('/:id', (req, res) => notificacaoController.buscarPorId(req, res));

// PATCH /notificacoes/:id - Marcar notificação como lida
router.patch('/:id', (req, res) => notificacaoController.marcarComoLida(req, res));

export default router;
