const express = require("express");
const router = express.Router();
const clientesController = require("../controllers/clientesController.js");


router.post("/", clientesController.criarCliente);
router.get("/", clientesController.listarClientes);
router.get("/:id", clientesController.getClientePorId);
router.delete("/:id", clientesController.deletarCliente);

module.exports = router;
