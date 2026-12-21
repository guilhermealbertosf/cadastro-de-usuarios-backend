import express from 'express'
import cors from 'cors'
import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();


const app = express()
app.use(express.json())
app.use(cors()) //em um ambiente empresarial, por exemplo você deve configurar para somente o front do seu site acessar, aqui eu tô só testando então vou deixar assim.


app.post('/usuarios', async (req, res) => {

   await prisma.user.create({

      data: {
         email: req.body.email,
         name: req.body.name,
         age: req.body.age
      }
   })
   res.status(201).json(req.body)
})



app.get('/usuarios', async (req, res) => {
   let users = []

   if (req.query) {
      users = await prisma.user.findMany({
         where: {
            name: req.query.name,
            email: req.query.email,
            age: req.query.age ? Number(req.query.age) : undefined,
         }
      })
   } else {
      users = await prisma.user.findMany()
   }

   res.status(200).json(users)
})


app.put('/usuarios/:id', async (req, res) => {

   await prisma.user.update({
      where: {
         id: req.params.id
      },
      data: {
         email: req.body.email,
         name: req.body.name,
         age: req.body.age
      }
   })
   res.status(201).json(req.body)
})


app.delete('/usuarios/:id', async (req, res) => {
   await prisma.user.delete({
      where: {
         id: req.params.id,
      },
   })

   res.status(200).json({ message: 'Usuario deletado com sucesso!' })
})

app.listen(3000)

