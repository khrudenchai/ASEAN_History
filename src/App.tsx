import React, { useState, useEffect } from 'react';
import { StudentProfile, UserProgress } from './types';
import { COURSE_TOPICS } from './data/courseData';
import { Navbar } from './components/Navbar';
import { LoginScreen } from './components/LoginScreen';
import { Dashboard } from './components/Dashboard';
import { LessonView } from './components/LessonView';
import { CertificateView } from './components/CertificateView';
import { StudentProfileModal } from './components/StudentProfileModal';

const STORAGE_KEY_PROFILE = 'history_m1_profile_v3';
const STORAGE_KEY_PROGRESS = 'history_m1_progress_v3';

const DEFAULT_PROFILE: StudentProfile = {
  name: '',
  classroom: 'ม.1/1',
  number: '1'
};

const DEFAULT_PROGRESS: UserProgress = {
  profile: DEFAULT_PROFILE,
  completedLessons: [],
  practiceScores: {},
  quizScores: {},
  unlockedQuizzes: { 1: true }
};

export default function App() {
  const [profile, setProfile] = useState<StudentProfile>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PROGRESS);
    return saved ? JSON.parse(saved) : DEFAULT_PROGRESS;
  });

  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEY_PROFILE);
    if (saved) {
      const p = JSON.parse(saved);
      return Boolean(p.name);
    }
    return false;
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'lesson' | 'certificate'>('dashboard');
  const [selectedTopicId, setSelectedTopicId] = useState<number | null>(null);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PROFILE, JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY_PROGRESS, JSON.stringify(progress));
  }, [progress]);

  const handleLogin = (newProfile: StudentProfile) => {
    setProfile(newProfile);
    setIsLoggedIn(true);
  };

  const handleSaveProfile = (newProfile: StudentProfile) => {
    setProfile(newProfile);
  };

  const handleSelectTopic = (topicId: number) => {
    setSelectedTopicId(topicId);
    setActiveTab('lesson');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
  };

  const currentTopic = COURSE_TOPICS.find(t => t.id === selectedTopicId);

  if (!isLoggedIn) {
    return <LoginScreen profile={profile} onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      <Navbar
        profile={profile}
        activeTab={activeTab === 'lesson' ? 'dashboard' : activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'dashboard') setSelectedTopicId(null);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenProfile={() => setIsProfileModalOpen(true)}
      />

      <main className="flex-1 pb-16">
        {activeTab === 'dashboard' && (
          <Dashboard
            profile={profile}
            progress={progress}
            onSelectTopic={handleSelectTopic}
            onOpenProfile={() => setIsProfileModalOpen(true)}
            onGoToCertificate={() => {
              setActiveTab('certificate');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'lesson' && currentTopic && (
          <LessonView
            topic={currentTopic}
            profile={profile}
            progress={progress}
            onBack={() => {
              setActiveTab('dashboard');
              setSelectedTopicId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onUpdateProgress={handleUpdateProgress}
          />
        )}

        {activeTab === 'certificate' && (
          <CertificateView
            profile={profile}
            progress={progress}
            onBack={() => {
              setActiveTab('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenProfile={() => setIsProfileModalOpen(true)}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        <p>สื่อการสอนดิจิทัล วิชาประวัติศาสตร์ไทย (ส21104) ม.1 · หน่วยการเรียนรู้ พัฒนาการภูมิภาคเอเชียตะวันออกเฉียงใต้</p>
        <p className="mt-1">รูปแบบ Micro-learning พร้อมแบบฝึกทักษะ, Flash Card, เสียงบรรยาย และระบบสรุปคะแนนส่ง D-Classroom</p>
      </footer>

      <StudentProfileModal
        profile={profile}
        isOpen={isProfileModalOpen}
        onClose={() => setIsProfileModalOpen(false)}
        onSave={handleSaveProfile}
      />
    </div>
  );
}
