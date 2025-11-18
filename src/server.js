import express from "express";
import cors from "cors";
import pool from "./config/db.js";

import categoriaRoutes from "./routes/categoriaRoutes.js";
import livroRoutes from "./routes/livroRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

// Testa a conexão com o MySQL
pool.getConnection()
    .then(conn => {
        console.log("MySQL conectado com sucesso!");
        conn.release();
    })
    .catch(err => {
        console.error("Erro ao conectar ao MySQL:", err);
    });

app.use("/categorias", categoriaRoutes);
app.use("/livros", livroRoutes);

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
