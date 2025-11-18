import pool from "../config/db.js";

export const listarLivros = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT l.*, c.categoria, c.cor
      FROM livro l
      LEFT JOIN categoria c ON l.cod_categoria = c.cod_categoria
      ORDER BY l.titulo
    `);
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const adicionarLivro = async (req, res) => {
  const { titulo, tombo, cod_categoria } = req.body;

  try {
    await pool.query(
      "INSERT INTO livro (titulo, tombo, cod_categoria) VALUES (?, ?, ?)",
      [titulo, tombo, cod_categoria]
    );
    res.json({ message: "Livro adicionado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const atualizarLivro = async (req, res) => {
  const { id } = req.params;
  const { titulo, tombo, cod_categoria } = req.body;

  try {
    await pool.query(
      "UPDATE livro SET titulo=?, tombo=?, cod_categoria=? WHERE sequencial=?",
      [titulo, tombo, cod_categoria, id]
    );
    res.json({ message: "Livro atualizado" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const excluirLivro = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query("DELETE FROM livro WHERE sequencial=?", [id]);
    res.json({ message: "Livro excluído" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
