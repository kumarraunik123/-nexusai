
const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema(
  {
    participants: {
      type: [
        {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
      ],
      validate: [
        {
          validator: function (value) {
            return value.length >= 2;
          },
          message: "A conversation must have at least two participants",
        },
        {
          validator: function (value) {
            return (
              new Set(value.map((id) => id.toString())).size === value.length
            );
          },
          message: "Duplicate participants are not allowed",
        },
      ],
    },

    isGroup: {
      type: Boolean,
      default: false,
    },

    groupName: {
      type: String,
      trim: true,
      maxlength: [100, "Group name cannot exceed 100 characters"],
      default: null,
    },

    groupAdmin: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    lastMessage: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Message",
      default: null,
    },
  },
  {
    timestamps: true,
    collection: "conversations",
  }
);

// Index for efficient participant-based conversation queries
conversationSchema.index({ participants: 1 });
module.exports = mongoose.model("Conversation", conversationSchema);
