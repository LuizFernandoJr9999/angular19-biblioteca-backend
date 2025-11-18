import pool from "../config/db.js";

export const listarCategorias = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM categoria ORDER BY categoria");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const adicionarCategoria = async (req, res) => {
  const { categoria, cor } = req.body;

  try {
    const [result] = await pool.query(
      "INSERT INTO categoria (categoria, cor) VALUES (?, ?)",
      [categoria, cor]
    );
    res.json({ message: "Categoria adicionada", id: result.insertId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const atualizarCategoria = async (req, res) => {
  const { id } = req.params;
  const { categoria, cor } = req.body;

  try {
    await pool.query(
      "UPDATE categoria SET categoria=?, cor=? WHERE cod_categoria=?",
      [categoria, cor, id]
    );
    res.json({ message: "Categoria atualizada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const excluirCategoria = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM categoria WHERE cod_categoria=?", [id]);
    res.json({ message: "Categoria excluída" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


