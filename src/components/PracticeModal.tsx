import React, { useState } from 'react';
import { PracticeExercise, StudentProfile } from '../types';
import { CheckCircle2, RotateCcw, Award, Sparkles, X, Volume2 } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { speakText } from '../utils/speech';

interface Props {
  exercise: PracticeExercise;
  topicTitle: string;
  profile: StudentProfile;
  isOpen: boolean;
  onClose: () => void;
  onComplete: (score: number) => void;
}

export const PracticeModal: React.FC<Props> = ({
  exercise,
  topicTitle,
  profile,
  isOpen,
  onClose,
  onComplete
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string | number | boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  if (!isOpen) return null;

  // Matching state handlers
  const [matchingPairs, setMatchingPairs] = useState<{ term: string; definition: string; selectedDef?: string }[]>(
    exercise.type === 'matching' && exercise.pairs
      ? exercise.pairs.map(p => ({ ...p }))
      : []
  );

  const availableDefinitions = exercise.type === 'matching' && exercise.pairs
    ? [...exercise.pairs].map(p => p.definition).sort(() => Math.random() - 0.5)
    : [];

  const handleMatchSelect = (termIndex: number, definition: string) => {
    soundManager.playClickSound();
    const updated = [...matchingPairs];
    updated[termIndex].selectedDef = definition;
    setMatchingPairs(updated);
  };

  const handleFillBlankChange = (blankId: number, value: string) => {
    soundManager.playClickSound();
    setSelectedAnswers(prev => ({ ...prev, [blankId]: value }));
  };

  const handleQuizSelect = (optionIndex: number) => {
    soundManager.playClickSound();
    setSelectedAnswers(prev => ({ ...prev, quiz: optionIndex }));
  };

  const handleTrueFalseSelect = (val: boolean) => {
    soundManager.playClickSound();
    setSelectedAnswers(prev => ({ ...prev, trueFalse: val }));
  };

  const handleSubmit = () => {
    let currentScore = 0;
    let totalItems = 1;

    if (exercise.type === 'matching') {
      totalItems = matchingPairs.length;
      matchingPairs.forEach(p => {
        if (p.selectedDef === p.definition) currentScore++;
      });
    } else if (exercise.type === 'fill_blank' && exercise.blanks) {
      totalItems = exercise.blanks.length;
      exercise.blanks.forEach(b => {
        if (selectedAnswers[b.id] === b.answer) currentScore++;
      });
    } else if (exercise.type === 'quiz') {
      totalItems = 1;
      if (selectedAnswers.quiz === exercise.correctAnswer) currentScore = 1;
    } else if (exercise.type === 'true_false') {
      totalItems = 1;
      if (selectedAnswers.trueFalse === exercise.correctAnswer) currentScore = 1;
    }

    const calculatedScore = Math.round((currentScore / totalItems) * 100);
    setScore(calculatedScore);
    setSubmitted(true);

    if (calculatedScore >= 50) {
      soundManager.playCorrectSound();
    } else {
      soundManager.playWrongSound();
    }

    onComplete(calculatedScore);
  };

  const handleReset = () => {
    soundManager.playClickSound();
    setSelectedAnswers({});
    setSubmitted(false);
    if (exercise.type === 'matching' && exercise.pairs) {
      setMatchingPairs(exercise.pairs.map(p => ({ ...p })));
    }
  };

  const handleSpeak = (text: string) => {
    soundManager.playClickSound();
    speakText(text);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white flex items-center justify-between shrink-0">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-md">
              แบบฝึกทักษะย่อย
            </span>
            <h2 className="text-lg font-bold mt-1">{exercise.title}</h2>
            <p className="text-xs text-indigo-100">{topicTitle}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {!submitted ? (
            <div className="space-y-6">
              <div className="bg-indigo-50 dark:bg-indigo-950/40 p-4 rounded-2xl border border-indigo-100 flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-indigo-900 dark:text-indigo-200">{exercise.instruction}</p>
                <button
                  type="button"
                  onClick={() => handleSpeak(exercise.instruction)}
                  className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 shrink-0"
                  title="ฟังเสียงอ่านคำสั่ง"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* 1. Matching Exercise */}
              {exercise.type === 'matching' && (
                <div className="space-y-4">
                  {matchingPairs.map((item, idx) => (
                    <div key={idx} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center text-xs font-bold">
                          {idx + 1}
                        </span>
                        {item.term}
                      </div>
                      <select
                        value={item.selectedDef || ''}
                        onChange={(e) => handleMatchSelect(idx, e.target.value)}
                        className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 max-w-sm"
                      >
                        <option value="">-- เลือกคำตอบที่ถูกต้อง --</option>
                        {availableDefinitions.map((def, dIdx) => (
                          <option key={dIdx} value={def}>{def}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              )}

              {/* 2. Fill in the Blank Exercise */}
              {exercise.type === 'fill_blank' && exercise.blanks && (
                <div className="space-y-6">
                  <div className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <p className="text-base text-slate-900 dark:text-slate-100 leading-relaxed font-medium">
                      {exercise.sentence}
                    </p>
                  </div>

                  <div className="space-y-4">
                    {exercise.blanks.map((b) => (
                      <div key={b.id} className="space-y-2">
                        <label className="text-xs font-semibold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
                          เลือกคำตอบเติมช่องว่างที่ {b.id}
                        </label>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                          {b.options.map((opt, oIdx) => (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() => handleFillBlankChange(b.id, opt)}
                              className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                                selectedAnswers[b.id] === opt
                                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                                  : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                              }`}
                            >
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 3. Multiple Choice Quiz */}
              {exercise.type === 'quiz' && exercise.options && (
                <div className="space-y-5">
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-base">{exercise.question}</h3>
                    <button
                      type="button"
                      onClick={() => handleSpeak(exercise.question || '')}
                      className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {exercise.options.map((opt, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleQuizSelect(idx)}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm font-medium transition-all flex items-center justify-between ${
                          selectedAnswers.quiz === idx
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20'
                            : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <span>{opt}</span>
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          selectedAnswers.quiz === idx ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {String.fromCharCode(65 + idx)}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. True / False Exercise */}
              {exercise.type === 'true_false' && (
                <div className="space-y-5">
                  <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100 text-base">{exercise.question}</h3>
                    <button
                      type="button"
                      onClick={() => handleSpeak(exercise.question || '')}
                      className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700 hover:bg-indigo-200 shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => handleTrueFalseSelect(true)}
                      className={`p-5 rounded-2xl border text-center font-bold text-base transition-all ${
                        selectedAnswers.trueFalse === true
                          ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 hover:bg-emerald-50'
                      }`}
                    >
                      ✅ ถูกต้อง (True)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTrueFalseSelect(false)}
                      className={`p-5 rounded-2xl border text-center font-bold text-base transition-all ${
                        selectedAnswers.trueFalse === false
                          ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                          : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-200 hover:bg-rose-50'
                      }`}
                    >
                      ❌ ไม่ถูกต้อง (False)
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Result Summary Card */
            <div className="py-6 text-center space-y-6">
              <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/20">
                <Award className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                  ทำแบบฝึกทักษะเสร็จสิ้น
                </span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100">คะแนนของคุณ: {score}%</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  ผู้เรียน: <span className="font-semibold text-slate-900 dark:text-slate-200">{profile.name}</span> | ชั้น {profile.classroom} เลขที่ {profile.number}
                </p>
              </div>

              <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 text-left max-w-md mx-auto space-y-2">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">💡 คำแนะนำ:</p>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  นักเรียนสามารถทำซ้ำได้ตลอดเวลาเพื่อทบทวนความเข้าใจก่อนทำแบบทดสอบเก็บคะแนน 10 ข้อ
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer actions */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between shrink-0">
          {submitted ? (
            <>
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                ทำซ้ำอีกรอบ
              </button>
              <button
                onClick={onClose}
                className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-all"
              >
                <CheckCircle2 className="w-4 h-4" />
                เสร็จสิ้น
              </button>
            </>
          ) : (
            <>
              <button
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 rounded-xl transition-colors"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleSubmit}
                className="flex items-center gap-2 px-6 py-2.5 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-all"
              >
                <Sparkles className="w-4 h-4" />
                ตรวจคำตอบ
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
