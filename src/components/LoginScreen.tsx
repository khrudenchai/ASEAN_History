import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { BookOpen, GraduationCap, CheckCircle2, Volume2 } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { speakText } from '../utils/speech';

interface Props {
  profile: StudentProfile;
  onLogin: (profile: StudentProfile) => void;
}

export const LoginScreen: React.FC<Props> = ({ profile, onLogin }) => {
  const [formData, setFormData] = useState<StudentProfile>(profile);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundManager.playCorrectSound();
    onLogin(formData);
  };

  const handleSpeakIntro = () => {
    soundManager.playClickSound();
    speakText("ยินดีต้อนรับสู่สื่อการสอน วิชาประวัติศาสตร์ไทย รหัสวิชา ส 21104 ชั้นมัธยมศึกษาปีที่ 1 หน่วยการเรียนรู้ พัฒนาการภูมิภาคเอเชียตะวันออกเฉียงใต้ กรุณากรอกชื่อ นามสกุล ชั้น และเลขที่เพื่อเข้าสู่บทเรียน");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-violet-950 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/20 p-8 sm:p-10 space-y-8 animate-in fade-in zoom-in-95 duration-300 relative overflow-hidden">
        {/* Decorative ambient light */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Header Info */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30 mx-auto">
            <BookOpen className="w-8 h-8" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950 px-3 py-1 rounded-full border border-indigo-200 dark:border-indigo-800">
                รหัสวิชา: ส21104 · ระดับชั้น: ม.1
              </span>
              <button
                type="button"
                onClick={handleSpeakIntro}
                className="p-1.5 rounded-full bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors"
                title="ฟังเสียงแนะนำวิชา"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight pt-1">
              ประวัติศาสตร์ไทย
            </h1>
            <p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">
              หน่วยการเรียนรู้: เรื่อง พัฒนาการภูมิภาคเอเชียตะวันออกเฉียงใต้
            </p>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
              ชื่อ - นามสกุล
            </label>
            <input
              type="text"
              required
              placeholder="เช่น ด.ช. รักเรียน เพียรศึกษา"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 shadow-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                ชั้น
              </label>
              <input
                type="text"
                required
                placeholder="เช่น ม.1/1"
                value={formData.classroom}
                onChange={(e) => setFormData({ ...formData, classroom: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 shadow-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                เลขที่
              </label>
              <input
                type="text"
                required
                placeholder="เช่น 15"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 text-sm focus:outline-hidden focus:ring-2 focus:ring-indigo-500 shadow-xs"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-600/30 transition-all text-base"
            >
              <GraduationCap className="w-5 h-5" />
              เข้าสู่บทเรียน
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
