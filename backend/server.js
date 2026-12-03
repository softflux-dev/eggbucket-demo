import "dotenv/config";
import "./config/firebase.js";
import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import dailyDamageRoutes from "./routes/dailyDamageRoutes.js";
import neccrateRoutes from "./routes/neccrateRoutes.js";
import dailysalesRoutes from "./routes/dailysalesRoutes.js";
import distributorRoutes from "./routes/distributorRoutes.js";
import digitalPaymentsRoutes from "./routes/digitalPaymentsRoutes.js";
import cashPaymentsRoutes from "./routes/cashPaymentsRoutes.js";
import outletRoutes from "./routes/outletRoutes.js";
import reportsRoutes from "./routes/reportsRoutes.js"; // ← ADD THIS LINE

const app = express();

app.use(cors());
app.use(express.json());

// ✅ API health check
app.get("/api", (req, res) => {
  res.json({ success: true, message: "EggBucket Backend Running 🚀" });
});

// ✅ API routes ONLY
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/daily-damage", dailyDamageRoutes);
app.use("/api/neccrate", neccrateRoutes);
app.use("/api/dailysales", dailysalesRoutes);
app.use("/api/distributor", distributorRoutes);
app.use("/api/cash-payments", cashPaymentsRoutes);
app.use("/api/digital-payments", digitalPaymentsRoutes);
app.use("/api/outlets", outletRoutes);
app.use("/api/reports", reportsRoutes); // ← ADD THIS LINE



// Serve frontend static files (ONLY if built)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const frontendPath = path.join(__dirname, "../dist");

if (fs.existsSync(frontendPath)) {
  app.use(express.static(frontendPath));

  // SPA fallback
  app.get(/^(?!\/api).*/, (req, res) => {
    res.sendFile(path.join(frontendPath, "index.html"));
  });

  console.log("✅ Frontend static files enabled");
} else {
  console.log("⚠️ Frontend dist folder not found, serving API only");
}

// On Vercel the app is exported as a serverless function, not listened on.
if (!process.env.VERCEL) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () =>
    console.log(`Backend running at http://localhost:${PORT}`)
  );
}

export default app;