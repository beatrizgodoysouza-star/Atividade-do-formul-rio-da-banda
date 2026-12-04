//import
import { randomUUID } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

//configurações
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const caminhoDadosConvite = path.join(__dirname, "..", "BD", "tabela_convites.json");

//lógicas
//lista todos
export async function listarTodos() {
    const conteudo = await fs.readFile(caminhoDadosConvite, 'utf-8');
    return JSON.parse(conteudo);
}

//salvar todos
export async function salvarTodos(convites) {
    await fs.writeFile(caminhoDadosConvite, JSON.stringify(convites, null, 2), 'utf-8');
}

//manipular os convites
export async function manipuladorConvite(dados) {
    const convites = await listarTodos();

    const convite = {
        id: randomUUID(),
        nome: dados.nome,
        email: dados.email,
        telefone: dados.telefone,
        data_do_evento: dados.data_do_evento,
        horario: dados.horario,
        local: dados.local,
        nome_evento: dados.nome_evento,
        publico: dados.publico,
        duracao: dados.duracao,
        ambiente: dados.ambiente
    };

    convites.push(convite);
    await salvarTodos(convites);
    return convite;
}
//funções auxiliares
