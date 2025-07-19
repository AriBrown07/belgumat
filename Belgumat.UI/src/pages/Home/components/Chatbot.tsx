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

  const OPENROUTER_API_KEY = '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'; // 🔐 Твой ключ OpenRouter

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
          model: 'mistralai/mistral-small-3.2-24b-instruct:free',
          messages: [
            { role: 'system', content: 'Ты умный русскоязычный помощник. Отвечай кратко и понятно, используй списки и ссылки, если нужно.' },
            { role: 'user', content: userInput }
          ]
        })
      });

      const data = await res.json();
      return data.choices?.[0]?.message?.content?.trim() || 'Извините, я не смог сгенерировать ответ.';
    } catch (err) {
      console.error('Ошибка:', err);
      return 'Ошибка соединения с нейросетью.';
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
    if (confirm('Очистить историю чата?')) {
      setMessages([]);
      localStorage.removeItem('chatMessages');
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    localStorage.setItem('chatMessages', JSON.stringify(messages));
  }, [messages]);

  return (
    <Box sx={{
      position: 'fixed',
      bottom: '20rem',
      left: '1rem',
      display: 'flex',
      flexDirection: 'column',
      width: '350px',
      zIndex: 1000
    }}>
      {!isChatOpen && (
        <Box
          sx={{
            cursor: 'pointer',
            padding: '10px',
            backgroundColor: '#1976d2',
            color: 'white',
            borderRadius: '8px',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: 3,
            '&:hover': { backgroundColor: '#1565c0' }
          }}
          onClick={() => setIsChatOpen(true)}
        >
          <Avatar sx={{ bgcolor: '#1976d2', width: 32, height: 32, fontSize: '14px' }}>🤖</Avatar>
          <Typography variant="body2">Привет! Нажмите, чтобы начать общение</Typography>
        </Box>
      )}

      <Collapse in={isChatOpen}>
        <Box sx={{
          display: 'flex',
          flexDirection: 'column',
          height: '500px',
          border: '1px solid #ccc',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: 3,
          backgroundColor: '#fff'
        }}>
          {/* Header */}
          <Box sx={{
            backgroundColor: '#1976d2',
            color: 'white',
            padding: '10px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Avatar sx={{ bgcolor: '#1976d2', width: 32, height: 32, fontSize: '14px' }}>🤖</Avatar>
              <Typography variant="h6">Чат GPT</Typography>
            </Box>
            <Box>
              <IconButton onClick={clearChat} title="Очистить чат" size="small" sx={{ color: 'white', mr: 1 }}>
                <DeleteIcon fontSize="small" />
              </IconButton>
              <IconButton onClick={() => setIsChatOpen(false)} title="Закрыть" size="small" sx={{ color: 'white' }}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          {/* Chat Body */}
          <Box sx={{
            flex: 1,
            overflowY: 'auto',
            padding: '10px',
            backgroundColor: '#f9f9f9'
          }}>
            <List>
              {messages.map((msg, i) => (
                <ListItem
                  key={i}
                  sx={{
                    justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    alignItems: 'flex-start',
                    padding: '4px 8px'
                  }}
                >
                  {msg.sender === 'bot' && (
                    <Avatar sx={{ bgcolor: '#1976d2', mr: 1, width: 32, height: 32, fontSize: '14px' }}>🤖</Avatar>
                  )}
                  <Paper sx={{
                    padding: '8px 12px',
                    backgroundColor: msg.sender === 'user' ? '#1976d2' : '#fff',
                    color: msg.sender === 'user' ? '#fff' : '#000',
                    borderRadius: msg.sender === 'user' ? '18px 18px 0 18px' : '18px 18px 18px 0',
                    maxWidth: '70%',
                    wordBreak: 'break-word'
                  }}>
                    <ReactMarkdown>{msg.text}</ReactMarkdown>
                  </Paper>
                  {msg.sender === 'user' && (
                    <Avatar sx={{ bgcolor: '#4caf50', ml: 1, width: 32, height: 32, fontSize: '14px' }}>🧑</Avatar>
                  )}
                </ListItem>
              ))}
              {isTyping && (
                <ListItem sx={{ justifyContent: 'flex-start' }}>
                  <Typography variant="body2" color="textSecondary">Бот печатает...</Typography>
                </ListItem>
              )}
              <div ref={messagesEndRef} />
            </List>
          </Box>

          {/* Input Area */}
          <Box sx={{
            display: 'flex',
            flexDirection: 'column',
            padding: '10px',
            backgroundColor: '#fff',
            borderTop: '1px solid #ccc'
          }}>
            <Box sx={{ display: 'flex' }}>
              <TextField
                fullWidth
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Напишите сообщение..."
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                size="small"
              />
              <IconButton
                color="primary"
                onClick={handleSend}
                sx={{ marginLeft: '10px' }}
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
