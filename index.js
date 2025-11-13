import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "Servidor PIX funcionando!" });
});

app.post("/gerar-pix", (req, res) => {
  const { valor, descricao } = req.body;

  const pagamento = {
    copia_e_cola: `00020101021226830014BR.GOV.BCB.PIX0136chave-pix-aqui520400005303986540${valor}5802BR5912Nome da Loja6014Cidade da Loja62070503***6304ABCD`,
    valor,
    descricao,
  };

  res.json(pagamento);
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
