const { Server, Socket } = require("socket.io");


const initializeSocket = (server) =>{
    const io = new Server(server,{
        cors: {
            origin:"http://localhost:5173",
        }
    });

    io.on("connection",(socket) =>{
        socket.on("joinChat",()=>{
            console.log("Connection established");
        });
        socket.on("sendMessage",()=>{});
        socket.on("disconnect",()=>{});
        
    })
}

module.exports = {initializeSocket}
