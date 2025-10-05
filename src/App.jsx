import React, { useState } from 'react';
import './App.css';

export default function ChatbotBallonDor() {
  const [messages, setMessages] = useState([
    { type: 'bot', text: "Salut ! 👋 Je suis ton assistant pour tout savoir sur le Ballon d'Or 2025 ! N'hésite pas à me poser tes questions 😊" }
  ]);
  const [input, setInput] = useState('');

  const knowledgeBase = {
    "qui a remporté le ballon d'or masculin": "Le Ballon d'Or masculin 2025 a été remporté par Ousmane Dembélé ! 🇫🇷🏆 Le joueur du Paris Saint-Germain a été sacré le 22 septembre 2025 après une saison exceptionnelle avec le PSG (Ligue des Champions, Ligue 1, Coupe de France). Il devient le 6ème Français à remporter ce prestigieux trophée !",
    "qui a remporté le ballon d'or féminin": "Le Ballon d'Or féminin 2025 a été remporté par Aitana Bonmatí ! 🇪🇸⚽ La joueuse du FC Barcelone décroche son troisième Ballon d'Or consécutif (2023, 2024, 2025). Une vraie légende en devenir !",
    "quand s'est déroulée la cérémonie": "La cérémonie du Ballon d'Or 2025 s'est déroulée le lundi 22 septembre 2025. 📅 C'était la 69ème édition de ce prestigieux événement !",
    "où s'est déroulée la cérémonie": "La cérémonie s'est déroulée au magnifique Théâtre du Châtelet à Paris, France. 🇫🇷✨ Un lieu emblématique pour une soirée inoubliable !",
    "qui a remporté le trophée kopa": "Le Trophée Kopa 2025 (meilleur jeune de moins de 21 ans) a été remporté par Lamine Yamal ! 🌟 Le prodige du FC Barcelone de 18 ans remporte ce trophée pour la deuxième année consécutive. Un talent exceptionnel !"
  };

  const normalizeText = (text) => {
    return text.toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/['']/g, "'")
      .trim();
  };

  const findBestMatch = (userInput) => {
    const normalized = normalizeText(userInput);
    
    const greetings = ["salut", "bonjour", "hello", "hey", "coucou", "bonsoir"];
    if (greetings.some(g => normalized.includes(g)) && normalized.split(" ").length < 4) {
      return "Hey ! 😊 Super de te voir ici ! Je suis là pour répondre à toutes tes questions sur le Ballon d'Or 2025. Tu veux savoir quelque chose en particulier ?";
    }
    
    if (normalized.includes("masculin") || normalized.includes("homme") || normalized.includes("dembele") || normalized.includes("ousmane")) {
      return knowledgeBase["qui a remporté le ballon d'or masculin"];
    }
    if (normalized.includes("feminin") || normalized.includes("femme") || normalized.includes("aitana")) {
      return knowledgeBase["qui a remporté le ballon d'or féminin"];
    }
    if (normalized.includes("quand") || normalized.includes("date") || normalized.includes("22 septembre")) {
      return knowledgeBase["quand s'est déroulée la cérémonie"];
    }
    if (normalized.includes("ou") || normalized.includes("lieu") || normalized.includes("endroit") || normalized.includes("paris")) {
      return knowledgeBase["où s'est déroulée la cérémonie"];
    }
    if (normalized.includes("kopa") || normalized.includes("jeune") || normalized.includes("yamal") || normalized.includes("lamine")) {
      return knowledgeBase["qui a remporté le trophée kopa"];
    }

    return "Hmm, je ne suis pas sûr de comprendre ta question 🤔\n\nMais pas de souci ! Voici ce sur quoi je peux t'aider :\n\n• Qui a remporté le Ballon d'Or masculin 2025 ?\n• Qui a remporté le Ballon d'Or féminin 2025 ?\n• Quand s'est déroulée la cérémonie ?\n• Où s'est déroulée la cérémonie ?\n• Qui a remporté le Trophée Kopa 2025 ?\n\nAlors, qu'est-ce qui t'intéresse ? 😊";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { type: 'user', text: input };
    const botResponse = { type: 'bot', text: findBestMatch(input) };

    setMessages([...messages, userMessage, botResponse]);
    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  return (
    <div className="app-container">
      <div className="chat-container">
        <div className="chat-header">
          <div className="header-content">
            <div className="bot-icon">🤖</div>
            <div>
              <h1>Chatbot Ballon d'Or 2025</h1>
              <p className="subtitle">Ton assistant sur la cérémonie ⚽</p>
            </div>
          </div>
        </div>

        <div className="messages-container">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.type}`}>
              {msg.type === 'bot' && <div className="avatar bot-avatar">🤖</div>}
              <div className={`message-bubble ${msg.type}-bubble`}>
                {msg.text}
              </div>
              {msg.type === 'user' && <div className="avatar user-avatar">👤</div>}
            </div>
          ))}
        </div>

        <div className="input-container">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Pose ta question..."
            className="message-input"
          />
          <button onClick={handleSend} className="send-button">
            ➤
          </button>
        </div>

        <div className="footer">
          💡 Pose-moi tes questions sur : Ballon d'Or masculin/féminin, Date, Lieu, Trophée Kopa 2025
        </div>
      </div>
    </div>
  );
}