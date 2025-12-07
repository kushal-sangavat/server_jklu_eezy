import mongoose from 'mongoose';

const laundrySchema = new mongoose.Schema({
    cardNumber: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    weight: { type: Number, required: true },

    status: {
        type: String,
        enum: ["pending", "in-progress", "done", "completed"],
        default: "pending"
    },

    usedCount: { type: Number, default: 0 },
}, {
    timestamps: true
});

export default mongoose.model("Laundry", laundrySchema);
