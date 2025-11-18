import pool from "../config/db.js";

export const listar = async () => {
  const [rows] = await pool.query("SELECT * FROM livros ORDER BY id DESC");
  return rows;
};

export const buscarPorId = async (id) => {
  const [rows] = await pool.query("SELECT * FROM livros WHERE id = ?", [id]);
  return rows[0];
};

export const inserir = async (livro) => {
  const { sequencial = null, titulo, tomo = null, categoria = null, cor_categoria = null } = livro;
  const [result] = await pool.query(
    `INSERT INTO livros (sequencial, titulo, tomo, categoria, cor_categoria)
     VALUES (?, ?, ?, ?, ?)`,
    [sequencial, titulo, tomo, categoria, cor_categoria]
  );
  return { id: result.insertId, sequencial, titulo, tomo, categoria, cor_categoria };
};

export const atualizar = async (id, livro) => {
  const { sequencial = null, titulo, tomo = null, categoria = null, cor_categoria = null } = livro;
  await pool.query(
    `UPDATE livros SET sequencial = ?, titulo = ?, tomo = ?, categoria = ?, cor_categoria = ? WHERE id = ?`,
    [sequencial, titulo, tomo, categoria, cor_categoria, id]
  );
  return { id: Number(id), sequencial, titulo, tomo, categoria, cor_categoria };
};

export const remover = async (id) => {
  await pool.query("DELETE FROM livros WHERE id = ?", [id]);
  return { mensagem: "Livro removido" };
};

