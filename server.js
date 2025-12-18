const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const authRoutes = require("./routes/auth");
const pedidosRoutes = require("./routes/pedidos");

const app = express();
app.use(cors());
app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/foxDB", {
  useNewUrlParser:true,
  useUnifiedTopology:true
})
.then(()=>console.log("MongoDB conectado"))
.catch(err=>console.log(err));

app.use("/api/auth", authRoutes);
app.use("/api/pedidos", pedidosRoutes);

app.listen(3000, ()=>console.log("Servidor rodando em http://localhost:3000"));
