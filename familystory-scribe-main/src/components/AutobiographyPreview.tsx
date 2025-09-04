import { useNavigate } from "react-router-dom";
import { BookOpen, Download, Share2, Edit, ChevronLeft, ChevronRight } from "lucide-react";
import { LargeButton } from "@/components/ui/large-button";
import { toast } from "sonner";

export function AutobiographyPreview() {
  const navigate = useNavigate();
  const userData = JSON.parse(localStorage.getItem('userData') || '{}');

  const chapters = [
    { id: 1, title: "제1장: 어린 시절", pages: "1-15" },
    { id: 2, title: "제2장: 청춘의 꿈", pages: "16-35" },
    { id: 3, title: "제3장: 사랑과 결혼", pages: "36-52" },
    { id: 4, title: "제4장: 가족의 탄생", pages: "53-78" },
    { id: 5, title: "제5장: 인생의 전환점", pages: "79-95" },
    { id: 6, title: "제6장: 황혼의 지혜", pages: "96-110" }
  ];

  const handleDownload = () => {
    toast.success("자서전 PDF 다운로드를 시작합니다");
  };

  const handleShare = () => {
    toast.success("공유 링크가 복사되었습니다");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-6 py-6">
          <button 
            onClick={() => navigate('/dashboard')}
            className="text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            ← 돌아가기
          </button>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-foreground">나의 자서전</h1>
              <p className="text-muted-foreground mt-2">
                {userData.name || '사용자'}님의 인생 이야기
              </p>
            </div>
            <div className="flex gap-3">
              <LargeButton variant="ghost" size="icon" onClick={handleShare}>
                <Share2 className="w-5 h-5" />
              </LargeButton>
              <LargeButton variant="ghost" size="icon" onClick={handleDownload}>
                <Download className="w-5 h-5" />
              </LargeButton>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Book Preview */}
          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl shadow-medium overflow-hidden">
              {/* Book Cover */}
              <div className="bg-warm-gradient p-12 text-center">
                <BookOpen className="w-24 h-24 text-primary-foreground mx-auto mb-6" />
                <h2 className="text-4xl font-bold text-primary-foreground mb-4">
                  나의 인생 이야기
                </h2>
                <p className="text-2xl text-primary-foreground/80">
                  {userData.name || '저자명'}
                </p>
                <p className="text-lg text-primary-foreground/60 mt-2">
                  {userData.familyName || '우리 가족'} 이야기
                </p>
              </div>

              {/* Sample Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground">머리말</h3>
                <div className="prose prose-lg text-muted-foreground leading-relaxed">
                  <p className="mb-4">
                    이 책은 제가 살아온 {userData.birthYear ? `${new Date().getFullYear() - parseInt(userData.birthYear)}년` : '긴 세월'}의 
                    이야기를 담은 자서전입니다. 어린 시절부터 현재까지, 
                    제 인생의 중요한 순간들과 소중한 사람들과의 추억을 기록했습니다.
                  </p>
                  <p className="mb-4">
                    가족들에게 전하고 싶은 이야기, 후손들에게 남기고 싶은 지혜, 
                    그리고 제가 살아온 시대의 모습을 진솔하게 담았습니다.
                  </p>
                  <p>
                    이 책이 우리 가족의 소중한 유산이 되기를 바랍니다.
                  </p>
                </div>

                {/* Navigation */}
                <div className="flex justify-between items-center mt-8">
                  <LargeButton variant="ghost" disabled>
                    <ChevronLeft className="w-5 h-5" />
                    이전 페이지
                  </LargeButton>
                  <span className="text-muted-foreground">1 / 110</span>
                  <LargeButton variant="ghost">
                    다음 페이지
                    <ChevronRight className="w-5 h-5" />
                  </LargeButton>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Book Info */}
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <h3 className="text-xl font-bold mb-4 text-foreground">책 정보</h3>
              <div className="space-y-3 text-muted-foreground">
                <div className="flex justify-between">
                  <span>총 페이지</span>
                  <span className="font-semibold text-foreground">110쪽</span>
                </div>
                <div className="flex justify-between">
                  <span>챕터 수</span>
                  <span className="font-semibold text-foreground">6장</span>
                </div>
                <div className="flex justify-between">
                  <span>작성 기간</span>
                  <span className="font-semibold text-foreground">3개월</span>
                </div>
                <div className="flex justify-between">
                  <span>완성도</span>
                  <span className="font-semibold text-foreground">85%</span>
                </div>
              </div>
              
              <div className="mt-4">
                <div className="w-full bg-border rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>

            {/* Chapters */}
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <h3 className="text-xl font-bold mb-4 text-foreground">목차</h3>
              <div className="space-y-2">
                {chapters.map(chapter => (
                  <button
                    key={chapter.id}
                    className="w-full text-left p-3 rounded-lg hover:bg-secondary transition-colors group"
                  >
                    <div className="flex justify-between items-center">
                      <span className="text-foreground group-hover:text-primary transition-colors">
                        {chapter.title}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {chapter.pages}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <LargeButton 
                variant="warm" 
                className="w-full"
                onClick={() => navigate('/chat')}
              >
                <Edit className="w-5 h-5" />
                내용 추가하기
              </LargeButton>
              <LargeButton 
                variant="secondary" 
                className="w-full"
                onClick={handleDownload}
              >
                <Download className="w-5 h-5" />
                PDF로 다운로드
              </LargeButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}