import { WebSocketServer } from "ws";
// importing websocketserver class from ws library
const wss = new WebSocketServer({ port: 8080 });
//creating a new webscoket server, listening on port 8080,craeting an object called wss of class websocketserver
//event listener,runs when new client connects to server 
wss.on("connection", function (socket) {
    console.log("user connected");
    // setInterval(()=>{
    //     socket.send("current price of solana is "+Math.random())
    // },500)
    // send this from the socket-
    // socket.send("user connected")
    // on getting the message-
    socket.on("message", (e) => {
        if (e.toString() === "ping")
            socket.send("pong");
        else
            socket.send("Send Me A { ping }");
    });
});
//# sourceMappingURL=index.js.map