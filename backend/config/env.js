require('dotenv').config();  // Loads variables from a .env file

module.exports = {
  NODE_ENV: process.env.NODE_ENV || 'development',

  PORT: process.env.PORT || 5000,

  DB: {
    HOST: process.env.DB_HOST || 'localhost',
    PORT: process.env.DB_PORT || 5000,
    USER: process.env.DB_USER || 'hms_user',
    PASSWORD: process.env.DB_PASSWORD || 'securepassword',
    NAME: process.env.DB_NAME || 'hospitalDB'
  },

  JWT_SECRET: process.env.JWT_SECRET || 'supersecretkey',

  LOG_LEVEL: process.env.LOG_LEVEL || 'info'
};
