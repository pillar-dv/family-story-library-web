import { LargeButton } from "@/components/ui/large-button";
import { Users, Mic, BookOpen, Calendar, Heart, MessageCircle, LogIn } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Session } from "@supabase/supabase-js";

export function Landing() {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session | null>(null);

  useEffect(() => {
    // Set up auth state listener FIRST
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
        if (session) {
          navigate('/dashboard');
        }
      }
    );

    // THEN check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        navigate('/dashboard');
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-warm-gradient opacity-10"></div>
        <div className="container mx-auto px-6 py-20 relative">
          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              우리 가족의 소중한 이야기를<br />
              <span className="text-primary">영원히 간직하세요</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed">
              음성으로 쉽게 기록하고, AI가 도와드리는<br />
              가족 자서전 서비스
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <LargeButton 
                variant="warm" 
                size="lg"
                onClick={() => navigate('/auth')}
                className="animate-slide-up"
              >
                <LogIn className="w-6 h-6" />
                로그인 / 회원가입
              </LargeButton>
              <LargeButton 
                variant="secondary" 
                size="lg"
                onClick={() => navigate('/demo')}
                className="animate-slide-up animation-delay-100"
              >
                <BookOpen className="w-6 h-6" />
                체험해보기
              </LargeButton>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-foreground">
            누구나 쉽게 사용할 수 있어요
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <FeatureCard
              icon={<Mic className="w-12 h-12 text-primary" />}
              title="음성으로 간편하게"
              description="키보드 입력이 어려우신가요? 편하게 말씀만 하세요. AI가 자동으로 기록해드립니다."
            />
            <FeatureCard
              icon={<MessageCircle className="w-12 h-12 text-accent" />}
              title="AI와 대화하며 회상"
              description="무엇을 기록할지 고민되시나요? AI가 추억을 떠올릴 수 있는 질문을 드립니다."
            />
            <FeatureCard
              icon={<Users className="w-12 h-12 text-primary" />}
              title="가족과 함께"
              description="가족 구성원들이 함께 이야기를 더하고, 소중한 추억을 공유할 수 있습니다."
            />
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-memory-gradient">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-foreground">
            이렇게 진행됩니다
          </h2>
          
          <div className="max-w-4xl mx-auto">
            <ProcessStep 
              number="1" 
              title="편하게 대화하세요"
              description="AI가 던지는 질문에 편하게 답변해주세요. 음성이나 텍스트 모두 가능합니다."
            />
            <ProcessStep 
              number="2" 
              title="추억이 정리됩니다"
              description="대화 내용이 자동으로 정리되어 시간순, 주제별로 저장됩니다."
            />
            <ProcessStep 
              number="3" 
              title="자서전이 완성됩니다"
              description="모인 이야기들이 아름다운 자서전으로 만들어집니다."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            지금 시작하세요
          </h2>
          <p className="text-xl mb-8 opacity-90">
            가족의 이야기는 세상에서 가장 소중한 유산입니다
          </p>
          <LargeButton 
            variant="secondary" 
            size="xl"
            onClick={() => navigate('/onboarding')}
          >
            무료로 시작하기
          </LargeButton>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string;
}) {
  return (
    <div className="bg-background p-8 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}

function ProcessStep({ number, title, description }: {
  number: string;
  title: string;
  description: string;
}) {
  return (
    <div className="flex gap-6 mb-12 items-start">
      <div className="flex-shrink-0 w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold shadow-soft">
        {number}
      </div>
      <div className="flex-1">
        <h3 className="text-2xl font-bold mb-2 text-foreground">{title}</h3>
        <p className="text-lg text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}