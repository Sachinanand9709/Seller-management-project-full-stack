import React, { useState, useRef, useEffect } from 'react';
import './Chatbot.css';

const QUICK_REPLIES = [
  'Show top sellers',
  'How to add a review?',
  'Best rated products',
  'Contact support',
];

async function callClaudeAPI(messages) {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        system: `You are SellerHub Assistant, a helpful AI chatbot for the SellerHub seller management platform. 
You help users with:
- Finding and filtering sellers by name, category, rating
- Understanding how to submit product/seller reviews
- Navigating the dashboard, analytics, products, and reviews pages
- Answering questions about sellers, products, ratings
Keep responses concise, friendly, and helpful. Use emojis where appropriate.`,
        messages: messages
      })
    });
    const data = await response.json();
    return data.content?.[0]?.text || "Sorry, I couldn't process that. Please try again.";
  } catch {
    return "I'm having trouble connecting right now. Try asking about sellers, reviews, or products!";
  }
}

function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "👋 Hi! I'm your SellerHub Assistant. Ask me about sellers, products, reviews, or how to use the platform!" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(0);
  const bottomRef = useRef(null);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 50);
    }
  }, [open, messages]);

  const sendMessage = async (text) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput('');

    const userMsg = { role: 'user', content: msg };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    const apiMessages = newMessages.map(m => ({ role: m.role, content: m.content }));
    const reply = await callClaudeAPI(apiMessages);
    setMessages(prev => [...prev, { role: 'assistant', content: reply }]);
    setLoading(false);
    if (!open) setUnread(n => n + 1);
  };

  return (
    <>
      {/* Floating button */}
      <button className={`chat-fab ${open ? 'open' : ''}`} onClick={() => setOpen(!open)} title="SellerHub Assistant">
        {open ? '✕' : '🤖'}
        {!open && unread > 0 && <span className="chat-badge">{unread}</span>}
      </button>

      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-avatar">🤖</div>
            <div>
              <div className="chat-title">SellerHub Assistant</div>
              <div className="chat-status">● Online</div>
            </div>
            <button className="chat-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          <div className="chat-messages">
            {messages.map((m, i) => (
              <div key={i} className={`chat-msg ${m.role}`}>
                {m.role === 'assistant' && <div className="msg-avatar">🤖</div>}
                <div className="msg-bubble">{m.content}</div>
              </div>
            ))}
            {loading && (
              <div className="chat-msg assistant">
                <div className="msg-avatar">🤖</div>
                <div className="msg-bubble typing"><span /><span /><span /></div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="quick-replies">
            {QUICK_REPLIES.map((q, i) => (
              <button key={i} className="quick-btn" onClick={() => sendMessage(q)}>{q}</button>
            ))}
          </div>

          <div className="chat-input-row">
            <input
              className="chat-input"
              placeholder="Ask anything..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              disabled={loading}
            />
            <button className="chat-send" onClick={() => sendMessage()} disabled={loading || !input.trim()}>→</button>
          </div>
        </div>
      )}
    </>
  );
}

export default Chatbot;
