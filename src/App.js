
import React, { useState } from "react";
import { Mail, Trash, Check } from "lucide-react";
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    {
      id: "1",
      sender: "Alex Johnson",
      subject: "Project Update",
      preview: "Here's the latest progress on the design system implementation. We've completed 75% of the components.",
      time: "10:30 AM",
      read: false,
    },
    {
      id: "2",
      sender: "Marketing Team",
      subject: "Weekly Newsletter",
      preview: "This week's top stories and announcements from our marketing campaigns and upcoming events.",
      time: "9:15 AM",
      read: true,
    },
    {
      id: "3",
      sender: "Sarah Miller",
      subject: "Meeting Reschedule",
      preview: "Let's move our meeting to tomorrow at 2 PM. The conference room has been booked accordingly.",
      time: "Yesterday",
      read: false,
    },
    {
      id: "4",
      sender: "Tech Support",
      subject: "Security Update",
      preview: "Important security patches have been released. Please update your systems before Friday.",
      time: "Yesterday",
      read: true,
    },
    {
      id: "5",
      sender: "David Wilson",
      subject: "Feedback Request",
      preview: "Could you review the new user onboarding flow? We've made significant improvements based on user testing.",
      time: "May 15",
      read: false,
    },
  ]);

  const toggleReadStatus = (id) => {
    setMessages(messages.map(msg => 
      msg.id === id ? { ...msg, read: !msg.read } : msg
    ));
  };

  const deleteMessage = (id) => {
    setMessages(messages.filter(msg => msg.id !== id));
  };

  const unreadCount = messages.filter(msg => !msg.read).length;

  return (
    <div className="app-container">
      <div className="header">
        <h1>ReachInbox</h1>
        <p>Manage your messages efficiently</p>
      </div>

      <div className="inbox-header">
        <div className="inbox-title">
          <Mail size={24} />
          <span>Inbox</span>
          <span className="badge">{unreadCount} unread</span>
        </div>
        <div className="message-count">
          {messages.length} messages
        </div>
      </div>

      <div className="message-list">
        {messages.length === 0 ? (
          <div className="empty-state">
            <Mail size={48} className="empty-icon" />
            <h3>Your inbox is empty</h3>
            <p>No messages to display</p>
          </div>
        ) : (
          messages.map((message) => (
            <div 
              key={message.id} 
              className={`message-item ${!message.read ? 'unread' : ''}`}
            >
              <div className="avatar">
                {message.sender.charAt(0)}
              </div>
              
              <div className="message-content">
                <div className="sender-info">
                  <div>
                    <span className="sender-name">{message.sender}</span>
                    {!message.read && <span className="unread-dot"></span>}
                  </div>
                  <div className="time">{message.time}</div>
                </div>
                
                <div className="subject">{message.subject}</div>
                <div className="preview">{message.preview}</div>
              </div>
              
              <div className="actions">
                <button
                  onClick={() => toggleReadStatus(message.id)}
                  className="action-btn read"
                  aria-label={message.read ? "Mark as unread" : "Mark as read"}
                >
                  <Check size={18} />
                </button>
                
                <button
                  onClick={() => deleteMessage(message.id)}
                  className="action-btn delete"
                  aria-label="Delete message"
                >
                  <Trash size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="footer">
        <p>© 2023 ReachInbox - All rights reserved</p>
      </div>
    </div>
  );
}

export default App;