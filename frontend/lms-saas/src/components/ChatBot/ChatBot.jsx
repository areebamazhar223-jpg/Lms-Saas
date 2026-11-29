import { useEffect, useRef, useState } from 'react';
import { BookOpen, Bot, GraduationCap, Maximize2, MessageCircle, Minimize2, Send, X } from 'lucide-react';
import './ChatBot.css';

const knowledgeBase = [
  {
    keywords: ['courses', 'course', 'learning', 'classes'],
    response: 'LearnSmart offers courses in web development, mobile apps, UI/UX design, data science, digital marketing, and cloud computing. Which area would you like to explore?',
  },
  {
    keywords: ['price', 'pricing', 'cost', 'free', 'paid', 'fee'],
    response: 'Some courses are free, and premium courses range from Rs. 5,999 to Rs. 15,999. Courses include lifetime access, and discounts may be available. Which course are you considering?',
  },
  {
    keywords: ['enroll', 'sign up', 'register', 'join', 'start'],
    response: 'Create an account, choose a course, and select Enroll on its course page. If it is a paid course, complete checkout and you can start learning right away.',
  },
  {
    keywords: ['payment', 'pay', 'card', 'jazzcash', 'credit', 'debit'],
    response: 'Available payment options are shown at checkout. If a payment does not go through, contact support@learnsmart.com and include the course name and transaction details.',
  },
  {
    keywords: ['certificate', 'certified', 'completion', 'credential'],
    response: 'Complete the course requirements to earn your certificate. You can view and share eligible certificates from your student dashboard.',
  },
  {
    keywords: ['refund', 'money back', 'return', 'cancel'],
    response: 'For help with a refund or cancellation, email support@learnsmart.com with your account email and course name so the team can review your request.',
  },
  {
    keywords: ['help', 'support', 'contact', 'issue', 'problem', 'technical'],
    response: 'Our support team can help at support@learnsmart.com. Share what happened and the email address on your account.',
  },
  {
    keywords: ['instructor', 'teacher', 'author', 'expert'],
    response: 'LearnSmart courses are taught by instructors with practical experience in their subject areas. You can find instructor details on each course page.',
  },
];

const quickReplies = [
  { label: 'Explore courses', icon: BookOpen, question: 'What courses do you offer?' },
  { label: 'How to enroll', icon: GraduationCap, question: 'How do I enroll?' },
  { label: 'Pricing', icon: '₨', question: 'What is the pricing?' },
];

function getResponse(question) {
  const message = question.toLowerCase();
  return knowledgeBase.find(({ keywords }) => keywords.some((keyword) => message.includes(keyword)))?.response
    ?? 'I don’t have that detail yet. Send a note to support@learnsmart.com and the team can help.';
}

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Hi! I’m your LearnSmart assistant. What can I help you with?', sender: 'bot', timestamp: new Date() },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = (question) => {
    const text = question.trim();
    if (!text || isLoading) return;

    setMessages((current) => [...current, { id: Date.now(), text, sender: 'user', timestamp: new Date() }]);
    setInput('');
    setIsLoading(true);
    window.setTimeout(() => {
      setMessages((current) => [...current, {
        id: Date.now(), text: getResponse(text), sender: 'bot', timestamp: new Date(),
      }]);
      setIsLoading(false);
    }, 450);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    sendMessage(input);
  };

  if (!isOpen) {
    return (
      <button className="chatbot-toggle" onClick={() => setIsOpen(true)} aria-label="Open LearnSmart chat">
        <MessageCircle size={23} />
        <span>Ask us</span>
      </button>
    );
  }

  return (
    <section className={`chatbot-container${isMinimized ? ' minimized' : ''}`} aria-label="LearnSmart chat assistant">
      <header className="chatbot-header">
        <div className="chatbot-brand-mark"><Bot size={21} /></div>
        <div className="header-text">
          <h2>LearnSmart assistant</h2>
          <p><span className="chatbot-status-dot" /> Here to help you learn</p>
        </div>
        <div className="header-actions">
          <button onClick={() => setIsMinimized((value) => !value)} aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}>
            {isMinimized ? <Maximize2 size={17} /> : <Minimize2 size={17} />}
          </button>
          <button onClick={() => setIsOpen(false)} aria-label="Close chat"><X size={18} /></button>
        </div>
      </header>

      {!isMinimized && <>
        <div className="chatbot-context"><span>LEARNSMART SUPPORT</span><span>Usually replies instantly</span></div>
        <div className="chatbot-messages" aria-live="polite">
          {messages.map((message) => (
            <article key={message.id} className={`message ${message.sender}`}>
              {message.sender === 'bot' && <div className="message-avatar"><Bot size={16} /></div>}
              <div className="message-content">
                <div className="message-bubble">{message.text}</div>
                <time className="message-time">{message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
              </div>
            </article>
          ))}
          {isLoading && <article className="message bot"><div className="message-avatar"><Bot size={16} /></div><div className="message-bubble typing" aria-label="Assistant is typing"><i /><i /><i /></div></article>}
          {messages.length === 1 && <div className="quick-replies">
            <p>POPULAR QUESTIONS</p>
            {quickReplies.map(({ label, icon: Icon, question }) => (
              <button key={label} onClick={() => sendMessage(question)}>
                {typeof Icon === 'string' ? <span className="quick-reply-symbol">{Icon}</span> : <Icon size={16} />}
                {label}<span aria-hidden="true">↗</span>
              </button>
            ))}
          </div>}
          <div ref={messagesEndRef} />
        </div>
        <form onSubmit={handleSubmit} className="chatbot-input">
          <input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Write your message…" disabled={isLoading} aria-label="Message LearnSmart assistant" />
          <button type="submit" disabled={isLoading || !input.trim()} aria-label="Send message"><Send size={17} /></button>
        </form>
        <div className="chatbot-footer">LearnSmart · Your learning, supported</div>
      </>}
    </section>
  );
}
