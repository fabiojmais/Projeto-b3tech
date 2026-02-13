const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");

// Exemplo: dados restritos
router.get("/financeiro", auth, (req, res) => {
  res.json({
    boletos: ["boleto1.pdf", "boleto2.pdf"],
    notas: ["nf1.pdf", "nf2.pdf"],
    relatorios: ["relatorio-janeiro.pdf"]
  });
});

module.exports = router;
