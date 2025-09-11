const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, '../logs/app.log');

function log(message, level = 'INFO') {
  const timestamp = new Date().toISOString();
  const logMsg = `[${timestamp}] [${level}] ${message}\n`;
  fs.appendFileSync(logFile, logMsg);
  console.log(logMsg);
}

function logError(error) {
  log(error.stack || error.message, 'ERROR');
}

function logEvent(event) {
  log(event, 'EVENT');
}

module.exports = {
  log,
  logError,
  logEvent
};
