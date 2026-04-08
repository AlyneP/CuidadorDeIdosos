const express = require('express')
const { criarBanco } = require('./database')

const app = express()

app.use(express.json())

//Rota principal
app.get('/', (req, res) => {
    res.send(`
        <body>
            <h1>Planilha de pacientes</h1>
            <h3>Gestão de cuidados com idosos</h3>
            <p>Endpoint que leva aos pacientes: /pacientes</p>
        </body>
        `)
})


//Listagem de pacientes
app.get('/pacientes', async (req, res) => {
    try {
        const db = await criarBanco()
        const planilhaPacientes = await db.all(`SELECT * FROM pacientes`)
        res.json(planilhaPacientes)
    } catch (erro) {
        console.error('ERRO NA ROTA /pacientes:', erro)
        res.status(500).json({ erro: 'Erro ao buscar pacientes' })
    }
})

//Buscar paciente pelo id
app.get('/pacientes/:id', async (req, res) => {
        const { id } = req.params
        const db = await criarBanco()
        const paciente = await db.all( `SELECT * FROM pacientes WHERE id = ?`, [id] )
        res.json(paciente)
    })

//Adicionar um novo paciente
app.post('/pacientes', async (req, res) => {
        const { nome, idade, endereco, contato, dataEntrada, atualizacoes } = req.body

        const db = await criarBanco()

        await db.run(`
            INSERT INTO pacientes (nome, idade, endereco, contato, dataEntrada, atualizacoes)
            VALUES (?, ?, ?, ?, ?, ?)
        `, [nome, idade, endereco, contato, dataEntrada, atualizacoes])

        res.send(`Paciente ${nome} cadastrado com sucesso`)
    })

//Atualizar paciente
app.put('/pacientes/:id', async (req, res) => {
    const { nome, idade, endereco, contato, dataEntrada, atualizacoes } = req.body

    const db = await criarBanco()

    await db.run(
        `UPDATE pacientes SET
            nome = ?,
            idade = ?,
            endereco = ?,
            contato = ?,
            dataEntrada = ?,
            atualizacoes = ?
         WHERE id = ?`,
        [nome, idade, endereco, contato, dataEntrada, atualizacoes, req.params.id]
    )

    res.json({ mensagem: 'Paciente atualizado' })
})

//Remover paciente
app.delete('/pacientes/:id', async (req, res) => {
    const db = await criarBanco()

    await db.run(
        `DELETE FROM pacientes WHERE id = ?`,
        [req.params.id]
    )

    res.json({ mensagem: 'Paciente removido' })
})

//Porta do server 
// para acessar a porta no terminal escreve node server.js

const PORT = 3000

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`)
})