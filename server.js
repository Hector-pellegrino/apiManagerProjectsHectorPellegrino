const jsonServer = require('json-server')
const cors = require('cors')
const server = jsonServer.create()
const router = jsonServer.router('db.json')
const middlewares = jsonServer.defaults()

server.use(middlewares)
server.use(cors())
server.use(jsonServer.bodyParser)

const PORT = process.env.PORT || 5000
server.use(router)
server.listen(PORT, () => console.log(`JSON Server rodando na porta ${PORT}`))
