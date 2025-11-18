import express from "express";
import {
  listarLivros,
  adicionarLivro,
  atualizarLivro,
  excluirLivro
} from "../controllers/livroController.js";

const router = express.Router();

router.get("/", listarLivros);
router.post("/", adicionarLivro);
router.put("/:id", atualizarLivro);
router.delete("/:id", excluirLivro);

export default router;
