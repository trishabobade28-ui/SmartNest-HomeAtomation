import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { X, Mic, MicOff, Volume2, VolumeX, Send, Sparkles, PhoneCall } from 'lucide-react';
import { toast } from 'react-toastify';

const AIChatbot = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [language, setLanguage] = useState('en'); // 'en' | 'hi' | 'mr'
  const [isListening, setIsListening] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState([]);
  
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);

  // Intent Responses mapped for English, Hindi, and Marathi
  const responses = {
    en: {
      greeting: "Hi, I am your SmartNest AI Assistant. I can guide you on how to login, request products, contact support, connect WhatsApp, or order a smart device. Speak to me or select a quick option below!",
      login: "To log in, click the 'Login / Register' link in the top navigation bar or go directly to the /login page. Enter your email and password.",
      products: "You can view products by clicking on 'Products' in the navigation bar. You can search, or filter by category and brand.",
      request: "To request a product, navigate to its details page and click 'Send Enquiry'. Make sure to log in first as customer request is protected.",
      whatsapp: "To connect with us on WhatsApp, click the floating green icon at the bottom-left of the homepage.",
      contact: "To contact the administration directly, go to the 'Contact' page and fill out the general inquiry form. You can also view our showroom office map.",
      order: "SmartNest is a product showcase platform. To order a smart device, navigate to the product and submit an enquiry. Our team will contact you to arrange installation and billing.",
      unknown: "I'm sorry, I didn't quite catch that. You can ask me how to log in, view products, request a quote, connect on WhatsApp, or contact the admin."
    },
    hi: {
      greeting: "नमस्ते, मैं आपका स्मार्टनेस्ट एआई असिस्टेंट हूँ। मैं आपको लॉगिन करने, उत्पाद का अनुरोध करने, व्हाट्सएप कनेक्ट करने, या स्मार्ट डिवाइस ऑर्डर करने में मार्गदर्शन कर सकता हूँ।",
      login: "लॉगिन करने के लिए, नेविगेशन बार पर Account पर क्लिक करें या सीधे /login पेज पर जाएं। अपना ईमेल और पासवर्ड दर्ज करें।",
      products: "आप नेविगेशन बार में 'Products' पर क्लिक करके हमारे सभी स्मार्ट उपकरणों को देख सकते हैं।",
      request: "उत्पाद का अनुरोध करने के लिए, उत्पाद विवरण पृष्ठ पर जाएं और 'Send Enquiry' पर क्लिक करें। ध्यान रखें कि आपको पहले लॉगिन करना होगा।",
      whatsapp: "हमारे साथ व्हाट्सएप पर जुड़ने के लिए, होमपेज के नीचे-बाईं ओर व्हाट्सएप आइकन पर क्लिक करें।",
      contact: "प्रशासन से सीधे संपर्क करने के लिए, 'Contact' पेज पर जाएं और पूछताछ फॉर्म भरें।",
      order: "स्मार्टनेस्ट एक उत्पाद प्रदर्शन मंच है। स्मार्ट डिवाइस ऑर्डर करने के लिए, उत्पाद पर जाएं और एक पूछताछ सबमिट करें। हमारी टीम आपसे संपर्क करेगी।",
      unknown: "क्षमा करें, मैं समझ नहीं पाया। आप मुझसे लॉगिन, उत्पाद देखने, व्हाट्सएप कनेक्ट करने, या संपर्क करने के बारे में पूछ सकते हैं।"
    },
    mr: {
      greeting: "नमस्कार, मी तुमचा स्मार्टनेस्ट एआय असिस्टंट आहे. मी तुम्हाला लॉगिन, उत्पादनाची विनंती, व्हॉट्सॲप कनेक्ट किंवा स्मार्ट डिव्हाइस नोंदणीबद्दल मदत करू शकतो.",
      login: "लॉगिन करण्यासाठी, नेव्हिबारवरील Account वर क्लिक करा किंवा थेट /login पृष्ठावर जा. तुमचा ईमेल आणि पासवर्ड प्रविष्ट करा.",
      products: "तुम्ही नेव्हिगेशन बारमधील 'Products' वर क्लिक करून आमची उत्पादने पाहू शकता.",
      request: "उत्पादनाची विनंती करण्यासाठी, उत्पादन तपशील पृष्ठावर जा आणि 'Send Enquiry' वर क्लिक करा. आधी लॉगिन करणे आवश्यक आहे.",
      whatsapp: "व्हॉट्सॲपवर संपर्क साधण्यासाठी, होमपेजच्या तळाशी डावीकडील हिरव्या चिन्हावर क्लिक करा.",
      contact: "प्रशासनाशी थेट संपर्क साधण्यासाठी, 'Contact' पृष्ठावर जा आणि चौकशी फॉर्म भरा.",
      order: "स्मार्टनेस्ट हे उत्पादन शोकेस प्लॅटफॉर्म आहे. स्मार्ट डिव्हाइसची नोंदणी करण्यासाठी, उत्पादनावर जा आणि चौकशी पाठवा. आमची टीम तुमच्याशी संपर्क साधेल.",
      unknown: "क्षमस्व, मला समजले नाही. तुम्ही मला लॉगिन, उत्पादने पाहणे, व्हॉट्सॲप कनेक्ट किंवा संपर्क साधण्याबद्दल विचारू शकता."
    }
  };

  useEffect(() => {
    // Populate default greeting if messages are empty or language changes
    setMessages([
      { sender: 'bot', text: responses[language].greeting, timestamp: new Date() }
    ]);
  }, [language]);

  useEffect(() => {
    // Auto-scroll messages
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Speech Recognition Setup
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      
      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onresult = (e) => {
        const transcript = e.results[0][0].transcript;
        setInputText(transcript);
        handleSendMessage(transcript);
      };

      rec.onerror = (e) => {
        console.error('Speech recognition error:', e.error);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, [language]);

  // Handle TTS
  const speakText = (text) => {
    if (!voiceEnabled) return;
    window.speechSynthesis.cancel(); // Stop current speech
    
    const utterance = new SpeechSynthesisUtterance(text);
    
    // Choose correct voice accent code
    if (language === 'hi') {
      utterance.lang = 'hi-IN';
    } else if (language === 'mr') {
      utterance.lang = 'mr-IN';
    } else {
      utterance.lang = 'en-US';
    }

    window.speechSynthesis.speak(utterance);
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      toast.warning("Speech recognition is not supported in this browser.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      // Set recognition language
      if (language === 'hi') recognitionRef.current.lang = 'hi-IN';
      else if (language === 'mr') recognitionRef.current.lang = 'mr-IN';
      else recognitionRef.current.lang = 'en-US';

      recognitionRef.current.start();
    }
  };

  const handleSendMessage = (textToSend) => {
    const query = (textToSend || inputText).trim().toLowerCase();
    if (!query) return;

    // Add user message
    const userMsg = { sender: 'user', text: query, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');

    // Determine response
    let responseText = responses[language].unknown;
    
    const matchesKeyword = (keywords) => {
      return keywords.some(keyword => query.includes(keyword));
    };

    if (matchesKeyword(['login', 'log in', 'signin', 'sign in', 'लॉगिन', 'लॉग इन'])) {
      responseText = responses[language].login;
    } else if (matchesKeyword(['product', 'view', 'device', 'locks', 'cctv', 'light', 'sensor', 'उत्पाद', 'साधन', 'कॅटलॉग'])) {
      responseText = responses[language].products;
    } else if (matchesKeyword(['request', 'enquiry', 'inquiry', 'quote', 'submit', 'मागणी', 'चौकशी', 'अनुरोध'])) {
      responseText = responses[language].request;
    } else if (matchesKeyword(['whatsapp', 'wa.me', 'chat', 'व्हाट्सएप', 'व्हॉट्सॲप'])) {
      responseText = responses[language].whatsapp;
    } else if (matchesKeyword(['contact', 'admin', 'office', 'showroom', 'location', 'support', 'प्रशासन', 'संपर्क', 'मदत', 'सपोर्ट'])) {
      responseText = responses[language].contact;
    } else if (matchesKeyword(['order', 'buy', 'purchase', 'smart device', 'ऑर्डर', 'खरेदी'])) {
      responseText = responses[language].order;
    }

    setTimeout(() => {
      const botMsg = { sender: 'bot', text: responseText, timestamp: new Date() };
      setMessages(prev => [...prev, botMsg]);
      speakText(responseText);
    }, 600);
  };

  const handleQuickChip = (intent) => {
    const userQueries = {
      en: { login: 'How to login?', products: 'How to view products?', request: 'How to request a product?', whatsapp: 'How to connect WhatsApp?', contact: 'How to contact admin?', order: 'How to order a smart device?' },
      hi: { login: 'लॉगिन कैसे करें?', products: 'उत्पाद कैसे देखें?', request: 'अनुरोध कैसे भेजें?', whatsapp: 'व्हाट्सएप कैसे जोड़ें?', contact: 'प्रशासक से संपर्क कैसे करें?', order: 'डिवाइस ऑर्डर कैसे करें?' },
      mr: { login: 'लॉगिन कसे करायचे?', products: 'उत्पादने कशी पाहायची?', request: 'चौकशी कशी पाठवायची?', whatsapp: 'व्हॉट्सॲप कसे कनेक्ट करायचे?', contact: 'प्रशासकांशी संपर्क कसा साधायचा?', order: 'डिव्हाइस ऑर्डर कसे करावे?' }
    };

    // Add user text
    const queryText = userQueries[language][intent];
    const userMsg = { sender: 'user', text: queryText, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);

    const responseText = responses[language][intent];
    setTimeout(() => {
      const botMsg = { sender: 'bot', text: responseText, timestamp: new Date() };
      setMessages(prev => [...prev, botMsg]);
      speakText(responseText);
    }, 500);
  };

  return (
    <>
      {/* Floating Gold Consultation Button */}
      <div className="fixed bottom-24 right-6 z-40">
        <a
          href="/contact"
          className="w-16 h-16 rounded-full bg-royal hover:bg-royal-dark text-white flex items-center justify-center shadow-xl hover:shadow-royal/20 hover:scale-105 transition duration-300 relative group cursor-pointer border border-royal/30"
          title="Plan Your Smart Home"
        >
          <PhoneCall size={22} />
          <span className="absolute right-20 scale-0 group-hover:scale-100 bg-navy text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap transition-transform duration-300">
            Plan Your Smart Home
          </span>
        </a>
      </div>

      {/* Floating Robot Trigger Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => {
            setIsOpen(!isOpen);
            // Cancel speak when toggling
            if (isOpen) window.speechSynthesis.cancel();
          }}
          className="w-16 h-16 rounded-full bg-white text-royal border border-[#E8E1D6] flex items-center justify-center shadow-xl hover:shadow-royal/20 hover:border-royal/50 hover:scale-105 transition duration-300 relative group cursor-pointer"
        >
          {/* Gold pulse ring */}
          <span className="absolute -inset-1 rounded-full bg-royal/25 animate-pulse pointer-events-none" />
          <img src="/robot.png" alt="SmartNest AI Assistant" className="w-12 h-12 object-contain" />
          
          <span className="absolute right-20 scale-0 group-hover:scale-100 bg-navy text-white text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-lg shadow-xl whitespace-nowrap transition-transform duration-300">
            SmartNest AI Assistant
          </span>
        </button>
      </div>

      {/* Expanded Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-40 w-80 md:w-96 bg-offwhite rounded-3xl border border-[#E8E1D6] shadow-2xl overflow-hidden flex flex-col max-h-[60vh] md:max-h-[70vh]">
          {/* Gold glow top bar */}
          <div className="h-1 w-full bg-gradient-to-r from-royal-dark via-royal to-royal-light" />

          {/* Header */}
          <div className="p-4 bg-offwhite-dark border-b border-[#E8E1D6] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <span className="w-2.5 h-2.5 rounded-full bg-royal-dark animate-ping absolute -top-0.5 -right-0.5" />
                <img src="/robot.png" alt="" className="w-9 h-9 object-contain rounded-full bg-royal/10 border border-royal/20" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-navy uppercase tracking-wider flex items-center gap-1">
                  <span>SmartNest AI</span>
                  <Sparkles size={12} className="text-royal" />
                </h4>
                <p className="text-[10px] text-navy-light/85 font-bold uppercase tracking-widest">Active Voice Assistant</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Language switcher */}
              <select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                }}
                className="text-[10px] bg-white border border-[#E8E1D6] rounded-lg p-1 font-bold text-navy outline-none cursor-pointer"
              >
                <option value="en">EN</option>
                <option value="hi">हिंदी</option>
                <option value="mr">मराठी</option>
              </select>

              {/* TTS toggler */}
              <button
                onClick={() => {
                  setVoiceEnabled(!voiceEnabled);
                  if (voiceEnabled) window.speechSynthesis.cancel();
                }}
                className={`p-1.5 rounded-lg border transition cursor-pointer ${
                  voiceEnabled ? 'bg-royal/5 border-royal/30 text-royal' : 'bg-white border-[#E8E1D6] text-navy-light/50'
                }`}
                title={voiceEnabled ? "Voice Responses ON" : "Voice Responses OFF"}
              >
                {voiceEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
              </button>

              {/* Close Button */}
              <button
                onClick={() => {
                  setIsOpen(false);
                  window.speechSynthesis.cancel();
                }}
                className="p-1.5 rounded-lg hover:bg-offwhite-dark border border-transparent hover:border-[#E8E1D6] text-navy-light hover:text-navy transition cursor-pointer"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Messages List */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-offwhite-dark/50 min-h-[250px]">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3 text-xs leading-relaxed shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-navy to-royal text-white rounded-tr-none'
                      : 'bg-white border border-[#E8E1D6]/80 text-navy rounded-tl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className={`block text-[9px] mt-1 text-right ${
                    msg.sender === 'user' ? 'text-royal-light/80' : 'text-navy-light/60'
                  }`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Guide Quick Chips */}
          <div className="p-2 bg-offwhite-dark border-t border-[#E8E1D6] flex gap-2 overflow-x-auto whitespace-nowrap scrollbar-none">
            <button
              onClick={() => handleQuickChip('login')}
              className="text-[10px] bg-white hover:bg-royal/5 border border-[#E8E1D6] hover:border-royal/30 text-navy-light hover:text-royal font-bold px-2.5 py-1.5 rounded-full cursor-pointer transition shrink-0"
            >
              {language === 'hi' ? 'लॉगिन गाइड' : language === 'mr' ? 'लॉगिन मार्गदर्शक' : 'Login Guide'}
            </button>
            <button
              onClick={() => handleQuickChip('products')}
              className="text-[10px] bg-white hover:bg-royal/5 border border-[#E8E1D6] hover:border-royal/30 text-navy-light hover:text-royal font-bold px-2.5 py-1.5 rounded-full cursor-pointer transition shrink-0"
            >
              {language === 'hi' ? 'उत्पाद खोजें' : language === 'mr' ? 'उत्पादने शोधा' : 'View Products'}
            </button>
            <button
              onClick={() => handleQuickChip('request')}
              className="text-[10px] bg-white hover:bg-royal/5 border border-[#E8E1D6] hover:border-royal/30 text-navy-light hover:text-royal font-bold px-2.5 py-1.5 rounded-full cursor-pointer transition shrink-0"
            >
              {language === 'hi' ? 'अनुरोध गाइड' : language === 'mr' ? 'विनंती मार्गदर्शक' : 'Request Guide'}
            </button>
            <button
              onClick={() => handleQuickChip('whatsapp')}
              className="text-[10px] bg-white hover:bg-royal/5 border border-[#E8E1D6] hover:border-royal/30 text-navy-light hover:text-royal font-bold px-2.5 py-1.5 rounded-full cursor-pointer transition shrink-0"
            >
              {language === 'hi' ? 'व्हाट्सएप चैट' : language === 'mr' ? 'व्हॉट्सॲप चॅट' : 'WhatsApp Guide'}
            </button>
            <button
              onClick={() => handleQuickChip('order')}
              className="text-[10px] bg-white hover:bg-royal/5 border border-[#E8E1D6] hover:border-royal/30 text-navy-light hover:text-royal font-bold px-2.5 py-1.5 rounded-full cursor-pointer transition shrink-0"
            >
              {language === 'hi' ? 'ऑर्डर गाइड' : language === 'mr' ? 'ऑर्डर मार्गदर्शक' : 'Order Guide'}
            </button>
            <button
              onClick={() => handleQuickChip('contact')}
              className="text-[10px] bg-white hover:bg-royal/5 border border-[#E8E1D6] hover:border-royal/30 text-navy-light hover:text-royal font-bold px-2.5 py-1.5 rounded-full cursor-pointer transition shrink-0"
            >
              {language === 'hi' ? 'सम्पर्क करें' : language === 'mr' ? 'संपर्क साधा' : 'Contact Support'}
            </button>
          </div>

          {/* Form Input */}
          <div className="p-3 bg-white border-t border-[#E8E1D6] flex items-center gap-2">
            <button
              type="button"
              onClick={toggleListening}
              className={`p-2 rounded-xl transition cursor-pointer relative shrink-0 ${
                isListening
                  ? 'bg-rose-500 text-white animate-pulse'
                  : 'bg-offwhite-dark hover:bg-offwhite-dark/80 text-navy-light'
              }`}
              title={isListening ? "Listening... Click to stop" : "Speak to AI Assistant"}
            >
              {isListening ? (
                <>
                  <span className="absolute -inset-1.5 rounded-xl bg-rose-500/20 animate-ping pointer-events-none" />
                  <MicOff size={16} />
                </>
              ) : (
                <Mic size={16} />
              )}
            </button>

            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder={
                isListening 
                  ? (language === 'hi' ? 'बोलिए...' : language === 'mr' ? 'बोला...' : 'Listening...')
                  : (language === 'hi' ? 'सन्देश लिखें...' : language === 'mr' ? 'संदेश प्रविष्ट करा...' : 'Type a message...')
              }
              className="flex-1 px-3 py-2 bg-offwhite-dark border border-[#E8E1D6] rounded-xl text-xs text-navy placeholder-navy-light/50 outline-none focus:border-royal focus:ring-1 focus:ring-royal transition"
            />

            <button
              type="button"
              onClick={() => handleSendMessage()}
              className="p-2 bg-royal hover:bg-royal-dark text-white rounded-xl cursor-pointer transition shrink-0"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatbot;
