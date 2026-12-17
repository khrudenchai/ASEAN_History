import React, { useState } from 'react';
import { QuizQuestion, StudentProfile } from '../types';
import { Award, CheckCircle2, AlertTriangle, Sparkles, X, BookOpen, Volume2 } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { speakText } from '../utils/speech';

interface Props {
  questions: QuizQuestion[];
  topicTitle: string;
  profile: StudentProfile;
  isOpen: boolean;
  onClose: () => void;
  onCompleteQuiz: (topicId: number, score: number, total: number) => void;
  topicId: number;
  hasAlreadyPassed: boolean;
  onReviewLessonNeeded: () => void;
}

export const FinalQuizModal: React.FC<Props> = ({
  questions,
  topicTitle,
  profile,
  isOpen,
  onClose,
  onCompleteQuiz,
  topicId,
  hasAlreadyPassed,
  onReviewLessonNeeded
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [scoreResult, setScoreResult] = useState<{ score: number; total: number; passed: boolean } | null>(null);

  if (!isOpen) return null;

  const currentQ = questions[currentIndex];

  const handleSelectOption = (optionIdx: number) => {
    soundManager.playClickSound();
    setSelectedAnswers(prev => ({ ...prev, [currentQ.id]: optionIdx }));
  };

  const handleNext = () => {
    soundManager.playClickSound();
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    soundManager.playClickSound();
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSubmitQuiz = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const passed = correctCount >= 7; // ผ่านเกณฑ์ 7/10 ข้อ
    setScoreResult({ score: correctCount, total: questions.length, passed });
    setSubmitted(true);
    onCompleteQuiz(topicId, correctCount, questions.length);

    if (passed) {
      soundManager.playCorrectSound();
    } else {
      soundManager.playWrongSound();
    }
  };

  const handleRetakeRequest = () => {
    soundManager.playClickSound();
    onReviewLessonNeeded();
    onClose();
  };

  const handleSpeak = (text: string) => {
    soundManager.playClickSound();
    speakText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[95vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white flex items-center justify-between shrink-0">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-md">
              แบบทดสอบเก็บคะแนน (ปรนัย 4 ตัวเลือก 10 ข้อ)
            </span>
            <h2 className="text-lg font-bold mt-1">{topicTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {!submitted ? (
            <div className="space-y-6">
              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
                  <span>คำถามข้อที่ {currentIndex + 1} จาก {questions.length}</span>
                  <span>{Math.round(((currentIndex + 1) / questions.length) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              {/* Question Card */}
              <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 flex items-start justify-between gap-3">
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                  {currentIndex + 1}. {currentQ.question}
                </h3>
                <button
                  type="button"
                  onClick={() => handleSpeak(currentQ.question)}
                  className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 shrink-0"
                  title="ฟังเสียงอ่านโจทย์"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, oIdx) => {
                  const isSelected = selectedAnswers[currentQ.id] === oIdx;
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => handleSelectOption(oIdx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all flex items-center justify-between ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <span>{opt}</span>
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {String.fromCharCode(65 + oIdx)}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={currentIndex === 0}
                  className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl disabled:opacity-40 transition-colors"
                >
                  ← ข้อก่อนหน้า
                </button>

                {currentIndex < questions.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-xl shadow-md transition-all"
                  >
                    ข้อต่อไป →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitQuiz}
                    className="flex items-center gap-2 px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-emerald-600/20 transition-all"
                  >
                    <Sparkles className="w-4 h-4" />
                    ส่งคำตอบและตรวจผลสอบ
                  </button>
                )}
              </div>
            </div>
          ) : (
            /* Quiz Result & D-Classroom Score Card */
            <div className="py-6 text-center space-y-6">
              <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto shadow-lg ${
                scoreResult?.passed
                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 shadow-emerald-600/20'
                  : 'bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 shadow-amber-600/20'
              }`}>
                {scoreResult?.passed ? <Award className="w-10 h-10" /> : <AlertTriangle className="w-10 h-10" />}
              </div>

              <div className="space-y-2">
                <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full border ${
                  scoreResult?.passed
                    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 border-emerald-200'
                    : 'text-amber-600 dark:text-amber-400 bg-amber-50 border-amber-200'
                }`}>
                  {scoreResult?.passed ? 'ผ่านเกณฑ์ประเมิน (ผ่าน 7 ข้อขึ้นไป)' : 'ยังไม่ผ่านเกณฑ์ (ต้องได้ 7 ข้อขึ้นไป)'}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  คะแนนที่ได้: {scoreResult?.score} / {scoreResult?.total} ({Math.round(((scoreResult?.score || 0) / (scoreResult?.total || 10)) * 100)}%)
                </h3>
                <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 max-w-sm mx-auto text-xs space-y-1 text-slate-700 dark:text-slate-300">
                  <p className="font-bold">ชื่อ: {profile.name}</p>
                  <p>ชั้น: {profile.classroom} &nbsp;|&nbsp; เลขที่: {profile.number}</p>
                  <p className="font-semibold text-indigo-600 dark:text-indigo-400">เรื่อง: {topicTitle}</p>
                </div>
              </div>

              {/* D-Classroom Submission Box */}
              <div className="p-5 bg-indigo-50 dark:bg-indigo-950/40 rounded-2xl border border-indigo-100 text-left max-w-lg mx-auto space-y-3">
                <div className="flex items-center gap-2 text-indigo-900 dark:text-indigo-200 font-bold text-sm">
                  <Sparkles className="w-4 h-4 text-indigo-600" />
                  คำแนะนำการส่งงานในระบบ D-Classroom:
                </div>
                <ul className="text-xs text-indigo-800/80 dark:text-indigo-300 space-y-1.5 list-disc pl-4 leading-relaxed">
                  <li>ถ่ายภาพหน้าจอ (Screenshot) การ์ดสรุปคะแนนนี้ให้เห็น ชื่อ ชั้น เลขที่ และคะแนนชัดเจน</li>
                  <li>เข้าสู่ระบบ <span className="font-semibold underline">D-Classroom</span> ของโรงเรียน</li>
                  <li>อัปโหลดภาพถ่ายหน้าจอส่งในงานวิชาประวัติศาสตร์ไทย (ส21104)</li>
                </ul>
              </div>

              {/* Retake Rule Notice */}
              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 text-left max-w-lg mx-auto">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">🔒 เงื่อนไขการทำแบบทดสอบซ้ำ:</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                  นักเรียนไม่มีสิทธิ์ทำข้อสอบเก็บคะแนนซ้ำได้ จนกว่าจะ <span className="font-semibold text-indigo-600">เข้าเรียนในหัวข้อนั้นซ้ำอีกรอบ</span> เพื่อทบทวนเนื้อหา
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
          {submitted ? (
            <>
              <button
                onClick={handleRetakeRequest}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-indigo-700 dark:text-indigo-300 bg-indigo-50 hover:bg-indigo-100 rounded-xl border border-indigo-200 transition-colors"
              >
                <BookOpen className="w-4 h-4" />
                ทบทวนบทเรียนเพื่อทำแบบทดสอบซ้ำ
              </button>
              <button
                onClick={onClose}
                className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                ปิดหน้าต่าง
              </button>
            </>
          ) : (
            <button
              onClick={onClose}
              className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors ml-auto"
            >
              ยกเลิก
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
