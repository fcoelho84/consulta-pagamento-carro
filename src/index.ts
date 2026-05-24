import express from "express";
import fs from "fs/promises";
import { plateRoutes } from "./modules/plate/plate.routes";

const app = express();

app.use('/placa', plateRoutes);

app.get('/api/providers/:provider', async (req, res) => {
  if (req.params.provider !== 'a' && req.params.provider !== 'b') {
    return res.status(400).json({ error: 'Provider not found' });
  }

  const map = {
    'a': './mock/provider-a.mock.json',
    'b': './mock/provider-b.mock.xml'
  } as const;

  const file = await fs.readFile(map[req.params.provider as keyof typeof map], 'utf-8');

  if (req.params.provider === 'a') return res.json({ ...JSON.parse(file) });

  res.set('Content-Type', 'application/xml');
  return res.send(file);
});

app.use(
  express.json({
    limit: '1mb'
  })
);

app.get("/", (_, res) => {
  res.json({
    message: "API rodando"
  });
});


app.listen(3000, () => {
  console.log("Server running on port 3000");
});