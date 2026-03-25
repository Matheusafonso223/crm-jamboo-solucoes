const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/db");

const clientesRoutes = require("./routes/clientesRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("API do CRM Sales funcionando!");
});

app.use("/clientes", clientesRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});