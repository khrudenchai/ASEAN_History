import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, RotateCw, Volume2, CheckCircle2, ThumbsUp } from 'lucide-react';
import { soundManager } from '../utils/sound';
import { speakText } from '../utils/speech';

interface FlashCard {
  front: string;
  back: string;
  category: string;
}

interface Props {
  topicTitle: string;
  cards: FlashCard[];
  isOpen: boolean;
  onClose: () => void;
}

export const FlashCardModal: React.FC<Props> = ({ topicTitle, cards, isOpen, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [rememberedCards, setRememberedCards] = useState<Record<number, boolean>>({});

  if (!isOpen || cards.length === 0) return null;

  const currentCard = cards[currentIndex];
  const isRemembered = !!rememberedCards[currentIndex];

  const handleFlip = () => {
    soundManager.playClickSound();
    setIsFlipped(!isFlipped);
  };

  const handleToggleRemembered = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newState = !isRemembered;
    if (newState) {
      soundManager.playCorrectSound();
    } else {
      soundManager.playClickSound();
    }
    setRememberedCards(prev => ({ ...prev, [currentIndex]: newState }));
  };

  const handleNext = () => {
    soundManager.playClickSound();
    setIsFlipped(false);
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setCurrentIndex(0);
    }
  };

  const handlePrev = () => {
    soundManager.playClickSound();
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    } else {
      setCurrentIndex(cards.length - 1);
    }
  };

  const handleSpeak = (e: React.MouseEvent, text: string) => {
    e.stopPropagation();
    soundManager.playClickSound();
    speakText(text);
  };

  const rememberedCount = Object.values(rememberedCards).filter(Boolean).length;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white flex items-center justify-between shrink-0">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider bg-white/20 px-2.5 py-1 rounded-md">
              Flash Card - 3D Flip ทบทวนเนื้อหา
            </span>
            <h2 className="text-base font-bold mt-1 line-clamp-1">{topicTitle}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Card Body */}
        <div className="p-6 sm:p-8 space-y-6 flex flex-col items-center">
          <div className="w-full flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span>หมวด: {currentCard.category}</span>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                จำได้แล้ว: {rememberedCount} / {cards.length} การ์ด
              </span>
              <span>การ์ดที่ {currentIndex + 1} / {cards.length}</span>
            </div>
          </div>

          {/* 3D Flip Flashcard Container */}
          <div
            className="w-full h-72 sm:h-80 perspective-1000 cursor-pointer group"
            onClick={handleFlip}
          >
            <div
              className={`w-full h-full relative rounded-3xl transition-transform duration-500 transform-style-3d shadow-xl ${
                isFlipped ? 'rotate-y-180' : ''
              }`}
            >
              {/* Front Face */}
              <div className="absolute inset-0 w-full h-full bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 rounded-3xl p-6 flex flex-col items-center justify-center text-center backface-hidden shadow-inner">
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => handleSpeak(e, currentCard.front)}
                    className="p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 hover:bg-indigo-100 transition-colors"
                    title="ฟังเสียงอ่าน"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                  ด้านหน้า (คำถาม / หัวข้อ)
                </span>

                <div className="max-w-sm space-y-3 px-4 my-auto">
                  <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {currentCard.front}
                  </p>
                </div>

                <div className="absolute bottom-4 flex items-center gap-2 text-xs font-medium text-slate-400">
                  <RotateCw className="w-3.5 h-3.5 animate-spin-slow" />
                  <span>คลิกการ์ดเพื่อพลิกดูคำตอบ 3D</span>
                </div>
              </div>

              {/* Back Face */}
              <div className="absolute inset-0 w-full h-full bg-indigo-50 dark:bg-indigo-950/60 border-2 border-indigo-300 dark:border-indigo-700 rounded-3xl p-6 flex flex-col items-center justify-center text-center backface-hidden rotate-y-180 shadow-inner">
                <div className="absolute top-4 right-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => handleSpeak(e, currentCard.back)}
                    className="p-2 rounded-xl bg-indigo-100 text-indigo-700 hover:bg-indigo-200 transition-colors"
                    title="ฟังเสียงอ่าน"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <span className="absolute top-4 left-4 text-[11px] font-bold uppercase tracking-wider text-violet-700 bg-violet-100 px-2.5 py-1 rounded-md">
                  ด้านหลัง (คำตอบ / รายละเอียด)
                </span>

                <div className="max-w-sm space-y-3 px-4 my-auto">
                  <p className="text-lg sm:text-xl font-bold text-indigo-950 dark:text-indigo-100 leading-relaxed">
                    {currentCard.back}
                  </p>
                </div>

                <div className="absolute bottom-4 flex items-center gap-2 text-xs font-medium text-indigo-600">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>คลิกการ์ดเพื่อพลิกกลับด้านหน้า</span>
                </div>
              </div>
            </div>
          </div>

          {/* Remembered / Understood Button */}
          <div className="w-full flex items-center justify-center">
            <button
              type="button"
              onClick={handleToggleRemembered}
              className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm shadow-md transition-all ${
                isRemembered
                  ? 'bg-emerald-600 text-white shadow-emerald-600/30 ring-2 ring-emerald-400'
                  : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 border border-slate-200'
              }`}
            >
              {isRemembered ? <CheckCircle2 className="w-5 h-5 text-white" /> : <ThumbsUp className="w-5 h-5 text-indigo-600" />}
              <span>{isRemembered ? '✓ จำได้/เข้าใจแล้ว (คลิกเพื่อยกเลิก)' : 'กดปุ่มนี้เมื่อ "จำได้/เข้าใจ" แล้ว'}</span>
            </button>
          </div>

          {/* Navigation */}
          <div className="w-full flex items-center justify-between pt-2">
            <button
              onClick={handlePrev}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 rounded-xl transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              การ์ดก่อนหน้า
            </button>

            <span className="text-xs font-bold text-slate-500">
              {currentIndex + 1} / {cards.length}
            </span>

            <button
              onClick={handleNext}
              className="flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-md transition-all"
            >
              การ์ดถัดไป
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
