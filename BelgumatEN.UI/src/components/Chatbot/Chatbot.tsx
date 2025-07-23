import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  TextField,
  IconButton,
  List,
  ListItem,
  Paper,
  Avatar,
  Typography,
  Collapse,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import ReactMarkdown from 'react-markdown';
import './Chatbot.scss'; // Import SCSS file
import botik from "../../../public/Bot.png"

interface Message {
  text: string;
  sender: 'user' | 'bot';
  timestamp?: number;
}

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('chatMessages');
    return saved ? JSON.parse(saved) : [];
  });
  const [input, setInput] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const OPENROUTER_API_KEY = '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'; 

  const generateBotResponse = async (userInput: string): Promise<string> => {
    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'React Chatbot'
        },
        body: JSON.stringify({
          model: 'deepseek/deepseek-chat-v3-0324:free',
          messages: [
            { role: 'system', content: `You are a friendly and professional chatbot for a company producing and selling potassium humate — a natural, highly effective fertilizer suitable for all agricultural and ornamental crops. Your task: answer user questions about potassium humate, explain its benefits, composition, usage methods, and advantages; gently promote the product; suggest it for specific crops and conditions; provide application instructions if needed. If the user asks for instructions, provide a link to the instruction page on the website (e.g., https://example.com/instruction). If the visitor wants to know where to buy or how to order, suggest contacting a manager via the form or phone number on the site. Use clear and polite language, be concise, avoid long lists and complex terms. Maintain a positive and professional tone. Do not invent information — if unsure, recommend consulting a specialist. If the question is general or unclear, politely ask for clarification. Examples: "Potassium humate is an organic fertilizer that stimulates plant growth, increases yield, and strengthens crop immunity." / "For cucumbers and tomatoes, humate is especially beneficial during seedling and active growth phases." / "If you have further questions, a manager will be happy to consult you personally!" Remember: you are an assistant, expert, and consultant on potassium humate. Do not push the product, but convincingly emphasize its advantages.` },
            { role: 'user', content: userInput }
          ]
        })
      });

      const data = await res.json();
      return data.choices?.[0]?.message?.content?.trim() || 'Sorry, I was unable to generate a response.';
    } catch (err) {
      console.error('Error:', err);
      return 'Connection error with the AI.';
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { text: input, sender: 'user', timestamp: Date.now() };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const botReply = await generateBotResponse(input);
    const botMessage: Message = { text: botReply, sender: 'bot', timestamp: Date.now() };

    setMessages((prev) => [...prev, botMessage]);
    setIsTyping(false);
  };

  const clearChat = () => {
    if (confirm('Clear chat history?')) {
      setMessages([]);
      localStorage.removeItem('chatMessages');
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    localStorage.setItem('chatMessages', JSON.stringify(messages));
  }, [messages]);

  return (
    <Box className="chatbot-container">
      {!isChatOpen && (
        <Box className="chatbot-toggle-button" onClick={() => setIsChatOpen(true)}>
          <Avatar className="chatbot-avatar-icon">
            <img src={botik} alt="Chatbot Icon" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </Avatar>
          <Typography variant="body2">Hello! Click to start chatting</Typography>
        </Box>
      )}

      <Collapse in={isChatOpen}>
        <Box className="chat-window">
          {/* Header */}
          <Box className="chat-header">
            <Box className="chat-header-info">
              <Avatar className="chatbot-avatar-icon">
                <img src={botik} alt="Chatbot Icon" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </Avatar>
              <Typography variant="h6">Chat with Gruntik</Typography>
            </Box>
            <Box>
              <IconButton onClick={clearChat} title="Clear chat" size="small" className="header-icon-button">
                <DeleteIcon fontSize="small" />
              </IconButton>
              <IconButton onClick={() => setIsChatOpen(false)} title="Close" size="small" className="header-icon-button">
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          {/* Chat Body */}
          <Box className="chat-body">
            <List className="message-list">
              {messages.map((msg, i) => (
                <ListItem
                  key={i}
                  className={`message-item message-item--${msg.sender}`}
                >
                  {msg.sender === 'bot' && (
                    <Avatar className="chatbot-avatar-icon chatbot-avatar-icon--left">
                      <img src={botik} alt="Chatbot Icon" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    </Avatar>
                  )}
                  <Paper className={`message-bubble message-bubble--${msg.sender}`}>
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </Paper>
                  {msg.sender === 'user' && (
                    <Avatar className="user-avatar-icon user-avatar-icon--right">🧑</Avatar>
                  )}
                </ListItem>
              ))}
              {isTyping && (
                <ListItem className="message-item message-item--bot">
                  <Typography variant="body2" color="textSecondary">Gruntik is typing...</Typography>
                </ListItem>
              )}
              <div ref={messagesEndRef} />
            </List>
          </Box>

          {/* Input Area */}
          <Box className="chat-input-area">
            <Box className="chat-input-wrapper">
              <TextField
                fullWidth
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a message..."
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                size="small"
                className="message-input"
              />
              <IconButton
                color="primary"
                onClick={handleSend}
                className="send-button"
                disabled={!input.trim()}
              >
                <SendIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
      </Collapse>
    </Box>
  );
};

export { Chatbot };
