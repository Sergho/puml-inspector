import { Router } from 'express';
import { DiagramController } from './controllers/diagram/diagramController';

const router = Router();
const diagramController = new DiagramController();

router.get('/render/:diagramName', (req, res) => diagramController.renderDiagram(req, res));
router.get('/parent/:diagramName', (req, res) => diagramController.getParent(req, res));
router.get('/source/:diagramName', (req, res) => diagramController.getPumlSource(req, res));
router.put('/source/:diagramName', (req, res) => diagramController.savePumlSource(req, res));

export { router };
