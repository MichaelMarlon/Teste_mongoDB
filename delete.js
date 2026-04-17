const { MongoClient } = require('mongodb'); // Importação desestruturada
const url = "mongodb://localhost:27017"; // Apenas o host
const dbName = "escola";

async function main() {
    const client = new MongoClient(url); 

    try {
        // Conecta ao servidor
        await client.connect();
        console.log("Conectado com sucesso ao servidor!");

        const db = client.db(dbName);
        const collection = db.collection("alunos");

        // O .trim() remove espaços antes/depois e o regex sem os símbolos ^ e $ 
// procura a frase em qualquer lugar do campo.
const dado = {nome:"Pedro Henrique"};

        // Insere o documento
        const result = await collection.deleteOne(dado);
            if (result.deletedCount === 1) {
             console.log("Registro apagado com sucesso!");
            } else {
              console.log("Nenhum registro encontrado com esses critérios.");
             }
             
    } catch (err) {
        console.error("Erro ao apagar dado:", err);
    } finally {
        // Fecha a conexão sempre
        await client.close();
    }
}

main();