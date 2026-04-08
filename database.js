const sqlite3 = require('sqlite3')
const { open } = require('sqlite')

const criarBanco = async () => {
    const db = await open({
        filename: './database.db',
        driver: sqlite3.Database
    })

    await db.exec(`
        
        CREATE TABLE IF NOT EXISTS pacientes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        idade INTEGER,
        endereco text,
        contato TEXT,
        dataEntrada TEXT,
        atualizacoes TEXT
        )

    `)

    console.log('Planilha feita! Os pacientes foram cadastrados.')

    // Verificação de pacientes

    const checagem = await db.get(`SELECT COUNT(*) AS total FROM pacientes`)

    if (checagem.total === 0) {
        await db.exec(` INSERT INTO pacientes (nome, idade, endereco, contato, dataEntrada, atualizacoes) VALUES
            
            ('Samira Fernandes', 75 , 'Rua Um', '21912341234', '01-02-2026', 'Começando a dar os remédios na hora certa'),
            ('Ana de Souza', 82 , 'Rua Dois', '21943211234', '26-03-2026', 'Caminhada'),
            ('Paulo Santana', 90 , 'Rua Tres', '21956788765', '19-04-2026', 'Banho')
            `)

        console.log('Dados iniciais inseridos')
    } else {
        console.log(`Banco já possui ${checagem.total} pacientes `)
    }

    return db
}
module.exports = { criarBanco }