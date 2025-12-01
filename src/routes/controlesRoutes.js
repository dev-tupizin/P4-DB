import { Router} from "express";
import * as controlesController from './../controller/controlesController.js'

const router = Router()

router.get("/", controlesController.listarTodos);
router.get("/:id", controlesController.listarUm);
router.get("/especies/:especies", controlesController.especies);
router.get("/raca/:raca", controlesController.raca);
router.get("/vacinacão/:vacinação", controlesController.vacinacao);
router.post("/", controlesController.criar);
router.delete("/:id", controlesController.deletar);
router.put("/:id", controlesController.atualizar);

export default router;