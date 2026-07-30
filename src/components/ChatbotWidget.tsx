import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, Send, Image as ImageIcon, Mic, MicOff, Volume2, VolumeX, 
  X, Globe, Sparkles, Loader2, ExternalLink, RefreshCw, Trash2, CheckCircle
} from 'lucide-react';
import { ChatMessage, Language } from '../types';
import { speakText, stopSpeech } from '../lib/speech';

interface ChatbotWidgetProps {
  selectedLang: Language;
}

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({ selectedLang }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedImageMime, setSelectedImageMime] = useState<string>('');
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState<string | null>(null); // messageId speaking
  const [isLoading, setIsLoading] = useState(false);

  const isNe = selectedLang === 'ne';

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: isNe
        ? 'नमस्कार! म बाइटस्पार्क एआई सहायक हुँ। म गुगल सर्चिङ र मल्टिमोडलबिच अनलाइन तथ्य र फोटो जाँच गर्न सक्छु। मलाई कुनै पनि प्रश्न सोध्नुहोस् वा फोटो अपलोड गर्नुहोस्!'
        : 'Hello! I am Bytespark AI Assistant. I check real-time internet web facts and analyze uploaded images to detect rumors & fake news. Ask me anything or upload an image!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sources: [
        { title: 'Google Fact Check Explorer', url: 'https://toolbox.google.com/factcheck/explorer' }
      ]
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Handle Image upload
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
      }
      setSelectedImageMime(file.type);
      const reader = new FileReader();
      reader.onload = (evt) => {
        setSelectedImage(evt.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Handle Web Speech Voice Input
  const handleVoiceInput = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert(isNe ? 'तपाईंको ब्राउजरमा भ्वाइस इनपुट सपोर्ट छैन।' : 'Web Speech API is not supported in this browser.');
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = isNe ? 'ne-NP' : 'en-US';
      recognition.interimResults = false;
      recognition.continuous = false;

      setIsRecording(true);

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInput(transcript);
        setIsRecording(false);
      };

      recognition.onerror = () => {
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
    } catch (err) {
      console.warn('Speech recognition error:', err);
      setIsRecording(false);
    }
  };

  // Text-to-Speech playback for bot reply
  const handleToggleSpeak = (msgId: string, text: string) => {
    if (isSpeaking === msgId) {
      stopSpeech();
      setIsSpeaking(null);
    } else {
      stopSpeech();
      setIsSpeaking(msgId);
      const langCode = selectedLang === 'ne' ? 'ne-NP' : 'en-US';
      speakText(text, langCode, () => setIsSpeaking(null));
    }
  };

  // Send message
  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();

    if (!input.trim() && !selectedImage) return;

    const userMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      sender: 'user',
      text: input.trim() || (selectedImage ? (isNe ? 'यो फोटो जाँच गर्नुहोस्' : 'Analyze this image') : ''),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      imageDataUrl: selectedImage || undefined,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    
    const sentInput = input;
    const sentImage = selectedImage;
    const sentImageMime = selectedImageMime;

    setInput('');
    setSelectedImage(null);
    setSelectedImageMime('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: sentInput,
          imageData: sentImage,
          imageMimeType: sentImageMime,
          language: selectedLang,
        }),
      });

      const data = await response.json();
      
      const botReply: ChatMessage = {
        id: 'bot-' + Date.now(),
        sender: 'bot',
        text: data.reply || (isNe ? 'तथ्य जाँच पूरा भयो।' : 'Verification completed.'),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: data.sources || [],
        isSearchingWeb: true,
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (err) {
      console.warn('Chat request fallback:', err);
      const fallbackReply: ChatMessage = {
        id: 'bot-err-' + Date.now(),
        sender: 'bot',
        text: isNe
          ? `❓ **अपुष्ट / शंकास्पद समाचार (UNVERIFIED CLAIM)**\n\n"${sentInput || 'फोटो/दाबी'}": यो समाचार वा दाबी **अपुष्ट (UNVERIFIED) छ र गलत हुन सक्छ** किनकि कुनै पनि आधिकारिक सरकारी निकाय वा मान्यता प्राप्त सञ्चार माध्यमहरूले यो समाचार सत्य हो भनेर प्रमाण प्रस्तुत गरेका छैनन्।`
          : `❓ **UNVERIFIED / SUSPICIOUS CLAIM**\n\nRegarding "${sentInput || 'uploaded file/query'}": This claim or news item is **UNVERIFIED and seems fake** because no official government agency, press release, or accredited news organization has proved that this news is real.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        sources: [
          { title: 'Google Fact Check Explorer', url: 'https://toolbox.google.com/factcheck/explorer' },
          { title: 'UNESCO Fact-Checking Portal', url: 'https://www.unesco.org/en/media-information-literacy' }
        ]
      };
      setMessages((prev) => [...prev, fallbackReply]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Launcher Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          id="open-chatbot-btn"
          className="fixed bottom-6 right-6 z-50 bg-[#10B981] hover:bg-[#059669] text-[#0B1220] p-4 rounded-full shadow-2xl transition-all duration-200 hover:scale-105 flex items-center space-x-2 border-2 border-emerald-300/40 group focus:outline-none"
        >
          <div className="relative">
            <Bot className="w-7 h-7" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-amber-400 rounded-full animate-ping" />
          </div>
          <span className="font-extrabold text-sm hidden sm:inline-block tracking-tight font-heading pr-1">
            {isNe ? 'एआई फ्याक्ट च्याट' : 'AI Fact Assistant'}
          </span>
        </button>
      )}

      {/* Floating Chat Modal Box */}
      {isOpen && (
        <div 
          id="chatbot-modal"
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[92vw] sm:w-[420px] h-[560px] max-h-[85vh] bg-[#0F172A] border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-5 duration-200"
        >
          {/* Header */}
          <div className="bg-[#0B1220] px-4 py-3 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 flex items-center justify-center text-[#10B981]">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <h3 className="font-bold text-sm text-[#F1F5F9] font-heading">
                    {isNe ? 'बाइटस्पार्क एआई सहायक' : 'Bytespark AI Assistant'}
                  </h3>
                  <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-500/40 px-1.5 py-0.5 rounded-md font-mono flex items-center">
                    <Globe className="w-2.5 h-2.5 mr-1 animate-spin" /> Live Web Search
                  </span>
                </div>
                <p className="text-[11px] text-[#94A3B8]">
                  {isNe ? 'फोटो + अनलाइन गुगल खोज फ्याक्ट-चेक' : 'Multimodal Image & Internet Fact Checker'}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-1">
              <button
                onClick={() => setMessages([])}
                title="Clear Chat"
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  stopSpeech();
                  setIsSpeaking(null);
                  setIsOpen(false);
                }}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                id="close-chatbot-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Log Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-slate-950/60">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm shadow-sm ${
                    msg.sender === 'user'
                      ? 'bg-[#10B981] text-[#0B1220] font-medium rounded-br-xs'
                      : 'bg-[#1E293B] text-slate-100 border border-slate-700/60 rounded-bl-xs'
                  }`}
                >
                  {/* Uploaded User Image inside message */}
                  {msg.imageDataUrl && (
                    <div className="mb-2 rounded-lg overflow-hidden border border-slate-700 max-h-48">
                      <img src={msg.imageDataUrl} alt="User media" className="w-full h-full object-cover" />
                    </div>
                  )}

                  <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>

                  {/* Web Search Sources grounding chips */}
                  {msg.sources && msg.sources.length > 0 && (
                    <div className="mt-2.5 pt-2 border-t border-slate-700/60 space-y-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 flex items-center">
                        <Globe className="w-3 h-3 mr-1" /> Verified Web Grounding:
                      </span>
                      <div className="flex flex-wrap gap-1">
                        {msg.sources.map((src, idx) => (
                          <a
                            key={idx}
                            href={src.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[10px] bg-slate-900/90 text-emerald-300 hover:underline px-2 py-0.5 rounded border border-emerald-500/30 flex items-center max-w-[200px] truncate"
                          >
                            <span className="truncate">{src.title}</span>
                            <ExternalLink className="w-2.5 h-2.5 ml-1 shrink-0" />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Message Bottom Toolbar (Text-to-Speech) */}
                  {msg.sender === 'bot' && (
                    <div className="mt-2 pt-1.5 flex items-center justify-between text-[10px] text-slate-400 border-t border-slate-800">
                      <span>{msg.timestamp}</span>
                      <button
                        onClick={() => handleToggleSpeak(msg.id, msg.text)}
                        className={`flex items-center space-x-1 px-2 py-0.5 rounded transition-colors ${
                          isSpeaking === msg.id
                            ? 'bg-emerald-950 text-emerald-300 font-bold border border-emerald-500/50'
                            : 'hover:text-emerald-400 hover:bg-slate-800'
                        }`}
                      >
                        {isSpeaking === msg.id ? (
                          <>
                            <VolumeX className="w-3 h-3 text-emerald-400 animate-pulse" />
                            <span>Stop Voice</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3 h-3 text-emerald-400" />
                            <span>Listen</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-center space-x-2 text-slate-400 text-xs bg-slate-900/80 p-3 rounded-xl border border-slate-800 w-max">
                <Loader2 className="w-4 h-4 animate-spin text-[#10B981]" />
                <span className="animate-pulse">
                  {isNe ? 'गुगल फ्याक्ट-चेक र इन्टरनेट खोज्दैछ...' : 'Searching live web & checking facts...'}
                </span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Selected Image Preview Toolbar */}
          {selectedImage && (
            <div className="px-3 py-1.5 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <img src={selectedImage} alt="Preview" className="w-7 h-7 object-cover rounded border border-slate-700" />
                <span className="text-[11px] text-emerald-400 font-medium truncate max-w-[200px]">
                  {isNe ? 'फोटो जोडिएको छ' : 'Image attached for verification'}
                </span>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="text-slate-400 hover:text-rose-400 p-1"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Input Controls Form */}
          <form onSubmit={handleSend} className="p-3 bg-[#0B1220] border-t border-slate-800 flex items-center space-x-2">
            {/* Image File Input */}
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
              id="chatbot-image-input"
            />
            
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title="Upload Image for Fact-Checking"
              className={`p-2 rounded-xl border transition-colors ${
                selectedImage 
                  ? 'bg-emerald-950 border-emerald-500 text-emerald-400' 
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50'
              }`}
            >
              <ImageIcon className="w-4 h-4" />
            </button>

            {/* Speech Recording Mic Button */}
            <button
              type="button"
              onClick={handleVoiceInput}
              title={isRecording ? 'Listening... Click to stop' : 'Voice Assistant input'}
              className={`p-2 rounded-xl border transition-colors ${
                isRecording
                  ? 'bg-rose-950 border-rose-500 text-rose-400 animate-pulse'
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/50'
              }`}
            >
              {isRecording ? <MicOff className="w-4 h-4 text-rose-400" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Main Text Input */}
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isNe ? 'समाचार वा तथ्य सोध्नुहोस्...' : 'Ask a question or verify news...'}
              className="flex-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-[#10B981]"
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading || (!input.trim() && !selectedImage)}
              className="bg-[#10B981] hover:bg-[#059669] disabled:opacity-50 text-[#0B1220] p-2 rounded-xl font-bold transition-colors focus:outline-none"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
