import { useState, useRef, useEffect } from "react";
import { LargeButton } from "@/components/ui/large-button";
import { Send, Mic, Bot, User, Heart, Calendar, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

// AI 질문 샘플
const aiQuestions = [
  "안녕하세요! 오늘은 어떤 이야기를 들려주실 건가요?",
  "고향은 어디신가요? 그곳에서의 어린 시절은 어떠셨나요?",
  "가장 행복했던 순간은 언제였나요?",
  "처음 만난 배우자와의 추억을 들려주시겠어요?",
  "자녀들이 어렸을 때 가장 기억에 남는 에피소드가 있나요?",
  "인생에서 가장 자랑스러웠던 순간은 언제인가요?",
  "젊은 시절 꿈꿨던 것들이 있으셨나요?",
  "가족들에게 꼭 전하고 싶은 이야기가 있으신가요?"
];

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export function ChatInterface() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: aiQuestions[0],
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (!inputText.trim()) return;

    // 사용자 메시지 추가
    const userMessage: Message = {
      id: messages.length + 1,
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages([...messages, userMessage]);
    setInputText("");
    setIsTyping(true);

    // AI 응답 시뮬레이션
    setTimeout(() => {
      const nextIndex = (currentQuestionIndex + 1) % aiQuestions.length;
      const aiMessage: Message = {
        id: messages.length + 2,
        text: `네, 좋은 이야기네요. ${aiQuestions[nextIndex]}`,
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, aiMessage]);
      setCurrentQuestionIndex(nextIndex);
      setIsTyping(false);
    }, 1500);
  };

  const saveConversation = () => {
    toast.success("대화 내용이 저장되었습니다");
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="bg-card border-b border-border flex-shrink-0">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => navigate('/dashboard')}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                ← 돌아가기
              </button>
              <div>
                <h1 className="text-2xl font-bold text-foreground">AI와 대화하기</h1>
                <p className="text-sm text-muted-foreground">편하게 이야기 나누세요</p>
              </div>
            </div>
            <LargeButton
              variant="warm"
              size="default"
              onClick={saveConversation}
            >
              대화 저장
            </LargeButton>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto">
        <div className="container mx-auto px-6 py-8 max-w-4xl">
          {/* Topic Suggestions */}
          <div className="mb-6 flex gap-2 flex-wrap">
            <TopicChip icon={<Home />} text="고향 이야기" />
            <TopicChip icon={<Heart />} text="가족 추억" />
            <TopicChip icon={<Calendar />} text="인생 이야기" />
          </div>

          {/* Messages */}
          <div className="space-y-6">
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-primary-foreground" />
                </div>
                <div className="bg-secondary rounded-2xl px-6 py-4 max-w-2xl">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-100"></span>
                    <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce delay-200"></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>
      </div>

      {/* Input Area */}
      <div className="bg-card border-t border-border flex-shrink-0">
        <div className="container mx-auto px-6 py-6 max-w-4xl">
          <div className="flex gap-4">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="이야기를 입력하세요..."
              className="flex-1 px-6 py-4 text-lg rounded-xl border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <LargeButton
              variant="ghost"
              size="icon"
              onClick={() => toast.info("음성 입력 기능은 준비 중입니다")}
            >
              <Mic className="w-6 h-6" />
            </LargeButton>
            <LargeButton
              variant="warm"
              size="icon"
              onClick={sendMessage}
              disabled={!inputText.trim()}
            >
              <Send className="w-6 h-6" />
            </LargeButton>
          </div>
        </div>
      </div>
    </div>
  );
}

function MessageBubble({ message }: { message: Message }) {
  const isUser = message.sender === 'user';
  
  return (
    <div className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
        isUser ? 'bg-accent' : 'bg-primary'
      }`}>
        {isUser ? <User className="w-5 h-5 text-accent-foreground" /> : <Bot className="w-5 h-5 text-primary-foreground" />}
      </div>
      <div className={`rounded-2xl px-6 py-4 max-w-2xl ${
        isUser ? 'bg-accent text-accent-foreground' : 'bg-secondary text-secondary-foreground'
      }`}>
        <p className="text-lg leading-relaxed">{message.text}</p>
        <span className="text-sm opacity-70 mt-2 block">
          {message.timestamp.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
        </span>
      </div>
    </div>
  );
}

function TopicChip({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <button className="flex items-center gap-2 px-4 py-2 bg-secondary rounded-full hover:bg-secondary/80 transition-colors">
      <span className="text-primary">{icon}</span>
      <span className="text-secondary-foreground">{text}</span>
    </button>
  );
}