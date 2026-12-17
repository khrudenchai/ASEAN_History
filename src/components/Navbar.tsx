import React, { useState } from 'react';
import { StudentProfile } from '../types';
import { BookOpen, Award, User, LayoutDashboard, Volume2, VolumeX } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface Props {
  profile: StudentProfile;
  activeTab: 'dashboard' | 'certificate';
  setActiveTab: (tab: 'dashboard' | 'certificate') => void;
  onOpenProfile: () => void;
}

export const Navbar: React.FC<Props> = ({ profile, activeTab, setActiveTab, onOpenProfile }) => {
  const [isMuted, setIsMuted] = useState(soundManager.getMuted());

  const handleToggleSound = () => {
    const muted = soundManager.toggleMute();
    setIsMuted(muted);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 pt-safe">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-3 shrink-0 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/30">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-sm sm:text-base font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap block">
              ประวัติศาสตร์ไทย (ส21104)
            </span>
            <span className="text-xs text-indigo-600 dark:text-indigo-400 font-medium whitespace-nowrap block">
              ม.1 · เอเชียตะวันออกเฉียงใต้
            </span>
          </div>
        </div>

        {/* Zone 2: Navigation links */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 py-1 ${
              activeTab === 'dashboard' ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            บทเรียนทั้ง 7 เรื่อง
          </button>
          <button
            onClick={() => setActiveTab('certificate')}
            className={`flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 py-1 ${
              activeTab === 'certificate' ? 'text-indigo-600 dark:text-indigo-400 font-semibold' : 'hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" />
            การ์ดสรุปคะแนน & D-Classroom
          </button>
        </nav>

        {/* Zone 3: Audio Mute button & Student profile badge */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={handleToggleSound}
            className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
            title={isMuted ? 'เปิดเสียงเอฟเฟกต์' : 'ปิดเสียงเอฟเฟกต์'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-rose-500" /> : <Volume2 className="w-4 h-4 text-indigo-600" />}
          </button>

          <button
            onClick={onOpenProfile}
            className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-indigo-700 dark:text-indigo-300 bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 rounded-xl border border-indigo-200 dark:border-indigo-800/60 transition-all shadow-xs whitespace-nowrap"
          >
            <User className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span className="max-w-[100px] truncate">{profile.name || 'ผู้เรียน'}</span>
            <span className="text-[10px] bg-indigo-200/60 dark:bg-indigo-800 px-1.5 py-0.5 rounded-md font-mono">
              {profile.classroom ? `${profile.classroom} (เลขที่ ${profile.number || '-'})` : 'ม.1'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
