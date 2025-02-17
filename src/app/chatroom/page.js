"use client";
import React, { useEffect, useRef, useState } from 'react';
import styles from "./page.module.css";
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { disconnectSocket, initiateSocket } from '../../../utlis/socket';
import { db } from '../../../utlis/firebase'; // Import Firestore
import { collection, getDocs, addDoc, orderBy, query } from 'firebase/firestore';

function ChatRoom(props) {
    let socket = useRef(); 
    const [sentMessage, setSentMessage] = useState("");
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    const handleChange = (e) => {
        setSentMessage(e.target.value); 
    }

    const session = useSession({
        required: true,  
        onUnauthenticated() {
            redirect("/signin"); 
        },
    });

    // Fetch initial messages when the component mounts
    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const q = query(collection(db, "messages"), orderBy("timestamp"));
                const querySnapshot = await getDocs(q);
                const messagesList = querySnapshot.docs.map(doc => doc.data());
                setMessages(messagesList);  // Store fetched messages
                setLoading(false);  
            } catch (error) {
                console.error("Error fetching messages:", error);
            }
        };

        fetchMessages();

        socket.current = initiateSocket(); 

        socket.current.on("receiveMessage", (data) => {
            console.log("Received message:", data);
            setMessages((prev) => [...prev, data]);  
        });

        return () => {
            disconnectSocket();  
        }
    }, []);

    // Handle sending a message
    const handleSend = async () => {
        if (sentMessage.trim() === "") return;  

        // Emit the message via socket to the server
        socket.current.emit("sendMessage", sentMessage);

        // Save the message to Firestore via API
        try {
            const messageData = {
                message: sentMessage,
                sender: session.data.user.name, 
                timestamp: new Date(),
            };
            await addDoc(collection(db, "messages"), messageData); // Add message to Firestore
            setSentMessage(""); 
        } catch (error) {
            console.error("Error sending message:", error);
        }
    }

    return (
        <div className={styles.chatContainer}>
            {loading ? (
                <h4>Loading messages...</h4>  
            ) : (
                messages.map((message, index) => (
                    <div key={index} className={styles.message}>
                        <div className={styles.commentHeader}>
                            <h3>{message.sender}:</h3>
                            <h4>{message.message}</h4>
                        </div>
                    </div>
                ))
            )}

            <div className={styles.input}>
                <input
                    style={{
                        outline: "none", 
                        border: "none", 
                        backgroundColor: "transparent", 
                        borderBottom: "1px solid gray"
                    }}
                    type="text"
                    placeholder="Send a message"
                    value={sentMessage}
                    onChange={handleChange}  
                />
                <button onClick={handleSend}>Send</button> 
            </div>
        </div>
    );
}

export default ChatRoom;
