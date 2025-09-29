const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

// Rota POST /soma
app.post("/soma", (req, res) => {
    const { numeros } = req.body;

    // Verificação 

    if (numeros.length === 0) {
        return res.status(400).json({
            erro: "Envie pelo menos um número"
        });
    }

    // Soma usando reduce
    const resultado = numeros.reduce((soma, n) => {
        if (isNaN(n)) {
        return res.status(400).send("Insira apenas valores numéricos")
        }
        return soma + n;
    }, 0);

    res.json({ numeros, resultado });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em ${PORT}`);
});