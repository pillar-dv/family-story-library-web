import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Clock, Heart, MessageSquare, Mic, Filter } from "lucide-react";
import { LargeButton } from "@/components/ui/large-button";

interface Memory {
  id: number;
  date: string;
  title: string;
  content: string;
  type: 'voice' | 'chat' | 'text';
  tags: string[];
}

export function Timeline() {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'voice' | 'chat' | 'text'>('all');
  
  const memories: Memory[] = [
    {
      id: 1,
      date: "2024년 1월 15일",
      title: "첫 만남의 추억",
      content: "1975년 봄, 대학 축제에서 처음 만났던 그날의 기억이 아직도 생생합니다...",
      type: 'chat',
      tags: ['사랑', '청춘', '대학']
    },
    {
      id: 2,
      date: "2024년 1월 14일",
      title: "고향 이야기",
      content: "부산 영도에서 보낸 어린 시절, 바다 냄새와 갈매기 소리가 그립습니다...",
      type: 'voice',
      tags: ['고향', '어린시절', '부산']
    },
    {
      id: 3,
      date: "2024년 1월 13일",
      title: "자녀들 어린시절",
      content: "첫째가 처음 걸음마를 떼던 날, 온 가족이 함께 박수를 쳤습니다...",
      type: 'chat',
      tags: ['가족', '자녀', '행복']
    },
    {
      id: 4,
      date: "2024년 1월 10일",
      title: "직장 생활의 시작",
      content: "1978년, 첫 직장에 출근하던 날의 설렘과 긴장감...",
      type: 'text',
      tags: ['직장', '청년', '도전']
    }
  ];

  const filteredMemories = selectedFilter === 'all' 
    ? memories 
    : memories.filter(m => m.type === selectedFilter);

  return (
    <div className="min-h-screen bg-memory-gradient">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-6 py-6">
          <button 
            onClick={() => navigate('/dashboard')}
            className="text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            ← 돌아가기
          </button>
          <h1 className="text-3xl font-bold text-foreground">추억의 타임라인</h1>
          <p className="text-muted-foreground mt-2">시간순으로 정리된 소중한 기억들</p>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-5xl">
        {/* Filters */}
        <div className="mb-8 flex flex-wrap gap-3">
          <FilterButton
            active={selectedFilter === 'all'}
            onClick={() => setSelectedFilter('all')}
            icon={<Filter className="w-4 h-4" />}
            label="전체"
          />
          <FilterButton
            active={selectedFilter === 'voice'}
            onClick={() => setSelectedFilter('voice')}
            icon={<Mic className="w-4 h-4" />}
            label="음성 기록"
          />
          <FilterButton
            active={selectedFilter === 'chat'}
            onClick={() => setSelectedFilter('chat')}
            icon={<MessageSquare className="w-4 h-4" />}
            label="AI 대화"
          />
          <FilterButton
            active={selectedFilter === 'text'}
            onClick={() => setSelectedFilter('text')}
            icon={<Calendar className="w-4 h-4" />}
            label="텍스트"
          />
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border"></div>

          {/* Memory Items */}
          <div className="space-y-8">
            {filteredMemories.map((memory, index) => (
              <MemoryItem key={memory.id} memory={memory} index={index} />
            ))}
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <LargeButton variant="secondary" size="default">
            더 많은 추억 보기
          </LargeButton>
        </div>
      </div>
    </div>
  );
}

function FilterButton({ active, onClick, icon, label }: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
        active 
          ? 'bg-primary text-primary-foreground shadow-soft' 
          : 'bg-card text-muted-foreground hover:bg-secondary'
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );
}

function MemoryItem({ memory, index }: { memory: Memory; index: number }) {
  const typeIcons = {
    voice: <Mic className="w-5 h-5" />,
    chat: <MessageSquare className="w-5 h-5" />,
    text: <Calendar className="w-5 h-5" />
  };

  const typeColors = {
    voice: 'bg-warm-gradient',
    chat: 'bg-family-gradient',
    text: 'bg-memory-gradient'
  };

  return (
    <div className="relative flex gap-6 group">
      {/* Timeline Node */}
      <div className={`absolute left-4 w-8 h-8 rounded-full ${typeColors[memory.type]} flex items-center justify-center text-primary-foreground z-10 shadow-soft`}>
        {typeIcons[memory.type]}
      </div>
      
      {/* Content */}
      <div className="ml-16 flex-1">
        <div className="bg-card rounded-2xl p-6 shadow-soft hover:shadow-medium transition-all duration-300 cursor-pointer animate-slide-up"
             style={{ animationDelay: `${index * 100}ms` }}>
          {/* Date */}
          <div className="flex items-center gap-2 text-muted-foreground mb-3">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{memory.date}</span>
          </div>
          
          {/* Title */}
          <h3 className="text-xl font-bold text-foreground mb-2">{memory.title}</h3>
          
          {/* Content Preview */}
          <p className="text-muted-foreground leading-relaxed mb-4">
            {memory.content}
          </p>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {memory.tags.map(tag => (
              <span key={tag} className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                #{tag}
              </span>
            ))}
          </div>
          
          {/* Actions */}
          <div className="flex items-center justify-between">
            <button className="text-primary hover:text-primary/80 transition-colors">
              자세히 보기 →
            </button>
            <button className="text-muted-foreground hover:text-destructive transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}