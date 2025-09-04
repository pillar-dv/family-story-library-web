import { useState, useRef } from "react";
import { LargeButton } from "@/components/ui/large-button";
import { Mic, MicOff, Pause, Play, Save, Trash2, Volume2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

export function VoiceRecorder() {
  const navigate = useNavigate();
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [transcription, setTranscription] = useState("");
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startRecording = () => {
    setIsRecording(true);
    setRecordingTime(0);
    
    // 타이머 시작
    intervalRef.current = setInterval(() => {
      setRecordingTime(prev => prev + 1);
    }, 1000);
    
    // 시뮬레이션: 3초 후 자동 텍스트 변환
    setTimeout(() => {
      setTranscription("안녕하세요. 저는 1950년 부산에서 태어났습니다. 어린 시절 바닷가에서 놀던 기억이 아직도 생생합니다...");
    }, 3000);
    
    toast.success("녹음을 시작합니다");
  };

  const stopRecording = () => {
    setIsRecording(false);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    toast.success("녹음이 완료되었습니다");
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const saveRecording = () => {
    toast.success("기록이 저장되었습니다");
    navigate('/dashboard');
  };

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
          <h1 className="text-3xl font-bold text-foreground">음성으로 기록하기</h1>
          <p className="text-muted-foreground mt-2">편하게 이야기해주세요. AI가 자동으로 정리해드립니다.</p>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 max-w-4xl">
        {/* Recording Interface */}
        <div className="bg-card rounded-2xl shadow-medium p-8 md:p-12">
          {/* Microphone Visual */}
          <div className="flex justify-center mb-8">
            <div className={`relative w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 ${
              isRecording ? 'bg-destructive/20 animate-pulse-soft' : 'bg-secondary'
            }`}>
              {isRecording ? (
                <Mic className="w-16 h-16 text-destructive" />
              ) : (
                <MicOff className="w-16 h-16 text-muted-foreground" />
              )}
              {isRecording && (
                <div className="absolute inset-0 rounded-full border-4 border-destructive/50 animate-ping" />
              )}
            </div>
          </div>

          {/* Timer */}
          <div className="text-center mb-8">
            <div className="text-4xl font-mono font-bold text-foreground">
              {formatTime(recordingTime)}
            </div>
            {isRecording && (
              <p className="text-muted-foreground mt-2">녹음 중...</p>
            )}
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mb-8">
            {!isRecording ? (
              <LargeButton
                variant="warm"
                size="lg"
                onClick={startRecording}
              >
                <Mic className="w-6 h-6" />
                녹음 시작
              </LargeButton>
            ) : (
              <>
                <LargeButton
                  variant="secondary"
                  size="lg"
                  onClick={() => setIsPaused(!isPaused)}
                >
                  {isPaused ? <Play className="w-6 h-6" /> : <Pause className="w-6 h-6" />}
                  {isPaused ? '계속' : '일시정지'}
                </LargeButton>
                <LargeButton
                  variant="default"
                  size="lg"
                  onClick={stopRecording}
                >
                  <MicOff className="w-6 h-6" />
                  녹음 종료
                </LargeButton>
              </>
            )}
          </div>

          {/* Tips */}
          <div className="bg-secondary rounded-xl p-6 mb-8">
            <h3 className="font-semibold text-foreground mb-3">💡 녹음 팁</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• 조용한 곳에서 녹음하시면 더 정확하게 변환됩니다</li>
              <li>• 천천히, 또박또박 말씀해주세요</li>
              <li>• 한 번에 5분 이내로 나누어 녹음하시면 좋습니다</li>
            </ul>
          </div>

          {/* Transcription */}
          {transcription && (
            <div className="border-t border-border pt-8">
              <h3 className="text-xl font-bold text-foreground mb-4">변환된 텍스트</h3>
              <div className="bg-background rounded-xl p-6 mb-6">
                <p className="text-lg leading-relaxed text-foreground whitespace-pre-wrap">
                  {transcription}
                </p>
              </div>
              
              <div className="flex gap-4">
                <LargeButton
                  variant="warm"
                  onClick={saveRecording}
                  className="flex-1"
                >
                  <Save className="w-5 h-5" />
                  저장하기
                </LargeButton>
                <LargeButton
                  variant="ghost"
                  onClick={() => {
                    setTranscription("");
                    setRecordingTime(0);
                  }}
                >
                  <Trash2 className="w-5 h-5" />
                  다시 녹음
                </LargeButton>
              </div>
            </div>
          )}
        </div>

        {/* Recent Recordings */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">최근 녹음</h2>
          <div className="space-y-3">
            <RecordingItem title="어린 시절 이야기" date="2024.01.15" duration="3:45" />
            <RecordingItem title="결혼과 가정생활" date="2024.01.14" duration="5:12" />
            <RecordingItem title="직장 생활의 추억" date="2024.01.13" duration="4:30" />
          </div>
        </div>
      </div>
    </div>
  );
}

function RecordingItem({ title, date, duration }: {
  title: string;
  date: string;
  duration: string;
}) {
  return (
    <div className="bg-card p-4 rounded-xl border border-border hover:border-primary/30 transition-all cursor-pointer flex justify-between items-center">
      <div>
        <h4 className="font-semibold text-foreground">{title}</h4>
        <p className="text-sm text-muted-foreground">{date} · {duration}</p>
      </div>
      <button className="p-2 hover:bg-secondary rounded-lg transition-colors">
        <Volume2 className="w-5 h-5 text-muted-foreground" />
      </button>
    </div>
  );
}