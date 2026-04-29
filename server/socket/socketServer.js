const socketIO = require("socket.io");

let io;

const onlineUsers = new Map();

const initializeSocket = (server) => {

  io = socketIO(server, {
    cors: {
      origin: "*",
    },
  });

  io.on("connection", (socket) => {

    console.log(
      "User Connected:",
      socket.id
    );

    // JOIN
    socket.on("join", (userId) => {

      onlineUsers.set(
        userId,
        socket.id
      );

      console.log(
        "Joined:",
        userId
      );
    });

    // SEND MESSAGE
    socket.on(
      "sendMessage",
      (messageData) => {

        const receiverSocketId =
          onlineUsers.get(
            messageData.receiverId
          );

        if (receiverSocketId) {

          io.to(
            receiverSocketId
          ).emit(
            "receiveMessage",
            messageData
          );
        }
      }
    );

    // DISCONNECT
    socket.on(
      "disconnect",
      () => {
        console.log(
          "Disconnected:",
          socket.id
        );
      }
    );
  });
};

module.exports = {
  initializeSocket,
};