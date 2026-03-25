const express = require("express");
const router = express.Router();

const { criarCliente,
     listarClientes,
     atualizarCliente,
     deletarCliente } = require("../controllers/clientesController");

router.post("/", criarCliente);
router.get("/", listarClientes);
router.put("/:id", atualizarCliente);
router.delete("/:id", deletarCliente);

module.exports = router;

