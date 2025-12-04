const ModoPagoController = require("../Controllers/modoPagocontroller");
const express = require("express");
const router = express.Router();

router.get("/modoPago", ModoPagoController.getModoPago);
router.post("/modoPago", ModoPagoController.createModoPago);
router.delete("/modoPago/:id", ModoPagoController.deleteModoPago);

module.exports = router;
