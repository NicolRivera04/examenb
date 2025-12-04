
const modoPagoservice = require("../Services/modoPagoservice");

const ModoPagoController = {
    async getModoPago(req, res) {
        const modosPago = await modoPagoservice.traerModoPago();
        res.json(modosPago);
    },
    async createModoPago(req, res) {
        const nuevo = req.body;
        const nuevoModoPago = await modoPagoservice.crearModoPago(nuevo);
        res.json({mensaje:"Modo de pago creado", ModosPago: nuevoModoPago});
    },
    async deleteModoPago (req, res) {
        const id = req.params.id;
        await modoPagoservice.eliminarModoPago(id);
        res.json({mensaje: "Modo de pago eliminado"});
    }
}
module.exports = ModoPagoController;
