import { useState } from "react";
import { LargeButton } from "@/components/ui/large-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useNavigate } from "react-router-dom";
import { User, Users, ChevronRight, Calendar } from "lucide-react";
import { toast } from "sonner";

export function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({
    name: "",
    birthYear: "",
    familyName: "",
    role: "본인"
  });

  const handleNext = () => {
    if (step === 1 && !userData.name) {
      toast.error("이름을 입력해주세요");
      return;
    }
    if (step === 2 && !userData.familyName) {
      toast.error("가족 이름을 입력해주세요");
      return;
    }
    
    if (step < 3) {
      setStep(step + 1);
    } else {
      // 데이터 저장 후 대시보드로 이동
      localStorage.setItem('userData', JSON.stringify(userData));
      toast.success("환영합니다! 가족 공간이 생성되었습니다.");
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-memory-gradient flex items-center justify-center p-6">
      <div className="max-w-2xl w-full">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm text-muted-foreground">단계 {step}/3</span>
            <span className="text-sm text-muted-foreground">
              {step === 1 ? "개인 정보" : step === 2 ? "가족 설정" : "확인"}
            </span>
          </div>
          <div className="w-full bg-border rounded-full h-3">
            <div 
              className="bg-primary h-3 rounded-full transition-all duration-500"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        <div className="bg-card rounded-2xl shadow-medium p-8 md:p-12 animate-fade-in">
          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <User className="w-16 h-16 text-primary mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-foreground">어떻게 불러드릴까요?</h2>
                <p className="text-lg text-muted-foreground mt-2">편하게 불러드릴 이름을 알려주세요</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-lg mb-2 block">이름</Label>
                  <Input
                    id="name"
                    type="text"
                    value={userData.name}
                    onChange={(e) => setUserData({...userData, name: e.target.value})}
                    placeholder="예: 김영희"
                    className="text-lg h-14"
                  />
                </div>
                
                <div>
                  <Label htmlFor="birthYear" className="text-lg mb-2 block">
                    출생년도 (선택사항)
                  </Label>
                  <Input
                    id="birthYear"
                    type="text"
                    value={userData.birthYear}
                    onChange={(e) => setUserData({...userData, birthYear: e.target.value})}
                    placeholder="예: 1950"
                    className="text-lg h-14"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Users className="w-16 h-16 text-accent mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-foreground">가족 공간 만들기</h2>
                <p className="text-lg text-muted-foreground mt-2">가족들과 함께 이야기를 나눌 공간입니다</p>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="familyName" className="text-lg mb-2 block">우리 가족 이름</Label>
                  <Input
                    id="familyName"
                    type="text"
                    value={userData.familyName}
                    onChange={(e) => setUserData({...userData, familyName: e.target.value})}
                    placeholder="예: 행복한 김씨네"
                    className="text-lg h-14"
                  />
                </div>
                
                <div>
                  <Label htmlFor="role" className="text-lg mb-2 block">가족 내 역할</Label>
                  <select
                    id="role"
                    value={userData.role}
                    onChange={(e) => setUserData({...userData, role: e.target.value})}
                    className="w-full text-lg h-14 px-4 rounded-lg border border-input bg-background"
                  >
                    <option value="본인">본인</option>
                    <option value="아버지">아버지</option>
                    <option value="어머니">어머니</option>
                    <option value="할아버지">할아버지</option>
                    <option value="할머니">할머니</option>
                    <option value="아들">아들</option>
                    <option value="딸">딸</option>
                    <option value="기타">기타</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-8">
                <Calendar className="w-16 h-16 text-primary mx-auto mb-4" />
                <h2 className="text-3xl font-bold text-foreground">준비가 완료되었습니다!</h2>
                <p className="text-lg text-muted-foreground mt-2">이제 가족의 이야기를 시작해보세요</p>
              </div>
              
              <div className="bg-secondary rounded-xl p-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">이름</span>
                  <span className="font-semibold text-foreground">{userData.name}</span>
                </div>
                {userData.birthYear && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">출생년도</span>
                    <span className="font-semibold text-foreground">{userData.birthYear}년</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">가족 이름</span>
                  <span className="font-semibold text-foreground">{userData.familyName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">역할</span>
                  <span className="font-semibold text-foreground">{userData.role}</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <LargeButton
                variant="ghost"
                onClick={() => setStep(step - 1)}
                className="flex-1"
              >
                이전
              </LargeButton>
            )}
            <LargeButton
              variant="warm"
              onClick={handleNext}
              className="flex-1"
            >
              {step === 3 ? "시작하기" : "다음"}
              <ChevronRight className="w-5 h-5" />
            </LargeButton>
          </div>
        </div>
      </div>
    </div>
  );
}