const { Server, Socket } = require("socket.io");


const initializeSocket = (server) =>{
    const io = Server(server,{
        cors: {
            origin:"http://localhost:5173"
        }
    });

    io.on("connections",(socket) =>{
        socket.on("joinChat",()=>{});
        socket.on("sendMessage",()=>{});
        socket.on("disconnect",()=>{});
        
    })

}
