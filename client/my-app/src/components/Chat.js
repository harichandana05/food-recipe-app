import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "../styles/Chat.css";

const Chat = () => {
  const [keyword, setKeyword] = useState("");
  const [users, setUsers] = useState([]); // search results
  const [recentUsers, setRecentUsers] = useState([]); // recent chats
  const [activeUser, setActiveUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);
  const location = useLocation();

  const myId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  // Check if we came from a "Message Author" button
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const userId = params.get("user");
    if (userId) {
      fetchUserById(userId);
    }
  }, [location]);

  const fetchUserById = async (id) => {
    try {
      const res = await fetch(`http://localhost:2000/auth/chat/users/${id}`, {
        headers: { Authorization: token },
      });
      if (res.ok) {
        const user = await res.json();
        setActiveUser(user);
        fetchMessages(user._id);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchRecentUsers = async () => {
    try {
      const res = await fetch(`http://localhost:2000/auth/chat/users/recent`, {
        headers: { Authorization: token },
      });
      if (res.ok) {
        setRecentUsers(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!keyword.trim()) {
      setUsers([]);
      return;
    }
    try {
      const res = await fetch(`http://localhost:2000/auth/chat/users/search?keyword=${keyword}`, {
        headers: { Authorization: token },
      });
      if (res.ok) {
        setUsers(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchMessages = async (friendId) => {
    if (!friendId) return;
    try {
      const res = await fetch(`http://localhost:2000/auth/chat/${friendId}`, {
        headers: { Authorization: token },
      });
      if (res.ok) {
        setMessages(await res.json());
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Refresh recent users list and messages
  useEffect(() => {
    fetchRecentUsers(); // initial fetch

    let interval = setInterval(() => {
      fetchRecentUsers();
      if (activeUser) fetchMessages(activeUser._id);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeUser) return;
    const text = newMessage;
    setNewMessage("");

    // Optimistically add to UI
    const tempMsg = { _id: Date.now(), senderId: myId, text, createdAt: new Date() };
    setMessages(prev => [...prev, tempMsg]);

    try {
      await fetch("http://localhost:2000/auth/chat/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: token,
        },
        body: JSON.stringify({ receiverId: activeUser._id, text }),
      });
      fetchMessages(activeUser._id);
      fetchRecentUsers(); // Refresh sidebar order
    } catch (err) {
      console.error("Error sending message", err);
    }
  };

  return (
    <div className="chat-container">
      <div className="chat-sidebar">
        <h3>🔍 Search Users</h3>
        <form onSubmit={handleSearch} className="chat-search">
          <input
            type="text"
            placeholder="Search by username..."
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />
          <button type="submit">Search</button>
        </form>
        
        <div className="chat-users-list">
          {!keyword.trim() ? (
            <>
              <h4 style={{ color: "var(--color-coffee)", fontSize: "0.9rem", padding: "0 1rem", marginBottom: "0.5rem" }}>📬 Recent Chats</h4>
              {recentUsers.length > 0 ? (
                recentUsers.map((u) => (
                  <div
                    key={u._id}
                    className={`chat-user-card ${activeUser?._id === u._id ? "active" : ""}`}
                    onClick={() => {
                      setActiveUser(u);
                      setMessages([]);
                    }}
                  >
                    <div className="user-avatar">👤</div>
                    <div className="user-name">{u.name}</div>
                  </div>
                ))
              ) : (
                <p className="no-users" style={{ padding: "0 1rem", color: "#888", fontSize: "0.9rem" }}>No recent messages yet.</p>
              )}
            </>
          ) : (
            <>
              <h4 style={{ color: "var(--color-coffee)", fontSize: "0.9rem", padding: "0 1rem", marginBottom: "0.5rem" }}>🔍 Search Results</h4>
              {users.length > 0 ? (
                users.map((u) => (
                  <div
                    key={u._id}
                    className={`chat-user-card ${activeUser?._id === u._id ? "active" : ""}`}
                    onClick={() => {
                      setActiveUser(u);
                      setMessages([]);
                    }}
                  >
                    <div className="user-avatar">👤</div>
                    <div className="user-name">{u.name}</div>
                  </div>
                ))
              ) : (
                <p className="no-users" style={{ padding: "0 1rem" }}>No chefs found 🧑‍🍳</p>
              )}
            </>
          )}
        </div>
      </div>

      <div className="chat-main">
        {activeUser ? (
          <>
            <div className="chat-header">
              <div className="user-avatar">👤</div>
              <h4>{activeUser.name}</h4>
              <span className="user-status">Recipe Discussion</span>
            </div>
            
            <div className="chat-messages">
              {messages.length === 0 && <p className="no-messages">Say hello to {activeUser.name}! 👋</p>}
              {messages.map((m) => {
                const isMe = String(m.senderId) === String(myId);
                return (
                  <div key={m._id} className={`chat-bubble-wrapper ${isMe ? "me" : "them"}`}>
                    <div className="chat-bubble">
                      <p>{m.text}</p>
                      <span className="chat-time">
                        {new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSendMessage} className="chat-input-area">
              <input
                type="text"
                placeholder="Ask about their recipes..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
              />
              <button type="submit">Send 🚀</button>
            </form>
          </>
        ) : (
          <div className="chat-empty-state">
            <h3>💬 Messages</h3>
            <p>Select a user from the sidebar to start a conversation about their recipes.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chat;
