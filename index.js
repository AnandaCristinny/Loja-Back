const express = require('express')
const cors = require('cors')
const app = express()
app.use(cors())
const port = 3000

const produtos = [{
    id: 0,
    nome: 'Smartphone Motorola G85',
    marca: 'Motorola',
    preco: 1800.00,
    quantidade: 50
},
{
    id: 1,
    nome: 'TV Lg 42 polegadas',
    marca: 'LG',
    preco: 1499.99,
    quantidade: 12
},
{
    id: 2,
    nome: 'Geladeira Brastemp Frost Free 375L',
    marca: 'Brastemp',
    preco: 2800.00,
    quantidade: 10
},
{
    id: 3,
    nome: 'Micro-ondas Electrolux 30L',
    marca: 'Electrolux',
    preco: 650.00,
    quantidade: 25
},
{
    id: 4,
    nome: 'Smartwatch Samsung Galaxy Watch 5',
    marca: 'Samsung',
    preco: 1299.99,
    quantidade: 40
}
]

app.get('/', (req, res) => {
  res.redirect('/produtos')
})

app.get('/produtos', (req, res) => {
  res.json(produtos)
})

app.get('/produtos/:id', (req, res) => {
    const id = +req.params.id
    if (req.params.id && id >= 0) {
        const prod = produtos.find(p => p.id === id)
        if (prod) { 
          res.json(prod) 
        } else {
          res.json({})
        }
    } else {
      res.json({})
    }
})

app.get('/produtos/:id/preco', (req, res) => {
    const id = +req.params.id
    if (req.params.id && id >= 0) {
        const prod = produtos.find(p => p.id === id)
        if (prod) { 
          res.json(prod.preco) 
        } else {
          res.json({})
        }
    } else{
      res.json({})
    }
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

