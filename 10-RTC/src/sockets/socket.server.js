import { Server } from "socket.io";

export default function intializeSocket(httpServer) {
    
    const io = new Server(httpServer) // io-> whole server 

    io.on('connection', (socket) => {
        console.log('A user connected: ', socket.id)

        socket.on('disconnect', () => { // on -> event ko listen krna
            console.log('A user disconnected: ', socket.id)
        })

        socket.on('elon', (msg) => { // custom event.
            console.log(msg)
            socket.broadcast.emit('musk', 'Hello from server via socket') 
        })

    })
}
