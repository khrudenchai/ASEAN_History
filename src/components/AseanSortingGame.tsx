import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Trophy, Award, Sparkles, GripVertical } from 'lucide-react';
import { soundManager } from '../utils/sound';

interface CountryItem {
  id: string;
  name: string;
  group: 'mainland' | 'insular';
}

const ASEAN_COUNTRIES: CountryItem[] = [
  { id: 'th', name: 'ประเทศไทย', group: 'mainland' },
  { id: 'mm', name: 'เมียนมา', group: 'mainland' },
  { id: 'la', name: 'ลาว', group: 'mainland' },
  { id: 'kh', name: 'กัมพูชา', group: 'mainland' },
  { id: 'vn', name: 'เวียดนาม', group: 'mainland' },
  { id: 'my', name: 'มาเลเซีย', group: 'mainland' },
  
  { id: 'sg', name: 'สิงคโปร์', group: 'insular' },
  { id: 'bn', name: 'บรูไน', group: 'insular' },
  { id: 'ph', name: 'ฟิลิปปินส์', group: 'insular' },
  { id: 'id', name: 'อินโดนีเซีย', group: 'insular' },
  { id: 'tl', name: 'ติมอร์-เลสเต', group: 'insular' }
];

interface Props {
  onScoreUpdate?: (score: number) => void;
}

export const AseanSortingGame: React.FC<Props> = ({ onScoreUpdate }) => {
  const [countries, setCountries] = useState<CountryItem[]>(() => [...ASEAN_COUNTRIES].sort(() => Math.random() - 0.5));
  const [mainlandBox, setMainlandBox] = useState<CountryItem[]>([]);
  const [insularBox, setInsularBox] = useState<CountryItem[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<CountryItem | null>(null);
  const [isCompleted, setIsCompleted] = useState(false);
  const [score, setScore] = useState<number | null>(null);

  const handleSelectCountry = (country: CountryItem) => {
    soundManager.playClickSound();
    setSelectedCountry(country);
  };

  const moveToGroup = (targetGroup: 'mainland' | 'insular') => {
    if (!selectedCountry) return;
    soundManager.playClickSound();

    // Remove from countries or other box
    const unassigned = countries.filter(c => c.id !== selectedCountry.id);
    const mainland = mainlandBox.filter(c => c.id !== selectedCountry.id);
    const insular = insularBox.filter(c => c.id !== selectedCountry.id);

    const updatedCountry = { ...selectedCountry };
    if (targetGroup === 'mainland') {
      setMainlandBox([...mainland, updatedCountry]);
    } else {
      setInsularBox([...insular, updatedCountry]);
    }

    setCountries(unassigned);
    setSelectedCountry(null);

    // Check if finished
    if (unassigned.length === 0) {
      checkResult([...mainland, targetGroup === 'mainland' ? updatedCountry : null].filter(Boolean) as CountryItem[], 
                  [...insular, targetGroup === 'insular' ? updatedCountry : null].filter(Boolean) as CountryItem[]);
    }
  };

  const returnToPool = (country: CountryItem, fromGroup: 'mainland' | 'insular') => {
    soundManager.playClickSound();
    if (fromGroup === 'mainland') {
      setMainlandBox(mainlandBox.filter(c => c.id !== country.id));
    } else {
      setInsularBox(insularBox.filter(c => c.id !== country.id));
    }
    setCountries([...countries, country]);
    setIsCompleted(false);
    setScore(null);
  };

  const checkResult = (mList: CountryItem[], iList: CountryItem[]) => {
    let correctCount = 0;
    mList.forEach(c => {
      if (c.group === 'mainland') correctCount++;
    });
    iList.forEach(c => {
      if (c.group === 'insular') correctCount++;
    });

    const finalScore = Math.round((correctCount / ASEAN_COUNTRIES.length) * 100);
    setScore(finalScore);
    setIsCompleted(true);

    if (finalScore >= 80) {
      soundManager.playCorrectSound();
    } else {
      soundManager.playWrongSound();
    }

    if (onScoreUpdate) {
      onScoreUpdate(finalScore);
    }
  };

  const handleReset = () => {
    soundManager.playClickSound();
    setCountries([...ASEAN_COUNTRIES].sort(() => Math.random() - 0.5));
    setMainlandBox([]);
    setInsularBox([]);
    setSelectedCountry(null);
    setIsCompleted(false);
    setScore(null);
  };

  // Drag and drop handlers
  const handleDragStart = (e: React.DragEvent, country: CountryItem) => {
    e.dataTransfer.setData('text/plain', country.id);
  };

  const handleDrop = (e: React.DragEvent, targetGroup: 'mainland' | 'insular') => {
    e.preventDefault();
    const id = e.dataTransfer.getData('text/plain');
    const country = ASEAN_COUNTRIES.find(c => c.id === id);
    if (!country) return;

    soundManager.playClickSound();
    const unassigned = countries.filter(c => c.id !== id);
    const mainland = mainlandBox.filter(c => c.id !== id);
    const insular = insularBox.filter(c => c.id !== id);

    if (targetGroup === 'mainland') {
      setMainlandBox([...mainland, country]);
    } else {
      setInsularBox([...insular, country]);
    }
    setCountries(unassigned);
    setSelectedCountry(null);

    if (unassigned.length === 0) {
      checkResult([...mainland, targetGroup === 'mainland' ? country : null].filter(Boolean) as CountryItem[], 
                  [...insular, targetGroup === 'insular' ? country : null].filter(Boolean) as CountryItem[]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  return (
    <div className="my-6 space-y-6 bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-900 p-6 sm:p-8 rounded-3xl border border-indigo-700/50 shadow-xl text-white">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-indigo-800/60 pb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-300 bg-indigo-800/60 px-3 py-1 rounded-md border border-indigo-600/40">
            🎮 เกมจัดกลุ่มประเทศอาเซียน (Interactive Sorting Game)
          </span>
          <h3 className="text-xl font-bold mt-2 text-white">
            แยกแยะพื้นที่ 11 ประเทศอาเซียน: แผ่นดินใหญ่ vs หมู่เกาะ
          </h3>
          <p className="text-xs sm:text-sm text-indigo-200 mt-1">
            คลิกเลือกชื่อประเทศแล้วกดปุ่มกล่องกลุ่มที่ถูกต้อง หรือลากวาง (Drag & Drop) เพื่อจัดกลุ่มให้ครบทั้ง 11 ประเทศ
          </p>
        </div>
        <button
          type="button"
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-800/80 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold border border-indigo-600/60 transition-all shadow-sm shrink-0"
        >
          <RotateCcw className="w-4 h-4" /> เริ่มเล่นใหม่
        </button>
      </div>

      {/* Unassigned Countries Pool */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-300">
            รายชื่อประเทศที่ยังไม่จัดกลุ่ม ({countries.length} ประเทศ)
          </span>
          {selectedCountry && (
            <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-lg border border-emerald-600/40 animate-pulse">
              ✓ เลือก "{selectedCountry.name}" แล้ว - กรุณากล่องเป้าหมายด้านล่าง
            </span>
          )}
        </div>

        <div className="min-h-[80px] p-3 bg-indigo-950/60 rounded-2xl border border-indigo-800/60 flex flex-wrap gap-2.5 items-center justify-center sm:justify-start">
          {countries.length === 0 ? (
            <p className="text-xs text-indigo-300 italic py-2">จัดกลุ่มครบทุกประเทศแล้ว ตรวจสอบผลด้านล่างได้เลยครับ!</p>
          ) : (
            countries.map(country => (
              <div
                key={country.id}
                draggable
                onDragStart={(e) => handleDragStart(e, country)}
                onClick={() => handleSelectCountry(country)}
                className={`cursor-grab active:cursor-grabbing px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 border select-none ${
                  selectedCountry?.id === country.id
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-lg scale-105'
                    : 'bg-indigo-800/70 hover:bg-indigo-700 text-white border-indigo-600/60 shadow-md'
                }`}
              >
                <GripVertical className="w-3.5 h-3.5 opacity-60" />
                {country.name}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Two Target Drop Zones */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Mainland Box */}
        <div
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'mainland')}
          className="bg-indigo-950/80 rounded-2xl p-5 border-2 border-dashed border-indigo-600/60 hover:border-indigo-400 transition-all flex flex-col justify-between space-y-4 shadow-inner"
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-base text-cyan-300 flex items-center gap-2">
                <span>🏞️</span> กลุ่มประเทศภาคพื้นแผ่นดินใหญ่ (Mainland - 6 ประเทศ)
              </h4>
              <button
                type="button"
                onClick={() => selectedCountry && moveToGroup('mainland')}
                disabled={!selectedCountry}
                className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 disabled:opacity-40 text-white rounded-lg text-xs font-bold transition-all shadow-xs"
              >
                ใส่กลุ่มนี้ 📥
              </button>
            </div>
            <p className="text-[11px] text-indigo-300">เมียนมา, ไทย, ลาว, กัมพูชา, เวียดนาม, มาเลเซีย (ตะวันตก)</p>
          </div>

          <div className="min-h-[140px] bg-indigo-900/40 rounded-xl p-3 border border-indigo-800/60 flex flex-wrap gap-2 items-start content-start">
            {mainlandBox.length === 0 ? (
              <p className="text-xs text-indigo-400 italic m-auto py-8">ลากหรือคลิกใส่ประเทศแผ่นดินใหญ่ที่นี่</p>
            ) : (
              mainlandBox.map(country => (
                <div
                  key={country.id}
                  onClick={() => returnToPool(country, 'mainland')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm transition-all border ${
                    isCompleted
                      ? country.group === 'mainland'
                        ? 'bg-emerald-600 text-white border-emerald-400'
                        : 'bg-rose-600 text-white border-rose-400'
                      : 'bg-cyan-900/80 text-cyan-100 border-cyan-700 hover:bg-rose-900 hover:text-white'
                  }`}
                  title="คลิกเพื่อนำกลับ"
                >
                  {country.name} {isCompleted && (country.group === 'mainland' ? '✓' : '✗')}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Insular Box */}
        <div
          onDragOver={handleDragOver}
          onDrop={(e) => handleDrop(e, 'insular')}
          className="bg-indigo-950/80 rounded-2xl p-5 border-2 border-dashed border-indigo-600/60 hover:border-indigo-400 transition-all flex flex-col justify-between space-y-4 shadow-inner"
        >
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-base text-amber-300 flex items-center gap-2">
                <span>🏝️</span> กลุ่มประเทศเกาะและหมู่เกาะ (Insular - 5 ประเทศ)
              </h4>
              <button
                type="button"
                onClick={() => selectedCountry && moveToGroup('insular')}
                disabled={!selectedCountry}
                className="px-3 py-1 bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white rounded-lg text-xs font-bold transition-all shadow-xs"
              >
                ใส่กลุ่มนี้ 📥
              </button>
            </div>
            <p className="text-[11px] text-indigo-300">สิงคโปร์, บรูไน, ฟิลิปปินส์, อินโดนีเซีย, ติมอร์-เลสเต</p>
          </div>

          <div className="min-h-[140px] bg-indigo-900/40 rounded-xl p-3 border border-indigo-800/60 flex flex-wrap gap-2 items-start content-start">
            {insularBox.length === 0 ? (
              <p className="text-xs text-indigo-400 italic m-auto py-8">ลากหรือคลิกใส่ประเทศเกาะและหมู่เกาะที่นี่</p>
            ) : (
              insularBox.map(country => (
                <div
                  key={country.id}
                  onClick={() => returnToPool(country, 'insular')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer shadow-sm transition-all border ${
                    isCompleted
                      ? country.group === 'insular'
                        ? 'bg-emerald-600 text-white border-emerald-400'
                        : 'bg-rose-600 text-white border-rose-400'
                      : 'bg-amber-900/80 text-amber-100 border-amber-700 hover:bg-rose-900 hover:text-white'
                  }`}
                  title="คลิกเพื่อนำกลับ"
                >
                  {country.name} {isCompleted && (country.group === 'insular' ? '✓' : '✗')}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Completion & Score Banner */}
      {isCompleted && score !== null && (
        <div className="p-5 bg-indigo-900/90 rounded-2xl border border-indigo-500 text-center space-y-3 animate-in fade-in duration-300 shadow-xl">
          <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40">
            <Trophy className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-lg font-bold text-white">ผลการจัดกลุ่มประเทศอาเซียน</h4>
            <p className="text-2xl font-black text-emerald-400 mt-1">คะแนนของคุณ: {score}% ({score >= 80 ? 'ยอดเยี่ยมมาก! ผ่านเกณฑ์ 🎉' : 'ลองใหม่อีกครั้งเพื่อความถูกต้องสมบูรณ์ 💪'})</p>
          </div>
          <p className="text-xs text-indigo-200">
            คลิกที่ชื่อประเทศในกล่องสีแดงหรือเขียวหากต้องการแก้ไขตำแหน่ง แล้วจัดใหม่ได้ตลอดเวลา
          </p>
        </div>
      )}
    </div>
  );
};
