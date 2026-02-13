const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas
app.use("/api/auth", require("./routes/auth"));
app.use("/api/dados", require("./routes/dados"));

// Conexão com MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB conectado");
    app.listen(process.env.PORT, () => console.log(`🚀 Servidor rodando na porta ${process.env.PORT}`));
  })
  .catch(err => console.error("Erro MongoDB:", err));
