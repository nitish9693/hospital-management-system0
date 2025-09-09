const Notification = require('../models/Notification');

async function createNotification(userId, message, type = 'info') {
  return await Notification.create({
    userId,
    message,
    type,
    isRead: false
  });
}

async function getUserNotifications(userId) {
  return await Notification.find({ userId }).sort({ createdAt: -1 });
}

module.exports = {
  createNotification,
  getUserNotifications
};
