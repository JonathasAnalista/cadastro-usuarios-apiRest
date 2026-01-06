import express from 'express' // importando express com jeito novo de importar
import cors from 'cors' // importando cors para permitir requisições de outros domínios
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient() // criando uma instância do PrismaClient para interagir com o banco de dados
const app = express() // colocando a importação do express na variável chamada app com funçao express() poderia ser o nome server tambem em vez de app...




app.use(express.json()) // falando pro express usar o formato json
app.use(cors()) // falando pro express usar o cors para permitir requisições de outros domínios

//criando uma rota do tipo GET
app.get('/usuarios', async (req, res) => {       // Esse sub-endereço /usuarios vai ser usado depois do endereço principal
    // fica https://localhost:300/usuarios

    const users = await prisma.user.findMany() //aqui estou falando pro prisma buscar todos os usuários na coleção user do banco de dados

    res.status(200).json(users) // respondendo com status 200 e mostrando todos os usuários em formato json
})


//Agora criando uma rota do tipo POST, usei a extensão Thunder Client para testar a rota POST como se fosse o frontend:
app.post('/usuarios', async (req, res) => {

    const user = await prisma.user.create({   //aqui estou falando pro prisma criar um novo usuário na coleção user do banco de dados
        data: {            //aqui estou passando os dados do novo usuário

            name: req.body.name, //aqui estou pegando o name que veio no corpo da requisição
            age: req.body.age, //aqui estou pegando o age que veio no corpo da requisição
            email: req.body.email, //aqui estou pegando o email que veio no corpo da requisição
        }
    })
    res.status(201).json(user) // aqui estou enviando uma resposta pro frontend com o status 201 que significa criado e uma mensagem em formato json
})

//Agora criando uma rota do tipo put para atualizar um usuário existente, usei a extensão Thunder Client para testar a rota PUT como se fosse o frontend:
app.put('/usuarios/:id', async (req, res) => { // :id significa que o id vai ser um parâmetro dinâmico que vai ser passado na url

    const user = await prisma.user.update({   //aqui estou falando pro prisma criar um novo usuário na coleção user do banco de dados
        where: {
            id: req.params.id //aqui estou pegando o id que veio nos parâmetros da requisição
        },
        data: {            //aqui estou passando os dados do novo usuário

            name: req.body.name, //aqui estou pegando o name que veio no corpo da requisição
            age: req.body.age, //aqui estou pegando o age que veio no corpo da requisição
            email: req.body.email, //aqui estou pegando o email que veio no corpo da requisição
        }
    })
    res.status(200).json(user) // aqui estou enviando uma resposta pro frontend com o status 200 que significa atualizado e uma mensagem em formato json
})

//Agora criando uma rota do tipo delete para deletar um usuário existente, usei a extensão Thunder Client para testar a rota DELETE como se fosse o frontend:
app.delete('/usuarios/:id', async (req, res) => { // :id significa que o id vai ser um parâmetro dinâmico que vai ser passado na url)

    await prisma.user.delete({   //aqui estou falando pro prisma deletar um usuário na coleção user do banco de dados})
        where: {
            id: req.params.id //aqui estou pegando o id que veio nos parâmetros da requisição
        }
    })
    res.status(200).json({ message: "Usuário deletado com sucesso!" }) // aqui estou enviando uma resposta pro frontend com o status 200 que significa deletado e uma mensagem em formato json
})



app.listen(3000)   //aqui eu chamei a variável app.listen e passei a porta 3000 ou seja app está ouvindo a porta 3000. 
//listen= ouvir ou seja estamos subindo o servidor na porta 3000

