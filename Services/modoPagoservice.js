const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const ModosPagos = {

    async traerModoPago() {
        return await prisma.modoPago.findMany();
    },

    async crearModoPago(data) {
        return await prisma.modoPago.create({ data });
    },

    async eliminarModoPago(id) {
        return await prisma.modoPago.delete({
            where: { num_pago: Number(id) }
        });
    }
}

module.exports = ModosPagos;
