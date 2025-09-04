import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { LargeButton } from "@/components/ui/large-button";
import { 
  Mic, 
  MessageSquare, 
  BookOpen, 
  Calendar,
  Users,
  Plus,
  Clock,
  Heart
} from "lucide-react";

export function Dashboard() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');
  const [recentMemories] = useState([
    { id: 1, date: "2024년 1월 15일", title: "첫 만남의 추억", type: "대화" },
    { id: 2, date: "2024년 1월 14일", title: "고향 이야기", type: "음성" },
    { id: 3, date: "2024년 1월 13일", title: "자녀들 어린시절", type: "대화" }
  ]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-6 py-6">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                안녕하세요, {userData.name || '사용자'}님
              </h1>
              <p className="text-muted-foreground mt-1">
                {userData.familyName || '우리 가족'} 공간
              </p>
            </div>
            <div className="flex gap-4">
              <LargeButton
                variant="ghost"
                size="icon"
                onClick={() => navigate('/family')}
              >
                <Users className="w-6 h-6" />
              </LargeButton>
              <LargeButton
                variant="ghost"
                size="icon"
                onClick={async () => {
                  await supabase.auth.signOut();
                  toast({
                    title: '로그아웃 되었습니다',
                    description: '다시 만나요!',
                  });
                  navigate('/');
                }}
              >
                <LogOut className="w-6 h-6" />
              </LargeButton>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        {/* Quick Actions */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-foreground">오늘은 무엇을 기록하시겠어요?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            <QuickActionCard
              icon={<Mic className="w-8 h-8" />}
              title="음성 기록"
              description="편하게 말로 기록하기"
              color="warm"
              onClick={() => navigate('/record')}
            />
            <QuickActionCard
              icon={<MessageSquare className="w-8 h-8" />}
              title="AI와 대화"
              description="질문에 답하며 회상하기"
              color="family"
              onClick={() => navigate('/chat')}
            />
            <QuickActionCard
              icon={<Calendar className="w-8 h-8" />}
              title="추억 달력"
              description="날짜별 기록 보기"
              color="memory"
              onClick={() => navigate('/timeline')}
            />
            <QuickActionCard
              icon={<BookOpen className="w-8 h-8" />}
              title="자서전 보기"
              description="지금까지의 이야기"
              color="default"
              onClick={() => navigate('/autobiography')}
            />
          </div>
        </section>

        {/* Recent Memories */}
        <section className="mb-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">최근 기록</h2>
            <LargeButton variant="ghost" onClick={() => navigate('/timeline')}>
              전체보기
            </LargeButton>
          </div>
          
          <div className="space-y-4">
            {recentMemories.map(memory => (
              <MemoryCard key={memory.id} {...memory} />
            ))}
          </div>
        </section>

        {/* Family Members */}
        <section>
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-foreground">가족 구성원</h2>
            <LargeButton variant="ghost" size="default">
              <Plus className="w-5 h-5 mr-2" />
              초대하기
            </LargeButton>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4">
            <FamilyMemberCard 
              name={userData.name || "나"}
              role={userData.role || "본인"}
              isMe={true}
            />
            <FamilyMemberCard 
              name="김철수"
              role="아들"
            />
            <FamilyMemberCard 
              name="김영희"
              role="딸"
            />
          </div>
        </section>
      </div>
    </div>
  );
}

function QuickActionCard({ 
  icon, 
  title, 
  description, 
  color = "default",
  onClick 
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  color?: "warm" | "family" | "memory" | "default";
  onClick: () => void;
}) {
  const bgColors = {
    warm: "bg-warm-gradient",
    family: "bg-family-gradient", 
    memory: "bg-memory-gradient",
    default: "bg-primary"
  };

  return (
    <button
      onClick={onClick}
      className={`${bgColors[color]} p-6 rounded-2xl text-left hover:scale-[1.02] transition-all duration-300 shadow-soft hover:shadow-medium`}
    >
      <div className="text-primary-foreground mb-3">{icon}</div>
      <h3 className="text-xl font-bold text-primary-foreground mb-1">{title}</h3>
      <p className="text-primary-foreground/80">{description}</p>
    </button>
  );
}

function MemoryCard({ date, title, type }: {
  date: string;
  title: string;
  type: string;
}) {
  return (
    <div className="bg-card p-6 rounded-xl border border-border hover:border-primary/30 transition-all duration-300 cursor-pointer">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
          <div className="flex items-center gap-4 text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {date}
            </span>
            <span className="bg-secondary px-3 py-1 rounded-full text-sm">
              {type}
            </span>
          </div>
        </div>
        <Heart className="w-5 h-5 text-muted-foreground hover:text-destructive transition-colors" />
      </div>
    </div>
  );
}

function FamilyMemberCard({ name, role, isMe = false }: {
  name: string;
  role: string;
  isMe?: boolean;
}) {
  return (
    <div className={`bg-card p-6 rounded-xl border-2 ${isMe ? 'border-primary' : 'border-border'}`}>
      <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mb-4 mx-auto">
        <Users className="w-8 h-8 text-primary" />
      </div>
      <h3 className="text-lg font-semibold text-center text-foreground">{name}</h3>
      <p className="text-center text-muted-foreground">{role}</p>
      {isMe && (
        <span className="block text-center text-primary text-sm mt-2">나</span>
      )}
    </div>
  );
}