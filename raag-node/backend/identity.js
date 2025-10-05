// identity.js
const crypto = require("crypto");

// Generate a persistent keypair (for demo just in memory)
function generateKeyPair() {
  return crypto.generateKeyPairSync("ec", { namedCurve: "P-256" });
}

function signMessage(privateKey, message) {
  const sign = crypto.createSign("SHA256");
  sign.update(message);
  sign.end();
  return sign.sign(privateKey, "hex");
}

function verifyMessage(publicKey, message, signature) {
  const verify = crypto.createVerify("SHA256");
  verify.update(message);
  verify.end();
  return verify.verify(publicKey, signature, "hex");
}

module.exports = { generateKeyPair, signMessage, verifyMessage };
