import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './Chat.css';

const Chat = () => {
  const { userId } = useParams(); 

  const [conversations, setConversations] = useState([
    { id: 1, name: 'A', lastMessage: '...' },
    { id: 2, name: 'B', lastMessage: '...' },
    { id: 3, name: 'C', lastMessage: '...' },
  ]);

  const [selectedChat, setSelectedChat] = useState(null);

  useEffect(() => {
    if (userId) {
      const chat = conversations.find((c) => c.id === parseInt(userId));
      if (chat) setSelectedChat(chat);
    }
  }, [userId, conversations]);

  return (
    <div className="chat-page">
      <div className="chat-sidebar">
        <h2>Messages</h2>
        <ul>
          {conversations.map((chat) => (
            <li key={chat.id} onClick={() => setSelectedChat(chat)} className={selectedChat?.id === chat.id ? 'active' : ''}>
              <h3>{chat.name}</h3>
              <p>{chat.lastMessage}</p>
            </li>
            
          ))}
        </ul>
      </div>

      <div className="chat-window">
        {selectedChat ? (
          <>
            <div className="chat-header">
              <h3>{selectedChat.name}</h3>
            </div>
            <div className="chat-messages">
              <p><b>{selectedChat.name}:</b> {selectedChat.lastMessage}</p>
            </div>
            <div className="chat-input">
              <input type="text" placeholder="Type a message..." />
              <button>Send</button>
            </div>
          </>
        ) : (
          <div className="no-chat">
            <p>Select a conversation to start chatting</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
