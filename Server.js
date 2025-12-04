require("dotenv").config();
const express = require("express");
const app = express();
const modoPagoRouter = require("./Routes/modoPagorouter");
const cors=require("cors");

app.use(cors({
 origin: 'http://localhost:5173',
 methods: ['GET','POST','DELETE'],
 allowHeaders: ['Content-Type'],
}));

app.use(express.json());
app.use("/api", modoPagoRouter);

app.listen(3000, () => {
    console.log("Servidor corriendo en el puerto 3000");
});