import express from "express";
import medicosRoutes from "./routes/medicos.routes.js";
import disponibilidadRoutes from "./routes/disponibilidad.routes.js";
import turnosRoutes from "./routes/turnos.routes.js";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", medicosRoutes);
app.use("/api", disponibilidadRoutes);
app.use("/api", turnosRoutes);

export default app;