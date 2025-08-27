const express = require("express");
const cors = require("cors");
const { randomUUID } = require("crypto");

const app = express();
app.use(cors());
app.use(express.json());

const tasks = new Map();
tasks.set(-1, { id: -1, titre: "Faire le ménage"})


app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/api/tasks", (req, res) => {
    try {
        let list = Array.from(tasks.values());
        res.json(list)
    }
    catch (err) {
        console.log(err);
        res.statuts(500).json({ error: err.message })
    }
});

app.post("/api/tasks", (req, res) => {
    try {
        let task = { titre: req.body.titre, id: req.body.id }
        tasks.set(task.id, task)
        res.status(201).json(task) 
    }
    catch (err) {
        console.log(err);
        res.statuts(500).json({ error: err.message })
    }
})

app.delete("/api/tasks/:id", (req, res) => {
    if (!tasks.has(Number(req.params.id))) {
        res.status(404).json({ error: "Tâche introuvable" });
    }
    else { 
        tasks.delete(Number(req.params.id));
        res.status(204).send();
    }
})

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Erreur interne du serveur" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ API todo démarrée sur http://localhost:${PORT}`);
});