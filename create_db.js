const { MongoClient } = require("mongodb");
const url = "mongodb://localhost:27017/escola";
// async: função assincrona,para o código não travar enquanto espera a resposta do banco de dados, o código continua rodando e quando a resposta chegar ele executa o que está dentro da função.
async function run() {
    const client = new MongoClient(url);

    try {
        await client.connect();// await faz o código esperar a conexão ser estabelecida antes de ir para a próxima linha.
        const dbo = client.db("escola");
        await dbo.createCollection("alunos");
        console.log("Coleção de alunos criada com sucesso!");
    } catch (err) {
        console.error("Erro ao criar coleção:", err);
    } finally {
        await client.close();
    }
}

run();
