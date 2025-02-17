import { connectToDB } from '../../../utils/connectMongo';
import Message from '../../../models/Message';

export async function GET(req, res) {
    try {
        await connectToDB();
        const messages = await Message.find().sort({ createdAt: 1 }); // Sort messages in ascending order
        res.status(200).json({ messages });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching messages', error });
    }
}

export async function POST(req, res) {
    try {
        await connectToDB();
        const { message, sender } = req.body;
        const newMessage = new Message({
            message,
            sender,
            createdAt: new Date(),
        });

        await newMessage.save();

        // Broadcast the message to other connected clients via socket
        res.status(201).json({ message: 'Message sent', data: newMessage });
    } catch (error) {
        res.status(500).json({ message: 'Error sending message', error });
    }
}
