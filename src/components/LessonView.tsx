import React, { useState } from 'react';
import { TopicContent, StudentProfile, UserProgress } from '../types';
import { PracticeModal } from './PracticeModal';
import { FinalQuizModal } from './FinalQuizModal';
import { FlashCardModal } from './FlashCardModal';
import { 
  BookOpen, 
  CheckCircle2, 
  Sparkles, 
  ArrowLeft, 
  ArrowRight, 
  Target, 
  Award, 
  Gamepad2, 
  Lightbulb, 
  Lock,
  Unlock,
  Volume2,
  BookMarked,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { soundManager } from '../utils/sound';
import { speakText } from '../utils/speech';

interface Props {
  topic: TopicContent;
  profile: StudentProfile;
  progress: UserProgress;
  onBack: () => void;
  onUpdateProgress: (updated: UserProgress) => void;
}

export const LessonView: React.FC<Props> = ({
  topic,
  profile,
  progress,
  onBack,
  onUpdateProgress
}) => {
  const [activeSection, setActiveSection] = useState(0);
  const [showThinkingAnswer, setShowThinkingAnswer] = useState(false);
  const [activePracticeIndex, setActivePracticeIndex] = useState<number | null>(null);
  const [showFinalQuiz, setShowFinalQuiz] = useState(false);
  const [showFlashCards, setShowFlashCards] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  const isLessonCompleted = progress.completedLessons.includes(topic.id);
  const quizRecord = progress.quizScores[topic.id];
  const isQuizUnlocked = progress.unlockedQuizzes[topic.id] || isLessonCompleted || quizRecord?.passed;

  const handleMarkLessonComplete = () => {
    soundManager.playCorrectSound();
    if (!progress.completedLessons.includes(topic.id)) {
      const updatedLessons = [...progress.completedLessons, topic.id];
      const updatedUnlocked = { ...progress.unlockedQuizzes, [topic.id]: true };
      onUpdateProgress({
        ...progress,
        completedLessons: updatedLessons,
        unlockedQuizzes: updatedUnlocked
      });
    }
  };

  const handlePracticeComplete = (score: number) => {
    const updatedScores = { ...progress.practiceScores, [topic.id]: Math.max(progress.practiceScores[topic.id] || 0, score) };
    onUpdateProgress({
      ...progress,
      practiceScores: updatedScores
    });
  };

  const handleQuizComplete = (topicId: number, score: number, total: number) => {
    const passed = score >= 7;
    const updatedQuizScores = {
      ...progress.quizScores,
      [topicId]: { score, total, passed, timestamp: new Date().toLocaleDateString('th-TH') }
    };
    onUpdateProgress({
      ...progress,
      quizScores: updatedQuizScores
    });
  };

  const handleReviewLessonForRetake = () => {
    soundManager.playClickSound();
    const updatedUnlocked = { ...progress.unlockedQuizzes, [topic.id]: true };
    onUpdateProgress({
      ...progress,
      unlockedQuizzes: updatedUnlocked
    });
    setShowFinalQuiz(true);
  };

  const handleSpeakText = (text: string) => {
    soundManager.playClickSound();
    speakText(text);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300 pb-safe">
      {/* Top Navigation Back & Flashcard Button */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          onClick={() => { soundManager.playClickSound(); onBack(); }}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-indigo-600 bg-white dark:bg-slate-800 px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xs transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          กลับสู่หน้ารายการบทเรียน
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={() => { soundManager.playClickSound(); setShowFlashCards(true); }}
            className="flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-semibold shadow-md transition-all"
          >
            <BookMarked className="w-4 h-4" />
            Flash Card ทบทวนเนื้อหา
          </button>
          <span className="text-xs font-semibold px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200">
            เรื่องที่ {topic.id} จาก 7
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-900 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3">
          <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <BookOpen className="w-4 h-4" />
            <span>วิชาประวัติศาสตร์ไทย (ส21104) · ม.1</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{topic.title}</h1>
          <p className="text-indigo-100 text-sm sm:text-base max-w-2xl">{topic.subtitle}</p>
        </div>
      </div>

      {/* KPA & Indicators Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-indigo-600 dark:text-indigo-400 font-bold text-base">
            <Target className="w-5 h-5" />
            <h2>จุดประสงค์การเรียนรู้ และตัวชี้วัด (K-P-A)</h2>
          </div>
          <button
            type="button"
            onClick={() => handleSpeakText(`${topic.kpa.knowledge} ${topic.kpa.process} ${topic.kpa.attitude}`)}
            className="p-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors"
            title="ฟังเสียงอ่านจุดประสงค์"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md">
              ด้านความรู้ (Knowledge - K)
            </span>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{topic.kpa.knowledge}</p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
              ด้านทักษะ (Process - P)
            </span>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{topic.kpa.process}</p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md">
              ด้านเจตคติ (Attitude - A)
            </span>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{topic.kpa.attitude}</p>
          </div>
        </div>

        <div className="p-4 bg-indigo-50/60 dark:bg-indigo-950/40 rounded-2xl border border-indigo-100 flex items-start gap-3">
          <Award className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="text-xs font-bold text-indigo-900 dark:text-indigo-200">ตัวชี้วัดสาระการเรียนรู้แกนกลาง:</span>
            <p className="text-xs text-indigo-800 dark:text-indigo-300 font-medium">{topic.kpa.indicator}</p>
          </div>
        </div>
      </div>

      {/* Micro-Learning Lesson Content (Tabs & Accordions) */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden">
        {/* Step Progress Bar */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between max-w-xl mx-auto relative px-4">
            {/* Background connecting bar */}
            <div className="absolute left-10 right-10 top-5 -translate-y-1/2 h-1 bg-slate-200 dark:bg-slate-700 z-0" />
            
            {topic.sections.map((sec, idx) => {
              const isPassed = idx < activeSection;
              const isCurrent = idx === activeSection;

              return (
                <button
                  key={idx}
                  onClick={() => { soundManager.playClickSound(); setActiveSection(idx); }}
                  className="relative z-10 flex flex-col items-center group focus:outline-hidden"
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all shadow-md ${
                    isCurrent
                      ? 'bg-indigo-600 text-white ring-4 ring-indigo-600/20 scale-110'
                      : isPassed
                      ? 'bg-emerald-600 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-2 border-slate-300 dark:border-slate-600'
                  }`}>
                    {isPassed ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                  </div>
                  <span className={`text-xs font-semibold mt-2 transition-colors whitespace-nowrap ${
                    isCurrent ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-slate-500 group-hover:text-slate-800'
                  }`}>
                    หัวข้อย่อย {idx + 1}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Content Display */}
        <div className="p-6 sm:p-8 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {topic.sections[activeSection].heading}
              </h2>
              <button
                type="button"
                onClick={() => handleSpeakText(topic.sections[activeSection].content.join(' '))}
                className="p-2 rounded-xl bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors flex items-center gap-1.5 text-xs font-semibold shrink-0"
              >
                <Volume2 className="w-4 h-4" />
                <span>ฟังเสียงบรรยาย</span>
              </button>
            </div>

            <div className="space-y-3">
              {topic.sections[activeSection].content.map((paragraph, pIdx) => (
                <p key={pIdx} className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            {topic.sections[activeSection].keyPoints && (
              <div className="mt-6 p-5 bg-indigo-50/70 dark:bg-indigo-950/40 rounded-2xl border border-indigo-100 space-y-2.5">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  สาระสำคัญควรจำ (Key Takeaways)
                </span>
                <ul className="space-y-2">
                  {topic.sections[activeSection].keyPoints?.map((kp, kIdx) => (
                    <li key={kIdx} className="text-xs sm:text-sm text-indigo-900 dark:text-indigo-200 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2 shrink-0" />
                      <span>{kp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Bottom Lesson Navigation */}
          <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <button
              onClick={() => { soundManager.playClickSound(); setActiveSection(Math.max(0, activeSection - 1)); }}
              disabled={activeSection === 0}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl disabled:opacity-40 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              หัวข้อก่อนหน้า
            </button>

            {activeSection < topic.sections.length - 1 ? (
              <button
                onClick={() => { soundManager.playClickSound(); setActiveSection(activeSection + 1); }}
                className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md transition-all"
              >
                หัวข้อถัดไป
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleMarkLessonComplete}
                className={`flex items-center gap-2 px-6 py-2.5 text-white text-sm font-semibold rounded-xl shadow-md transition-all ${
                  isLessonCompleted ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/20' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-600/20'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                {isLessonCompleted ? 'อ่านบทเรียนจบแล้ว (ปลดล็อกแบบทดสอบ)' : 'บันทึกอ่านจบบทเรียนนี้'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Thinking Question ("คำถามชวนคิด") Section */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 text-amber-800 dark:text-amber-300 font-bold text-base">
            <Lightbulb className="w-5 h-5 text-amber-600" />
            <h2>คำถามชวนคิด สร้างการเรียนรู้เชิงวิเคราะห์</h2>
          </div>
          <button
            type="button"
            onClick={() => handleSpeakText(topic.thinkingQuestion.question)}
            className="p-2 rounded-xl bg-amber-100 text-amber-800 hover:bg-amber-200 transition-colors"
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>
        <p className="text-slate-800 dark:text-slate-200 font-medium text-sm sm:text-base">
          ❓ {topic.thinkingQuestion.question}
        </p>
        <p className="text-xs text-amber-700 italic">
          💡 แนวคิดแนะนำ: {topic.thinkingQuestion.hint}
        </p>

        <div className="pt-2">
          {!showThinkingAnswer ? (
            <button
              onClick={() => { soundManager.playClickSound(); setShowThinkingAnswer(true); }}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-xl shadow-sm transition-all"
            >
              ดูแนวคำตอบอภิปราย
            </button>
          ) : (
            <div className="p-4 bg-white/90 dark:bg-slate-900 rounded-2xl border border-amber-200 space-y-2 animate-in fade-in duration-200">
              <span className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                แนวคำตอบสรุป:
              </span>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {topic.thinkingQuestion.sampleAnswer}
              </p>
              <button
                onClick={() => { soundManager.playClickSound(); setShowThinkingAnswer(false); }}
                className="text-xs text-amber-600 hover:underline font-semibold pt-1 block"
              >
                ซ่อนแนวคำตอบ
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Interactive Skill Practice & Final Quiz Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Practice Exercises Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-indigo-600 dark:text-indigo-400 font-bold text-base">
              <Gamepad2 className="w-5 h-5" />
              <h3>แบบฝึกทักษะเชิงโต้ตอบ (2-3 ข้อ)</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              ฝึกทักษะด้วยรูปแบบการจับคู่ เติมคำ และผิด/ถูก พร้อมเสียงประกอบและสรุปคะแนน (ทำซ้ำได้ตลอดเวลา)
            </p>
            {progress.practiceScores[topic.id] !== undefined && (
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-xl text-xs font-semibold border border-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                คะแนนฝึกทักษะสูงสุด: {progress.practiceScores[topic.id]}%
              </div>
            )}
          </div>

          <div className="space-y-2.5 pt-4">
            {topic.practiceExercises.map((ex, idx) => (
              <button
                key={ex.id}
                onClick={() => { soundManager.playClickSound(); setActivePracticeIndex(idx); }}
                className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 border border-slate-200 transition-all text-left group"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600">
                    แบบฝึกหัดชุดที่ {idx + 1} ({ex.type === 'matching' ? 'จับคู่' : ex.type === 'fill_blank' ? 'เติมคำ' : ex.type === 'true_false' ? 'ถูก/ผิด' : 'ปรนัย'})
                  </span>
                  <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm group-hover:text-indigo-600 transition-colors">
                    {ex.title}
                  </h4>
                </div>
                <span className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 text-slate-700 shadow-xs border border-slate-200">
                  เริ่มทำ →
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Final Quiz Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-sm space-y-5 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-violet-600 dark:text-violet-400 font-bold text-base">
              <Award className="w-5 h-5" />
              <h3>แบบทดสอบเก็บคะแนน 10 ข้อ</h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              แบบปรนัย 4 ตัวเลือก จำนวน 10 ข้อ ท้ายบทเรียน (เกณฑ์ผ่าน 7 ข้อ) พร้อมการ์ดสรุปคะแนนส่ง D-Classroom
            </p>

            {quizRecord ? (
              <div className={`p-3 rounded-2xl border text-xs font-semibold flex items-center justify-between ${
                quizRecord.passed ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}>
                <span>สถานะ: {quizRecord.passed ? 'ผ่านเกณฑ์แล้ว ✅' : 'ยังไม่ผ่านเกณฑ์ ⚠️'} ({quizRecord.score}/10)</span>
                <span className="text-[10px] opacity-80">{quizRecord.timestamp}</span>
              </div>
            ) : (
              <div className="p-3 rounded-2xl bg-slate-50 border text-xs text-slate-500 flex items-center gap-2">
                {isQuizUnlocked ? <Unlock className="w-4 h-4 text-emerald-500" /> : <Lock className="w-4 h-4 text-amber-500" />}
                <span>{isQuizUnlocked ? 'ปลดล็อกแบบทดสอบแล้ว' : 'อ่านบทเรียนให้จบเพื่อปลดล็อกแบบทดสอบ'}</span>
              </div>
            )}
          </div>

          <div className="pt-4">
            <button
              onClick={() => { soundManager.playClickSound(); setShowFinalQuiz(true); }}
              className={`w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-semibold text-sm shadow-md transition-all ${
                quizRecord
                  ? 'bg-slate-900 hover:bg-slate-800 text-white'
                  : 'bg-violet-600 hover:bg-violet-700 text-white shadow-violet-600/20'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              {quizRecord ? 'ทำแบบทดสอบซ้ำ (ต้องทบทวนบทเรียน)' : 'เริ่มทำแบบทดสอบ 10 ข้อ'}
            </button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {activePracticeIndex !== null && (
        <PracticeModal
          exercise={topic.practiceExercises[activePracticeIndex]}
          topicTitle={topic.title}
          profile={profile}
          isOpen={activePracticeIndex !== null}
          onClose={() => setActivePracticeIndex(null)}
          onComplete={handlePracticeComplete}
        />
      )}

      {showFinalQuiz && (
        <FinalQuizModal
          questions={topic.finalQuiz}
          topicTitle={topic.title}
          profile={profile}
          isOpen={showFinalQuiz}
          onClose={() => setShowFinalQuiz(false)}
          onCompleteQuiz={handleQuizComplete}
          topicId={topic.id}
          hasAlreadyPassed={quizRecord?.passed || false}
          onReviewLessonNeeded={handleReviewLessonForRetake}
        />
      )}

      {showFlashCards && (
        <FlashCardModal
          topicTitle={topic.title}
          cards={topic.flashCards}
          isOpen={showFlashCards}
          onClose={() => setShowFlashCards(false)}
        />
      )}
    </div>
  );
};
