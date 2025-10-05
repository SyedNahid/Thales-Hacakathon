// demoData.js
const { generateKeyPair } = require("./identity");

const { privateKey, publicKey } = generateKeyPair();

// Fake telemetry frames (cycling every 2s)
const demoData = [
  { droneId: "D1", lat: 12.34, lon: 56.78, gps_jump: 0, adversarial_flag: false },
  { droneId: "D2", lat: 12.40, lon: 56.82, gps_jump: 100, adversarial_flag: false }, // GPS spoof
  { droneId: "D3", lat: 12.50, lon: 56.90, gps_jump: 0, adversarial_flag: true },   // Adversarial attack
  { droneId: "D4", lat: 12.60, lon: 57.00, gps_jump: 0, adversarial_flag: false }
];

module.exports = { demoData, privateKey, publicKey };
