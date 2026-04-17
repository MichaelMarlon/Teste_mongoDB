const { MongoClient } = require('mongodb'); // Importação desestruturada
const url = "mongodb://localhost:27017"; // Apenas o host
const dbName = "escola";

async function inserir() {
    const client = new MongoClient(url); // Sem necessidade de useUnifiedTopology em versões novas

    try {
        // Conecta ao servidor
        await client.connect();
        console.log("Conectado com sucesso ao servidor!");

        const db = client.db(dbName);
        const collection = db.collection("alunos");

        const aluno = { 
            nome: "Michael Marlon", 
            idade: 40, 
            curso:"Analise e Desenvolvimento de Sistemas" 
        };

        // Insere o documento
        const result = await collection.insertOne(aluno);
        console.log("Aluno inserido com sucesso! ID:", result.insertedId);

    } catch (err) {
        console.error("Erro ao conectar ou inserir:", err);
    } finally {
        // Fecha a conexão sempre
        await client.close();
    }
}

inserir();