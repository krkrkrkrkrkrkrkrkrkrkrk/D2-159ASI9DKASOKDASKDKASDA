const express = require("express");
const app = express();
app.use(express.json());

let lastJobId = null;

// ✅ GET → retorna o último JobId salvo
app.get("/lastjobid", (req, res) => {
  res.json({ lastJobId });
});

// ✅ POST → atualiza o último JobId
app.post("/lastjobid", (req, res) => {
  const { jobId } = req.body;
  if (jobId) {
    lastJobId = jobId;
    return res.json({ success: true, lastJobId });
  }
  res.status(400).json({ success: false, error: "jobId não enviado" });
});

// 🚀 Start
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Servidor rodando na porta " + PORT));
