import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema(
    {
        message: String,
        sender: String,
        createdAt: {
            type: Date,
            default: Date.now,
        },
    },
    { timestamps: true }
);

const Message = mongoose.models.Message || mongoose.model('Message', messageSchema);

export default Message;
