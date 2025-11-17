// server.js — API Express + static front + seed no SQLite em memória
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { sequelize } from "./db.js";
import { Potion } from "./models/Potion.js";
import { initialPotions } from "./seed/potions.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Configs básicas
app.use(cors());
app.use(express.json());
// Servir /public como estático (index.html, admin.html etc.)
app.use(express.static(path.join(__dirname, "public")));

// REST: listar poções (loja e admin usam) 
app.get("/api/potions", async (_req, res) => {
  // ordem por id só pra ficar previsível na tela
  const potions = await Potion.findAll({ order: [["id", "ASC"]] });
  res.json(potions);
});

// REST: criar poção (página admin) 
app.post("/api/potions", async (req, res) => {
  try {
    const { name, description, imageUrl, price } = req.body;
    if (!name || !description || !imageUrl || price == null) {
      return res.status(400).json({ error: "Campos obrigatórios faltando." });
    }
    const created = await Potion.create({ name, description, imageUrl, price });
    res.status(201).json(created);
  } catch (e) {
    
    res.status(500).json({ error: "Erro ao criar poção." });
  }
});

// REST: remover poção (página admin) 
app.delete("/api/potions/:id", async (req, res) => {
  try {
    const rows = await Potion.destroy({ where: { id: req.params.id } });
    if (!rows) return res.status(404).json({ error: "Poção não encontrada." });
    res.status(204).send(); // sem conteúdo
  } catch (e) {
    res.status(500).json({ error: "Erro ao remover poção." });
  }
});

// Bootstrap do banco + seed
async function start() {
  await sequelize.sync({ force: true }); // recria as tabelas na RAM
  await Potion.bulkCreate(initialPotions); // insere dados de exemplo
  const PORT = process.env.PORT || 3000;

  
  console.log("Seeding concluído. Subindo servidor...");

  app.listen(PORT, () =>
    console.log(`Servidor rodando em http://localhost:${PORT}`)
  );
}
start();
