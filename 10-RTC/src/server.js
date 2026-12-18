import app from './app/app.js'
import { createServer } from 'node:http'
import intializeSocket from './sockets/socket.server.js'

const httpServer = createServer(app)

intializeSocket(httpServer)

httpServer.listen(3000, () => {
    console.log('Server is listening on port 3000')
})