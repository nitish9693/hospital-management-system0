





const logger = require('../config/logger'); //  logger.js

const errorHandler = (err, req, res, next) => {
  console.error("🔥 Error Middleware Triggered:", err.stack || err);

  logger.error(err.stack || err.message || err);

  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
    stack: process.env.NODE_ENV === "production" ? null : err.stack
  });
};

module.exports = { errorHandler };
