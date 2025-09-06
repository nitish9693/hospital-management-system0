const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema(
  {
    user_id: {
      type: String
    },
    message: {
      type: String
    },
    status: {
      type: String,
      enum: ["unread", "read"]
    }
  },
  {
    timestamps: true, 
  }
);

const Notifications = mongoose.model("Notification", notificationSchema);

module.exports = Notifications;