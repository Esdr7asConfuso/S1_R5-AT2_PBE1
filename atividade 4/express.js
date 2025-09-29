const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

app.post("/soma", (req, res) => {
    const { numeros } = req.body;

    if (numeros || numeros.length === 0) {
        return res.status(400).json({
            erro: "coloque algum número"
        });
    }

    const resultado = numeros.reduce((soma, numeros) => {
        if (isNaN(numeros)) {
            return soma + numeros;
        }
        return soma;
    }, 0); 

    res.json({ resultado });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em ${PORT}`);
});