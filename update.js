
const { MongoClient } = require('mongodb'); // Importação desestruturada
const url = "mongodb://localhost:27017"; 
const dbName = "escola";

async function main() {
    const client = new MongoClient(url); // Sem necessidade de useUnifiedTopology em versões novas

    try {
        // Conecta ao servidor
        await client.connect();
        console.log("Conectado com sucesso ao servidor!");

        const db = client.db(dbName);
        const collection = db.collection("alunos");

        const aluno = {nome: "Pedro Henrique"};
        const new_value = {$set:{curso:"Matematica"}};
        // Insere o documento
        const result = await collection.updateOne(aluno,new_value);
        

    } catch (err) {
        console.error("Erro ao conectar ou inserir:", err);
    } finally {
        // Fecha a conexão sempre
        await client.close();
    }
}


main()