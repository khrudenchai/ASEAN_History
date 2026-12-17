import React from 'react';
import { StudentProfile, UserProgress } from '../types';
import { COURSE_TOPICS } from '../data/courseData';
import { Award, Sparkles, Printer, ArrowLeft } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface Props {
  profile: StudentProfile;
  progress: UserProgress;
  onBack: () => void;
  onOpenProfile: () => void;
}

export const CertificateView: React.FC<Props> = ({
  profile,
  progress,
  onBack,
  onOpenProfile
}) => {
  const completedCount = progress.completedLessons.length;
  const passedQuizzesCount = Object.values(progress.quizScores).filter(q => q.passed).length;
  const totalQuizScoreSum = Object.values(progress.quizScores).reduce((acc, q) => acc + q.score, 0);
  const totalPossibleScore = COURSE_TOPICS.length * 10;
  const averagePercent = totalPossibleScore > 0 ? Math.round((totalQuizScoreSum / totalPossibleScore) * 100) : 0;

  const handlePrint = () => {
    soundManager.playClickSound();
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-300 pb-safe">
      <div className="flex items-center justify-between">
        <button
          onClick={() => { soundManager.playClickSound(); onBack(); }}
          className="flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 bg-white dark:bg-slate-800 px-4 py-2 rounded-xl border border-slate-200 shadow-xs transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          กลับสู่หน้าหลัก
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-md shadow-indigo-600/20 transition-all"
        >
          <Printer className="w-4 h-4" />
          พิมพ์การ์ด / บันทึกภาพหน้าจอ
        </button>
      </div>

      {/* Official Certificate Card */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border-4 border-indigo-200 dark:border-indigo-900 shadow-2xl space-y-8 relative overflow-hidden">
        {/* Background Watermark decoration */}
        <div className="absolute right-0 bottom-0 translate-x-16 translate-y-16 w-96 h-96 bg-indigo-50 dark:bg-indigo-950/20 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center space-y-3 relative z-10">
          <div className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-violet-600 text-white rounded-2xl flex items-center justify-center mx-auto shadow-lg shadow-indigo-600/30">
            <Award className="w-8 h-8" />
          </div>
          <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 px-4 py-1 rounded-full border border-indigo-200 inline-block">
            ใบประกาศนียบัตรผลการเรียนรู้ & การ์ดสรุปคะแนน
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100">
            วิชาประวัติศาสตร์ไทย (ส21104) ชั้น ม.1
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            หน่วยการเรียนรู้ เรื่อง พัฒนาการของภูมิภาคเอเชียตะวันออกเฉียงใต้
          </p>
        </div>

        {/* Student Credential Box */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 relative z-10">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">ข้อมูลผู้เรียน</span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
              {profile.name || 'ยังไม่ได้ระบุชื่อ'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              ชั้น: <span className="font-semibold text-slate-900">{profile.classroom || '-'}</span> &nbsp;|&nbsp; เลขที่: <span className="font-semibold text-slate-900">{profile.number || '-'}</span>
            </p>
          </div>

          <button
            onClick={onOpenProfile}
            className="px-4 py-2 text-xs font-semibold text-indigo-600 bg-white dark:bg-slate-900 rounded-xl border border-indigo-200 shadow-xs hover:bg-indigo-50 transition-colors"
          >
            แก้ไขข้อมูลผู้เรียน
          </button>
        </div>

        {/* Overall Score Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 relative z-10">
          <div className="p-5 bg-indigo-50/60 rounded-2xl border border-indigo-100 text-center space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600">บทเรียนที่ศึกษาจบ</span>
            <p className="text-2xl font-black text-indigo-900">{completedCount} / 7 เรื่อง</p>
          </div>

          <div className="p-5 bg-emerald-50/60 rounded-2xl border border-emerald-100 text-center space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">แบบทดสอบผ่านเกณฑ์</span>
            <p className="text-2xl font-black text-emerald-900">{passedQuizzesCount} / 7 เรื่อง</p>
          </div>

          <div className="p-5 bg-violet-50/60 rounded-2xl border border-violet-100 text-center space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-violet-600">คะแนนแบบทดสอบเฉลี่ย</span>
            <p className="text-2xl font-black text-violet-900">{averagePercent}%</p>
          </div>
        </div>

        {/* Topic Breakdown List */}
        <div className="space-y-3 relative z-10">
          <h3 className="font-bold text-slate-900 dark:text-slate-100 text-sm">สรุปผลคะแนนรายเรื่อง (7 เรื่อง)</h3>
          <div className="space-y-2">
            {COURSE_TOPICS.map((topic) => {
              const quiz = progress.quizScores[topic.id];
              const practice = progress.practiceScores[topic.id];
              const isRead = progress.completedLessons.includes(topic.id);

              return (
                <div key={topic.id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold shrink-0">
                      {topic.id}
                    </span>
                    <div>
                      <h4 className="font-semibold text-slate-900 dark:text-slate-100 text-sm line-clamp-1">{topic.title}</h4>
                      <p className="text-xs text-slate-500">
                        สถานะอ่าน: {isRead ? '✅ จบแล้ว' : '⏳ ยังไม่ได้อ่าน'} | ฝึกทักษะ: {practice !== undefined ? `${practice}%` : '-'}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0 text-right">
                    {quiz ? (
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-xl border ${
                        quiz.passed ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}>
                        ทดสอบ: {quiz.score}/10 ({quiz.passed ? 'ผ่าน' : 'ไม่ผ่าน'})
                      </span>
                    ) : (
                      <span className="text-xs text-slate-400">ยังไม่ได้สอบ</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* D-Classroom Submission Guide Banner */}
        <div className="p-6 bg-indigo-900 text-white rounded-2xl space-y-3 relative z-10 shadow-lg">
          <div className="flex items-center gap-2 font-bold text-base">
            <Sparkles className="w-5 h-5 text-indigo-300" />
            คำแนะนำสำหรับการส่งงานในระบบ D-Classroom
          </div>
          <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
            นักเรียนสามารถกดปุ่ม <span className="font-semibold underline">"พิมพ์การ์ด / บันทึกภาพหน้าจอ"</span> ด้านบน หรือถ่ายภาพหน้าจอ (Screenshot) หน้านี้ให้เห็นชื่อ-นามสกุล ชั้น เลขที่ และคะแนนรวมทั้งหมด แล้วนำไปอัปโหลดส่งคุณครูในระบบ <span className="font-semibold underline">D-Classroom</span> ของโรงเรียนได้ทันที
          </p>
        </div>
      </div>
    </div>
  );
};
