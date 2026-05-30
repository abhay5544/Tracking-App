// const express = require("express");
// const app = express();
// const http = require("http");
// const socketio = require("socket.io");
// const server = http.createServer(app);
// const io = socketio(server);

// app.set("view engine", "ejs");
// app.set(express.static(path.join(_dirname, "public")))

// io.on("connection", function (socket) {
//   socket.on("send-location", function(data){
//      io.emit("receive-location", {id: socket.id, ...data});
//   })
//    console.log("connected");
   
// });

// app.get("/", (req, res) => {
//   res.send("hello");
// });

// app.listen(3000);


const express = require("express");
const app = express();
const http = require("http");
const socketio = require("socket.io");
const path = require("path");


const server = http.createServer(app);
const io = socketio(server);

app.set("view engine", "ejs");

// Static Files
app.use(express.static(path.join(__dirname, "public")));

// Socket Connection
// io.on("connection", function (socket) {
//   console.log("User Connected:", socket.id);

//   socket.on("send-location", function (data) {
//     io.emit("receive-location", {
//       id: socket.id,
//       ...data,
//     });
//   });

//   socket.on("disconnect", function () {
//     console.log("User Disconnected:", socket.id);
//   });
// });
io.on("connection", (socket) => {
  console.log("User Connected:", socket.id);

  socket.on("send-location", (data) => {
    io.emit("receive-location", {
      id: socket.id,
      ...data,
    });
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected:", socket.id);

    io.emit("user-disconnected", socket.id);
  });
});

// Home Route
app.get("/", (req, res) => {
  res.render("index");
});

// Start Server
server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});