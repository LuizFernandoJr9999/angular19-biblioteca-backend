import express from "express";
import {
  listarCategorias,
  adicionarCategoria,
  atualizarCategoria,
  excluirCategoria
} from "../controllers/categoriaController.js";

const router = express.Router();

router.get("/", listarCategorias);
router.post("/", adicionarCategoria);
router.put("/:id", atualizarCategoria);
router.delete("/:id", excluirCategoria);

export default router;
