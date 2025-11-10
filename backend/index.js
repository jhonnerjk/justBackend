import express from "express";
import cors from "cors";
import usuariosRouter from "./routes/usuarios.js";
import productosRouter from "./routes/productos.js";

const app = express();

app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

app.use("/api/usuarios", usuariosRouter);
app.use("/products", productosRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("API en puerto", PORT));
