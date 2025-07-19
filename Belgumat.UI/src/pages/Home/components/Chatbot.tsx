import React, { useState, useRef, useEffect } from 'react';
import { 
  Box, 
  TextField, 
  IconButton, 
  List, 
  ListItem, 
  ListItemText, 
  Paper, 
  Avatar,
  Typography,
  Collapse
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';

interface Message {
  text: string;
  sender: 'user' | 'bot';
  timestamp?: number;
}

const Chatbot: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(() => {
    const savedMessages = localStorage.getItem('chatMessages');
    return savedMessages ? JSON.parse(savedMessages) : [
      { text: 'Привет! Нажмите на меня, чтобы начать общение', sender: 'bot', timestamp: Date.now() }
    ];
  });
  const [input, setInput] = useState('');
  const [currentPage, setCurrentPage] = useState('');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrentPage(window.location.pathname);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('chatMessages', JSON.stringify(messages));
  }, [messages]);

  const generateBotResponse = (userInput: string): string => {
    const lowerInput = userInput.toLowerCase();

    if (lowerInput.includes('привет')) return 'Привет! Чем могу помочь?';
    if (lowerInput.includes('спасибо')) return 'Пожалуйста!';
    if (lowerInput.includes('пока')) return 'До встречи!';

    if (currentPage.includes('/products')) {
      if (lowerInput.includes('цена')) return 'Цены указаны в карточках товаров.';
      if (lowerInput.includes('доставка')) return 'Доставка занимает 2-3 рабочих дня.';
    }

    if (currentPage.includes('/about')) {
      if (lowerInput.includes('команда')) return 'У нас дружная команда профессионалов!';
      if (lowerInput.includes('история')) return 'Компания основана в 2010 году.';
    }

    return 'Извините, я не понял вопрос. Можете уточнить?';
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = { 
      text: input, 
      sender: 'user',
      timestamp: Date.now() 
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const botResponse = generateBotResponse(input);
      const botMessage: Message = { 
        text: botResponse, 
        sender: 'bot',
        timestamp: Date.now() 
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 500);
  };

  const clearChat = () => {
    if (confirm('Очистить историю чата?')) {
      setMessages([{ text: 'Привет! Нажмите на меня, чтобы начать общение', sender: 'bot', timestamp: Date.now() }]);
      localStorage.removeItem('chatMessages');
    }
  };

  const getPageHints = () => {
    if (currentPage.includes('/products')) {
      return "Спросите о: 'цена', 'доставка', 'акции'";
    }
    if (currentPage.includes('/about')) {
      return "Спросите о: 'команда', 'история', 'контакты'";
    }
    return "Задайте ваш вопрос";
  };

  const toggleChat = () => {
    setIsChatOpen(!isChatOpen);
  };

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
      {/* Мини-чат (закрытое состояние) */}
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
            '&:hover': {
              backgroundColor: '#1565c0'
            }
          }}
          onClick={toggleChat}
        >
          <Avatar sx={{ 
            bgcolor: '#1976d2', 
            width: '32px', 
            height: '32px',
            fontSize: '14px'
          }}>
            B
          </Avatar>
          <Typography variant="body2">
            Привет! Нажмите, чтобы начать общение
          </Typography>
        </Box>
      )}

      {/* Основной чат (открытое состояние) */}
      <Collapse in={isChatOpen}>
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          height: '500px', 
          border: '1px solid #ccc',
          borderRadius: '8px',
          overflow: 'hidden',
          boxShadow: 3
        }}>
          {/* Заголовок */}
          <Box sx={{ 
            backgroundColor: '#1976d2', 
            color: 'white', 
            padding: '10px', 
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Avatar sx={{ 
                bgcolor: '#1976d2', 
                width: '32px', 
                height: '32px',
                fontSize: '14px'
              }}>
                B
              </Avatar>
              <Typography variant="h6">Чат-бот</Typography>
            </Box>
            
            <Box>
              <IconButton 
                color="inherit" 
                onClick={clearChat}
                title="Очистить историю"
                size="small"
                sx={{ mr: 1 }}
              >
                🗑️
              </IconButton>
              <IconButton 
                color="inherit" 
                onClick={toggleChat}
                title="Закрыть чат"
                size="small"
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          </Box>

          {/* История сообщений */}
          <Box sx={{ 
            flex: 1, 
            overflowY: 'auto', 
            padding: '10px',
            backgroundColor: '#f9f9f9'
          }}>
            <List>
              {messages.map((msg) => (
                <ListItem 
                  key={msg.timestamp} 
                  sx={{ 
                    justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                    alignItems: 'flex-start',
                    padding: '4px 8px'
                  }}
                >
                  {msg.sender === 'bot' && (
                    <Avatar sx={{ 
                      bgcolor: '#1976d2', 
                      marginRight: '10px',
                      width: '32px', 
                      height: '32px',
                      fontSize: '14px'
                    }}>
                      B
                    </Avatar>
                  )}
                  <Paper sx={{ 
                    padding: '8px 12px',
                    backgroundColor: msg.sender === 'user' ? '#1976d2' : '#fff',
                    color: msg.sender === 'user' ? '#fff' : '#000',
                    borderRadius: msg.sender === 'user' ? '18px 18px 0 18px' : '18px 18px 18px 0',
                    maxWidth: '70%',
                    wordBreak: 'break-word'
                  }}>
                    <ListItemText primary={msg.text} />
                  </Paper>
                  {msg.sender === 'user' && (
                    <Avatar sx={{ 
                      bgcolor: '#4caf50', 
                      marginLeft: '10px',
                      width: '32px', 
                      height: '32px',
                      fontSize: '14px'
                    }}>
                      U
                    </Avatar>
                  )}
                </ListItem>
              ))}
              <div ref={messagesEndRef} />
            </List>
          </Box>

          {/* Подсказки и поле ввода */}
          <Box sx={{ 
            display: 'flex', 
            flexDirection: 'column',
            padding: '10px', 
            backgroundColor: '#fff',
            borderTop: '1px solid #ccc'
          }}>
            <Typography variant="caption" sx={{ 
              color: '#666', 
              mb: 1,
              fontStyle: 'italic'
            }}>
              {getPageHints()}
            </Typography>
            
            <Box sx={{ display: 'flex' }}>
              <TextField
                fullWidth
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Напишите сообщение..."
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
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