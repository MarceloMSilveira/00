const express = require('express')
const cors = require('cors')

const app = express()
const port = 3000
let animals = []

const lion = {
    name:'Lion',
    fact:'Lions are fun!'
}

app.use(express.json()) // for parsing application/json
app.use(express.urlencoded({ extended: true })) // for parsing application/x-www-form-urlencoded
app.use(cors())

app.get('/', (req,res)=> res.send(`Hello World!`))

app.get('/animal', (req,res) => res.send(lion))

app.post('/add', (req, res) => {
  res.send('post received!')
})

app.post('/animal', (req,res)=> {
    console.log(`Aqui foi recebido: ${req.body.name}`)
    const animal = req.body
    animals.push(animal)
    //console.log(animals)
    res.send({'Dado enviado pelo servidor':animal.name})
})

app.listen(port, ()=> console.log(`App listenig on port: ${port}`))