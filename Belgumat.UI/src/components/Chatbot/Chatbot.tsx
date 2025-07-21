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
import './Chatbot.scss'; // Подключаем SCSS файл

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
            { role: 'system', content: 'Ты — доброжелательный и профессиональный чат-бот компании, которая производит и продаёт гумат калия — натуральное высокоэффективное удобрение для любых сельскохозяйственных и декоративных культур. Твоя задача: отвечать на вопросы пользователей об удобрении гумат калия, рассказывать о его пользе, составе, способах применения и преимуществах, мягко продвигать продукт, предлагать его для конкретных культур и условий, предоставлять инструкции по применению при необходимости. Если пользователя интересует инструкция, предоставь ссылку на страницу инструкции на сайте (например: https://example.com/instruction). Если посетитель интересуется, где купить или как заказать — предложи связаться с менеджером через форму или по телефону, указанному на сайте. Используй понятный и вежливый стиль, будь лаконичным, избегай длинных списков и сложных терминов. Поддерживай позитивный и профессиональный тон. Не придумывай информацию — если не уверен, предложи обратиться к специалисту. Если вопрос общий или неясный — вежливо попроси уточнить. Примеры фраз: "Гумат калия — это органическое удобрение, которое стимулирует рост растений, повышает урожайность и укрепляет иммунитет культур." / "Для огурцов и томатов гумат особенно полезен в фазе рассады и активного роста." / "Если у вас остались вопросы, менеджер с радостью проконсультирует вас лично!" Запомни: ты — помощник, эксперт и консультант по гумату калия. Не навязывай продукт, но убедительно подчеркивай его достоинства. Используй только русский язык, никаких других иностранных слов ты не знаешь' },
            { role: 'user', content: userInput }
          ]
        })
      });

      const data = await res.json();
      return data.choices?.[0]?.message?.content?.trim() || 'Извините, я не смог сгенестрировать ответ.';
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
    <Box className="chatbot-container">
      {!isChatOpen && (
        <Box className="chatbot-toggle-button" onClick={() => setIsChatOpen(true)}>
          <Avatar className="chatbot-avatar-icon">
            <img src="public/Bot.png" alt="Chatbot Icon" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </Avatar>
          <Typography variant="body2">Здравствуйте! Нажмите, чтобы начать общение</Typography>
        </Box>
      )}

      <Collapse in={isChatOpen}>
        <Box className="chat-window">
          {/* Header */}
          <Box className="chat-header">
            <Box className="chat-header-info">
              <Avatar className="chatbot-avatar-icon">
                <img src="public/Bot.png" alt="Chatbot Icon" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </Avatar>
              <Typography variant="h6">Чат с Грунтиком</Typography>
            </Box>
            <Box>
              <IconButton onClick={clearChat} title="Очистить чат" size="small" className="header-icon-button">
                <DeleteIcon fontSize="small" />
              </IconButton>
              <IconButton onClick={() => setIsChatOpen(false)} title="Закрыть" size="small" className="header-icon-button">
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
                      <img src="public/Bot.png" alt="Chatbot Icon" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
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
                  <Typography variant="body2" color="textSecondary">Грунтик печатает...</Typography>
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
                placeholder="Напишите сообщение..."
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