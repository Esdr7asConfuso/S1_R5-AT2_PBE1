const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 8081;

app.use(express.json());

// Arquivo que os  usuários serão salvos
const arquivoUsuarios = "usuarios.json";

// Rota usuário
app.post("/usuarios/novo", (req, res) => {
const { nome, email, senha } = req.body;

  // Validações simples
if (nome.length < 3) {
    return res.status(400).json({ erro: "Nome deve ter no mínimo 3 caracteres" });
}
if (!email.includes("@")) {
    return res.status(400).json({ erro: "Email inválido" });
}
if (senha.length < 4) {
    return res.status(400).json({ erro: "Senha deve ter no mínimo 4 caracteres" });
}

  // Carregar usuários direto (sem função)
let usuarios = [];
if (fs.existsSync(arquivoUsuarios)) {
    const data = fs.readFileSync(arquivoUsuarios, "utf-8");
    if (data) {
    usuarios = JSON.parse(data);
    }
}

  // Criar novo usuário
const novoUsuario = {
    nome: nome,
    email: email,
    senha: senha
};

  //adicionar na array
usuarios.push(novoUsuario);

  // Salvar 
fs.writeFileSync(arquivoUsuarios, JSON.stringify(usuarios));

res.status(201).json({ mensagem: "Usuário criado com sucesso!", usuario: novoUsuario });
});

// Iniciar servidor
app.listen(PORT, () => {
console.log("Servidor rodando em http://localhost:" + PORT);
});