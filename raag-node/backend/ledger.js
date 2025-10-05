// ledger.js
const Database = require("better-sqlite3");
const db = new Database("ledger.db");

// init table
db.prepare(
  "CREATE TABLE IF NOT EXISTS ledger (id INTEGER PRIMARY KEY, timestamp TEXT, message TEXT, signature TEXT)"
).run();

function append(message, signature) {
  db.prepare("INSERT INTO ledger (timestamp, message, signature) VALUES (?, ?, ?)")
    .run(new Date().toISOString(), message, signature);
}

function all() {
  return db.prepare("SELECT * FROM ledger").all();
}

module.exports = { append, all };
