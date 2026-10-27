const mongoose = require("mongoose");

const topicSchema = new mongoose.Schema(
  {
    course: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
    },

    topicName: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      trim: true,
      default: "",
    },

    order: {
      type: Number,
      required: true,
      min: 1,
    },
  },
  {
    timestamps: true,
  },
);

topicSchema.index({ course: 1, order: 1 }, { unique: true });

const Topic = mongoose.model("Topic", topicSchema);

module.exports = Topic;
