// detector.js
function check(msg) {
  const alerts = [];
  // Example rule: GPS jump > 50 units
  if (Math.abs(msg.gps_jump || 0) > 50) alerts.push("GPS spoof detected");
  if (msg.adversarial_flag) alerts.push("Adversarial input detected");
  return alerts;
}

module.exports = { check };
