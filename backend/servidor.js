//obrigatório ter essas primeiras linhas
//imports 
import express from "express";
import { fileURLToPath } from "node:url";
import { manipuladorConvite, listarTodos } from "./manipulador/manipulador.js";

//Configurações do servidor
export const app = express();
app.use(express.json());

//coisa nova - fazer o back ver o front
//caminho absoluto da pasta front
const pastaFront = fileURLToPath(new URL("../frontend/", import.meta.url));

//serve arquivos estáticos da pasta frontend, como HTML, CSS e JS 
app.use(express.static(pastaFront));

//Urlencoded é necessário para processar dados de formulário enviados via HTML
app.use(express.urlencoded({ extended: true }));

//rotas
//1 - Bem vindo - Página do Convite
app.get("/", (req, res) => {
    res.redirect("/index.html");
});

//2 - Post do formulário de Convite
app.post("/convite", async (req, res) => {
    try {
        const convite = await manipuladorConvite(req.body);
        res.status(201).json({ mensagem: "Convite enviado com sucesso!" });
    }
    catch (error) {
        res.status(400).json({ error: error.menssagem });
        //para o desenvolvedor
        console.log("erro", error);
    }
});

//3 - Get para listar todos os convites cadastrados
app.get("/convites", async (req, res) => {
    try {
        const convites = await listarTodos();
        res.status(200).json(convites);
    }
    catch (error) {
        res.status(500).json({ error: error.menssagem });
        //para o desenvolvedor
        console.log("erro", error);
    }
});

//funções auxiliares
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});

