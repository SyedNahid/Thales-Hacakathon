const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const { signMessage, verifyMessage } = require("./identity");
const { demoData, privateKey, publicKey } = require("./demoData");
const detector = require("./detector");
const ledger = require("./ledger");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3001", // allow React frontend
    methods: ["GET", "POST"],
    credentials: true,
  },
});

io.on("connection", (socket) => {
  console.log("Dashboard connected ✅");

  let i = 0;
  setInterval(() => {
    const msg = demoData[i % demoData.length];
    const json = JSON.stringify(msg);

    // Sign & verify
    const sig = signMessage(privateKey, json);
    const verified = verifyMessage(publicKey, json, sig);

    // Detect anomalies
    const alerts = detector.check(msg);

    // Save to ledger
    ledger.append(json, sig);

    // Emit to dashboard
    socket.emit("telemetry", { msg, sig, verified, alerts });

    i++;
  }, 2000);
});

server.listen(3000, () => console.log("Backend running on http://localhost:3000"));
