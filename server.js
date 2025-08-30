const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*"} // تبسيط التجربة
});

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("🔵 مستخدم متصل:", socket.id);

  socket.on("chatMessage", (payload) => {
    // payload: { name, text }
    io.emit("chatMessage", {
      name: payload?.name || "مجهول",
      text: payload?.text || "",
      at: new Date().toISOString()
    });
  });

  socket.on("disconnect", () => {
    console.log("🔴 مستخدم غادر:", socket.id);
  });
});

const PORT = process.env.PORT || 3000;
// استمع على جميع الواجهات لتعمل على Render و VPS
server.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 الخادم يعمل على http://localhost:${PORT}`);
});