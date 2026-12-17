import React, { useState } from 'react';
import { TopicContent, StudentProfile, UserProgress } from '../types';
import { COURSE_TOPICS } from '../data/courseData';
import { FlashCardModal } from './FlashCardModal';
import { 
  BookOpen, 
  CheckCircle2, 
  Award, 
  Compass, 
  Shield, 
  TrendingUp, 
  Users, 
  Layers, 
  ChevronRight, 
  Sparkles, 
  GraduationCap,
  Sparkle,
  BookMarked
} from 'lucide-react';
import { soundManager } from '../utils/sound';

interface Props {
  profile: StudentProfile;
  progress: UserProgress;
  onSelectTopic: (topicId: number) => void;
  onOpenProfile: () => void;
  onGoToCertificate: () => void;
}

const getTopicIcon = (iconName: string) => {
  switch (iconName) {
    case 'Globe': return <BookOpen className="w-5 h-5" />;
    case 'Compass': return <Compass className="w-5 h-5" />;
    case 'Shield': return <Shield className="w-5 h-5" />;
    case 'TrendingUp': return <TrendingUp className="w-5 h-5" />;
    case 'Users': return <Users className="w-5 h-5" />;
    case 'Layers': return <Layers className="w-5 h-5" />;
    case 'Award': return <Award className="w-5 h-5" />;
    default: return <BookOpen className="w-5 h-5" />;
  }
};

export const Dashboard: React.FC<Props> = ({
  profile,
  progress,
  onSelectTopic,
  onOpenProfile,
  onGoToCertificate
}) => {
  const [flashCardTopic, setFlashCardTopic] = useState<TopicContent | null>(null);

  const completedCount = progress.completedLessons.length;
  const passedQuizzesCount = Object.values(progress.quizScores).filter(q => q.passed).length;
  const totalProgressPercent = Math.round((completedCount / COURSE_TOPICS.length) * 100);

  const handleOpenFlashCard = (e: React.MouseEvent, topic: TopicContent) => {
    e.stopPropagation();
    soundManager.playClickSound();
    setFlashCardTopic(topic);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10 animate-in fade-in duration-300 pb-safe">
      {/* Hero Welcome Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-violet-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-indigo-200 text-xs font-semibold">
            <GraduationCap className="w-4 h-4 text-indigo-300" />
            <span>วิชาประวัติศาสตร์ไทย รหัสวิชา ส21104 · ระดับชั้น ม.1</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            พัฒนาการของภูมิภาคเอเชียตะวันออกเฉียงใต้
          </h1>
          <p className="text-indigo-100 text-sm sm:text-base leading-relaxed">
            สื่อการเรียนรู้รูปแบบ Micro-learning แบ่งเนื้อหาออกเป็น 7 บทเรียน พร้อมแบบฝึกทักษะ คำถามชวนคิด และ Flash Card ทบทวนเนื้อหา
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={() => { soundManager.playClickSound(); onSelectTopic(1); }}
              className="px-6 py-3 bg-white text-indigo-900 font-bold text-sm rounded-2xl shadow-lg hover:bg-indigo-50 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-indigo-600" />
              เริ่มเรียนบทที่ 1 ทันที
            </button>
            <button
              onClick={() => { soundManager.playClickSound(); onGoToCertificate(); }}
              className="px-6 py-3 bg-indigo-800/80 hover:bg-indigo-700 text-white font-semibold text-sm rounded-2xl border border-indigo-700 transition-all flex items-center gap-2"
            >
              <Award className="w-4 h-4 text-indigo-300" />
              การ์ดสรุปคะแนนรวม & ส่ง D-Classroom
            </button>
          </div>
        </div>

        {/* Student Quick Profile Card */}
        <div className="w-full md:w-auto bg-white/10 dark:bg-slate-800/60 backdrop-blur-md p-6 rounded-3xl border border-white/20 dark:border-slate-700 space-y-4 shrink-0 min-w-[280px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-200">ข้อมูลผู้เรียน</span>
            <button
              onClick={onOpenProfile}
              className="text-xs text-white underline hover:text-indigo-200 font-medium"
            >
              แก้ไข
            </button>
          </div>
          <div className="space-y-1">
            <p className="text-base font-bold text-white">{profile.name || 'ยังไม่ได้ระบุชื่อ (คลิกตั้งค่า)'}</p>
            <p className="text-xs text-indigo-200">
              ชั้น: {profile.classroom || '-'} &nbsp;|&nbsp; เลขที่: {profile.number || '-'}
            </p>
          </div>
          <div className="pt-2 border-t border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs text-indigo-200">
              <span>ความคืบหน้าบทเรียน:</span>
              <span className="font-bold text-white">{completedCount} / 7 เรื่อง ({totalProgressPercent}%)</span>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${totalProgressPercent}%` }}
              />
            </div>
            <p className="text-[11px] text-indigo-200 text-right">แบบทดสอบผ่านแล้ว {passedQuizzesCount} / 7 เรื่อง</p>
          </div>
        </div>
      </div>

      {/* 7 Topics Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">โครงสร้างบทเรียนทั้ง 7 เรื่อง</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">เลือกบทเรียนเพื่อศึกษาเนื้อหา ทำแบบฝึกทักษะ หรือเปิด Flash Card ทบทวน</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COURSE_TOPICS.map((topic) => {
            const isCompleted = progress.completedLessons.includes(topic.id);
            const practiceScore = progress.practiceScores[topic.id];
            const quiz = progress.quizScores[topic.id];

            return (
              <div
                key={topic.id}
                onClick={() => { soundManager.playClickSound(); onSelectTopic(topic.id); }}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-indigo-500/50 transition-all cursor-pointer flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                      {getTopicIcon(topic.iconName)}
                    </div>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                      เรื่องที่ {topic.id}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="font-bold text-slate-900 dark:text-slate-100 text-base group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">
                      {topic.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                      {topic.subtitle}
                    </p>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-slate-100 dark:border-slate-800/80 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                      {isCompleted ? <CheckCircle2 className="w-4 h-4 text-emerald-500" /> : <div className="w-4 h-4 rounded-full border-2 border-slate-300 dark:border-slate-600" />}
                      <span>{isCompleted ? 'อ่านบทเรียนแล้ว' : 'ยังไม่ได้อ่าน'}</span>
                    </span>
                    {practiceScore !== undefined && (
                      <span className="font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60 px-2 py-0.5 rounded-md">
                        ฝึกทักษะ: {practiceScore}%
                      </span>
                    )}
                  </div>

                  {quiz && (
                    <div className={`p-2 rounded-xl text-xs font-semibold flex items-center justify-between ${
                      quiz.passed ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300' : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                    }`}>
                      <span>แบบทดสอบ: {quiz.score}/10 ({quiz.passed ? 'ผ่าน' : 'ไม่ผ่าน'})</span>
                      <span>{quiz.passed ? '✅' : '⚠️'}</span>
                    </div>
                  )}

                  {/* Flash Card button for each topic as requested */}
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={(e) => handleOpenFlashCard(e, topic)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 bg-violet-50 dark:bg-violet-950/60 hover:bg-violet-100 text-violet-700 dark:text-violet-300 rounded-xl text-xs font-semibold border border-violet-200 dark:border-violet-800 transition-colors"
                    >
                      <BookMarked className="w-3.5 h-3.5" />
                      Flash Card ทบทวนเนื้อหา
                    </button>
                    <button
                      type="button"
                      className="flex items-center gap-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold transition-colors"
                    >
                      <span>เรียน</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* FlashCard Modal */}
      {flashCardTopic && (
        <FlashCardModal
          topicTitle={flashCardTopic.title}
          cards={flashCardTopic.flashCards}
          isOpen={!!flashCardTopic}
          onClose={() => setFlashCardTopic(null)}
        />
      )}
    </div>
  );
};
