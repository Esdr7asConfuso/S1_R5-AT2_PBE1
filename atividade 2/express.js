const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());


app.post("/alunos/notas", (req, res) => {
const nome = req.body.nome;
const notas = req.body.notas;


if (nome) {
    return res.status(400).json({ erro: "Nome é obrigatório" });
}

if (notas) {
    return res.status(400).json({ erro: "Notas é obrigatório" });
}


let soma = 0;
for (let i = 0; i < notas.length; i++) {
    if (typeof notas[i] !== "number" || notas[i] < 0 || notas[i] > 10) {
    return res.status(400).json({ erro: "Todas as notas devem ser números entre 0 e 10" });
    }
    soma += notas[i]; // soma as notas
}

  // Calcula a média
const media = soma / notas.length;

  // Define situação
let situacao = "REPROVADO";
if (media > 6) {
    situacao = "APROVADO";
}
return res.json({
    nome: nome,
    media: media,
    situacao: situacao
});
});

app.listen(PORT, () => {
console.log(`Servidor rodando em ${PORT}`);
});